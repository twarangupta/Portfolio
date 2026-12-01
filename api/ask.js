import { experience, education, leadership } from '../src/data/experience.js';
import { skills } from '../src/data/skills.js';
import { projects } from '../src/data/projects.js';
import { moreProjects } from '../src/data/moreProjects.js';
import { profile } from '../src/data/profile.js';

// Tried in order; providers retire model IDs often, so one dead ID must not take the chatbot down.
const GROQ_MODELS = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b'];
const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-flash-latest'];
const MAX_QUESTION_LENGTH = 300;
// Reasoning models count their thinking against this budget; the prompt keeps the answer itself short.
const MAX_OUTPUT_TOKENS = 600;
const REQUEST_TIMEOUT_MS = 8000;

function buildProfileText() {
  const lines = [];
  if (profile.age) lines.push(`Age: ${profile.age}`);
  if (profile.location) lines.push(`Location: ${profile.location}`);
  if (profile.bio) lines.push(`Bio: ${profile.bio}`);
  if (profile.workStyle) lines.push(`Work style: ${profile.workStyle}`);
  if (profile.availability) lines.push(`Availability: ${profile.availability}`);
  if (profile.workArrangement) lines.push(`Work arrangement: ${profile.workArrangement}`);
  if (profile.languages?.length) lines.push(`Languages: ${profile.languages.join(', ')}`);
  if (profile.interests?.length) lines.push(`Interests: ${profile.interests.join(', ')}`);
  if (profile.funFacts?.length) lines.push(`Fun facts: ${profile.funFacts.join('; ')}`);
  if (profile.lookingFor) lines.push(`Looking for: ${profile.lookingFor}`);
  return lines.join('\n');
}

function buildContext() {
  const expText = experience
    .map((job) => {
      const projLines = job.projects
        .map((p) => `${p.title ? `${p.title} (${p.clients || 'personal'}): ` : ''}${p.points.join(' ')}`)
        .join('\n');
      return `${job.role} at ${job.company} (${job.period}, ${job.location}):\n${projLines}`;
    })
    .join('\n\n');

  const skillsText = skills.map((s) => `${s.category}: ${s.items.join(', ')}`).join('\n');
  const projectsText = projects
    .map((p) => [
      `${p.title} (${p.tagline}): ${p.description}`,
      `  Highlights: ${p.highlights.join(' ')}`,
      `  Stack: ${p.stack.join(', ')}`,
      `  Links: ${[p.live, p.github].filter(Boolean).join(', ')}`,
    ].join('\n'))
    .join('\n\n');
  const moreProjectsText = moreProjects
    .map((p) => `${p.title} (${p.tagline}): ${p.description}\n  Stack: ${p.stack.join(', ')}\n  Code: ${p.github}`)
    .join('\n\n');
  const eduText = `${education.degree}, ${education.school} (${education.period}), CGPA ${education.gpa}`;
  const leadershipText = leadership.join('\n');
  const profileText = buildProfileText();

  return `You are a terminal assistant on Twaran Gupta's personal portfolio website. Answer questions about Twaran using only the information below, in third person, in 2-4 concise sentences. If the answer isn't in this data, say you don't have that information and suggest the Contact page.

${profileText ? `PERSONAL:\n${profileText}\n\n` : ''}WORK EXPERIENCE:
${expText}

SKILLS:
${skillsText}

PROJECTS:
${projectsText}

OTHER PROJECTS (on GitHub, not shown on the Projects page):
${moreProjectsText}

EDUCATION:
${eduText}

LEADERSHIP:
${leadershipText}`;
}

async function askGroq(model, context, question) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('Missing GROQ_API_KEY');

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: context },
        { role: 'user', content: question },
      ],
      max_tokens: MAX_OUTPUT_TOKENS,
      temperature: 0.4,
      ...(model.startsWith('openai/gpt-oss') && { reasoning_effort: 'low' }),
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Groq ${model} ${response.status}: ${(await response.text()).slice(0, 200)}`);
  }

  const data = await response.json();
  const answer = data?.choices?.[0]?.message?.content?.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  if (!answer) throw new Error(`Groq ${model} returned no answer`);
  return answer;
}

async function askGemini(model, context, question) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('Missing GEMINI_API_KEY');

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${context}\n\nQuestion: ${question}` }] }],
        generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS, temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini ${model} ${response.status}: ${(await response.text()).slice(0, 200)}`);
  }

  const data = await response.json();
  const answer = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
  if (!answer) throw new Error(`Gemini ${model} returned no answer`);
  return answer;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { question } = req.body || {};
  if (!question || typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ error: 'Missing question' });
  }
  if (question.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({ error: 'Question too long' });
  }

  const context = buildContext();
  const trimmedQuestion = question.trim();

  const attempts = [
    ...GROQ_MODELS.map((model) => () => askGroq(model, context, trimmedQuestion)),
    ...GEMINI_MODELS.map((model) => () => askGemini(model, context, trimmedQuestion)),
  ];

  for (const attempt of attempts) {
    try {
      const answer = await attempt();
      return res.status(200).json({ answer });
    } catch (err) {
      console.error('AI attempt failed:', err.message);
    }
  }

  return res.status(502).json({ error: 'AI request failed — try again shortly' });
}
