import { projects } from './projects.js';

// Production serves www (the bare domain 308-redirects), so canonicals must use it.
export const SITE_URL = 'https://www.twarangupta.com';
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const OG_IMAGE_ALT = 'Twaran Gupta — AI Engineer · Backend · Data';

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Twaran Gupta',
  url: `${SITE_URL}/`,
  jobTitle: 'AI Engineer',
  image: OG_IMAGE,
  sameAs: ['https://github.com/twarangupta', 'https://www.linkedin.com/in/twarangupta/'],
};

const breadcrumb = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

const page = (path, title, description, graph, type = 'website') => ({
  path,
  url: `${SITE_URL}${path}`,
  title,
  description,
  type,
  robots: 'index, follow',
  jsonLd: { '@context': 'https://schema.org', '@graph': [person, ...graph] },
});

const projectPage = (p) =>
  page(
    `/projects/${p.slug}`,
    `${p.title} — ${p.tagline} | Twaran Gupta`,
    p.summary,
    [
      {
        '@type': 'SoftwareSourceCode',
        name: p.title,
        description: p.description,
        url: `${SITE_URL}/projects/${p.slug}`,
        codeRepository: p.github,
        keywords: p.stack.join(', '),
        author: { '@id': person['@id'] },
        ...(p.live && { sameAs: p.live }),
      },
      breadcrumb(['Projects', '/projects'], [p.title, `/projects/${p.slug}`]),
    ],
    'article',
  );

export const routes = [
  page(
    '/',
    'Twaran Gupta — AI Engineer · Backend · Data',
    'AI Engineer building LLM apps (RAG, Text-to-SQL, multi-agent workflows), production backends in Node.js and FastAPI, and data pipelines on Snowflake and Databricks.',
    [{ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'Twaran Gupta', publisher: { '@id': person['@id'] } }],
  ),
  page(
    '/experience',
    'Experience — Twaran Gupta',
    'Software Engineer at ZS Associates: contract-decision APIs in Node.js and Snowflake data pipelines for Fortune 500 pharma clients. Education and leadership.',
    [{ '@type': 'ProfilePage', mainEntity: { '@id': person['@id'] } }, breadcrumb(['Experience', '/experience'])],
  ),
  page(
    '/projects',
    'Projects — Twaran Gupta',
    `Projects by Twaran Gupta: ${projects.filter((p) => p.featured).map((p) => p.title).join(', ')} and more. Backend systems, data pipelines and AI tools.`,
    [
      {
        '@type': 'CollectionPage',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.title,
            url: `${SITE_URL}/projects/${p.slug}`,
          })),
        },
      },
      breadcrumb(['Projects', '/projects']),
    ],
  ),
  ...projects.map(projectPage),
  page(
    '/skills',
    'Skills — Twaran Gupta',
    'LangGraph, LangChain, AWS Bedrock, RAG and evaluation with Ragas; FastAPI and Node.js backends; Snowflake, Databricks, dbt and PySpark data pipelines.',
    [breadcrumb(['Skills', '/skills'])],
  ),
  page(
    '/contact',
    'Contact — Twaran Gupta',
    'Get in touch with Twaran Gupta: email, GitHub, LinkedIn and a downloadable resume.',
    [breadcrumb(['Contact', '/contact'])],
  ),
];

export const notFoundMeta = {
  ...page('/404', 'Page Not Found — Twaran Gupta', "The page you're looking for doesn't exist or may have moved.", []),
  robots: 'noindex',
};

export function getMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes.find((r) => r.path === path) || notFoundMeta;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderHead(meta) {
  const json = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.robots}" />`,
    `<link rel="canonical" href="${meta.url}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="Twaran Gupta" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${meta.url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json" id="ld-json">${json}</script>`,
  ].join('\n    ');
}
