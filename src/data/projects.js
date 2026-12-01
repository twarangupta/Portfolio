export const projects = [
  {
    slug: "sinkedin",
    title: "SinkedIn",
    tagline: "Job-hunt community + application tracker",
    summary:
      "A pseudonymous community for the honest side of job hunting, plus a private application tracker with funnel analytics.",
    description:
      "SinkedIn is where people post the part of the job hunt LinkedIn leaves out (rejections, ghostings, layoffs and comebacks) under permanent pseudonymous handles. Alongside the public feed sits a private job tracker: log every application, watch your funnel and response rate, and attach the exact resume you used. It is live at sinkedin.in and built in TypeScript end to end.",
    highlights: [
      "Strict layered Express API (routes → controllers → services → Prisma) with Zod validation on every request and per-route rate limiting.",
      "Supabase Auth with local JWT verification, so authenticated requests never round-trip to Supabase.",
      "Private resume storage with row-level security, served through short-lived signed URLs.",
      "Pseudonymity enforced in code: public queries select only safe fields, and the private tracker is never joined into a public response.",
      "Server-rendered Next.js public pages with per-page OpenGraph metadata; CI/CD with GitHub Actions and Vitest, deploying to Vercel and Render.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Supabase"],
    github: "https://github.com/twarangupta/SinkedIn",
    live: "https://sinkedin.in",
    featured: true,
  },
  {
    slug: "mf-nav-lakehouse",
    title: "Mutual Fund NAV Lakehouse",
    tagline: "Databricks + Delta Lake data pipeline",
    summary:
      "Daily batch lakehouse for every Indian mutual fund NAV: PySpark on Databricks, Bronze/Silver/Gold Delta tables and a data-quality gate.",
    description:
      "A daily batch pipeline that collects Net Asset Value data for every Indian mutual fund scheme from AMFI, lands it in AWS S3, and builds a Medallion-architecture lakehouse on Databricks with Delta Lake. Gold tables compute fund analytics (rolling returns, CAGR, volatility and drawdown rankings) over almost six years of history, about 14M rows, shown on a public Streamlit dashboard.",
    highlights: [
      "Idempotent end to end: SHA-256 checks in S3 and Bronze, MERGE upserts in Silver and a full Gold rebuild, so rerunning a date never duplicates data.",
      "Silver quarantines bad rows with a reason and rejects a whole file above 1% bad rows, so Gold never sees it.",
      "Honest analytics: as-of NAV lookups across holidays, Growth plans only for returns, and metrics left empty across NAV resets such as unit splits.",
      "Least-privilege AWS access: a read-only IAM key kept in a Databricks secret scope, separate from the uploader key.",
      "Daily orchestration designed as an Apache Airflow DAG, with the quality gate running before Gold.",
    ],
    stack: ["Python", "PySpark", "Databricks", "Delta Lake", "AWS S3", "Streamlit"],
    github: "https://github.com/twarangupta/mf-nav-lakehouse",
    live: "https://indian-mutual-funds-nav.streamlit.app/",
    liveLabel: "Dashboard",
    featured: true,
  },
  {
    slug: "airbnb-elt",
    title: "Airbnb ELT Pipeline",
    tagline: "Snowflake + dbt star schema",
    summary:
      "ELT on Inside Airbnb London data: S3 to Snowflake, incremental dbt models, SCD Type 2 snapshots and a tested star schema.",
    description:
      "A batch ELT pipeline on public Inside Airbnb data for London. Raw files land unchanged in AWS S3, Snowflake loads them with COPY INTO, and dbt builds cleaned incremental Silver models, SCD Type 2 history of listings and hosts, and a Gold star schema with marts for price, availability and reviews per neighbourhood. Built on two real quarterly snapshots (72M raw rows), with results served by a public Streamlit app.",
    highlights: [
      "Every load reconciled against the row counts recorded at landing, with a header guard on COPY INTO.",
      "Incremental merge models for reviews and calendar; SCD Type 2 snapshots track listing and host changes over time.",
      "Gold star schema (dim_date, dim_listing, dim_host, fct_reviews, fct_availability) plus six marts.",
      "One command rebuilds everything and changes nothing on a rerun; CI on GitHub Actions.",
      "Small Gold marts exported to Parquet, so the public dashboard stays online without a warehouse.",
    ],
    stack: ["Snowflake", "dbt", "SQL", "Python", "AWS S3", "Streamlit"],
    github: "https://github.com/twarangupta/airbnb-elt",
    live: "https://airbnb-london-elt.streamlit.app/",
    liveLabel: "Dashboard",
    featured: true,
  },
  {
    slug: "jobmaxxing-ai",
    title: "JobMaxxing AI",
    tagline: "AI career platform",
    summary:
      "AI career platform with an LLM-powered resume parser and GitHub profile analyzer, Supabase OAuth and a React dashboard.",
    description:
      "JobMaxxing AI is a live full-stack career platform. A Node.js and Express REST API integrates LLM APIs to power an automated resume parser and a GitHub profile analyzer, with Supabase OAuth and a modular React dashboard for the end-to-end job-search workflow.",
    highlights: [
      "Node.js / Express REST API integrating LLM APIs for resume parsing and GitHub profile analysis.",
      "Reusable service hooks for AI and third-party API integrations.",
      "Supabase OAuth authentication.",
      "Modular React (Vite, Tailwind) dashboard for the job-search workflow.",
    ],
    stack: ["Node.js", "Express", "React", "Vite", "Tailwind CSS", "Supabase"],
    github: "https://github.com/jobmaxxing/jobmaxxing-app",
    live: "https://jobmaxxing.in",
    featured: true,
  },
  {
    slug: "floice",
    title: "Floice",
    tagline: "Open-source voice typing for Windows and Mac",
    summary:
      "Free, open-source voice typing for Windows and Mac: hold a shortcut, speak, and your words are pasted wherever your cursor is.",
    description:
      "Floice is a desktop voice-typing app for Windows and Mac. Hold Ctrl+Alt+D, speak, let go, and the transcript is pasted into whatever app has focus: ChatGPT, VS Code, a browser, anything. It is tuned for technical vocabulary, strips filler words, and runs on the user's own free Groq key.",
    highlights: [
      "Global hotkey with hold-to-talk or tap-to-toggle modes, configurable at runtime.",
      "Speech-to-text through the Groq API; audio is never written to disk, and keys and history stay on the user's machine.",
      "Cleans transcripts: removes filler words, shortens long pauses and fixes common tech-word mishearings.",
      "Tray / menu-bar app with settings for microphone, language (English or Hinglish auto-detect), model and custom vocabulary.",
      "Windows installer, portable build and macOS DMG distributed through GitHub Releases, with a CI build workflow.",
    ],
    stack: ["Python", "Groq API", "tkinter", "pystray", "sounddevice"],
    github: "https://github.com/twarangupta/floice",
    live: "https://github.com/twarangupta/floice/releases/latest",
    liveLabel: "Download",
    featured: false,
  },
  {
    slug: "ultron",
    title: "ULTRON",
    tagline: "Fully local voice assistant for Windows",
    summary:
      "A fully local, hands-free voice assistant for Windows: wake word, speech recognition, LLM and voice all run on-device.",
    description:
      "ULTRON is a free voice assistant that runs entirely on the user's own machine: wake word, speech recognition, a local language model and text-to-speech, with nothing sent to the cloud. It opens and switches apps, controls media and volume, runs git commands, remembers facts and answers questions, with a deliberately dry personality.",
    highlights: [
      "Three-stage intent pipeline, fastest first: exact rules, a small semantic matcher against example phrasings, then a local LLM with tool calling.",
      "Asks \"Did you mean…?\" on doubtful matches, and risky actions such as shutdown always need a spoken confirmation.",
      "Local Whisper speech recognition and an Ollama-served LLM (Qwen 2.5 3B).",
      "Picks smaller models on small PCs and uses the GPU fully on strong ones; runs on 8 GB of RAM.",
      "Simple commands answer in well under a second.",
    ],
    stack: ["Python", "Ollama", "Whisper", "Local LLMs", "pytest"],
    github: "https://github.com/twarangupta/U.L.T.R.O.N",
    featured: false,
  },
  {
    slug: "globalshare",
    title: "GlobalShare",
    tagline: "Share text, files and JSON via short links",
    summary:
      "Share text, files and JSON snippets globally through short links, with an Express backend and Supabase storage.",
    description:
      "GlobalShare lets anyone share text, files and JSON snippets through short links. It is built with an Express.js backend and a React/Vite frontend, backed by Supabase (PostgreSQL) and deployed on Vercel.",
    highlights: [
      "Express.js REST backend with Supabase (PostgreSQL) for cloud storage.",
      "React and Vite frontend deployed on Vercel.",
    ],
    stack: ["Express.js", "React", "Vite", "Supabase", "PostgreSQL", "Vercel"],
    github: "https://github.com/twarangupta/vibecoded",
    live: "https://textsharefront.vercel.app/",
    featured: false,
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
