// Projects the AI terminal can discuss that are not shown on the Projects page.
export const moreProjects = [
  {
    title: "GroundTruth",
    tagline: "Open-source RAG evaluation platform",
    description:
      "An open-source RAG assistant over about 30 public RBI, SEBI and mutual fund documents. It answers only from the documents, cites document and page, declines unanswerable questions, and routes risky questions to a human reviewer. Hybrid search (pgvector dense + Postgres full-text, fused with RRF) with cross-encoder reranking, built with LangGraph and FastAPI on a $0 free-tier stack. Ran 6 controlled experiments on a 100-question human-reviewed golden set (Ragas with a calibrated LLM judge): hit rate@5 rose from 68% to 84% and faithfulness from 0.78 to 0.89, under 3 s p95. A GitHub Actions eval gate blocks merges on quality drops. Built in public, phase by phase.",
    stack: ["Python", "FastAPI", "LangGraph", "pgvector", "Ragas", "React"],
    github: "https://github.com/twarangupta/ground-truth",
  },
  {
    title: "AskTheLedger",
    tagline: "Secure multi-agent Text-to-SQL assistant",
    description:
      "A secure, multi-tenant, multi-agent Text-to-SQL analytics assistant over synthetic sales and contract data: business users ask questions in plain English, and the system writes SQL, checks it for safety and explains the answer. LangGraph Text-to-SQL with sqlglot AST validation, a read-only database role and Postgres Row-Level Security that blocks cross-tenant reads even for malicious SQL. 76% execution accuracy on a 120-question benchmark, gated in CI. Free-tier only, built in public.",
    stack: ["LangGraph", "FastAPI", "Node.js", "PostgreSQL", "Redis", "sqlglot"],
    github: "https://github.com/twarangupta/ask-the-ledger",
  },
  {
    title: "InvoiceForge",
    tagline: "Backend invoice management engine (in progress)",
    description:
      "A self-hosted invoice management backend for freelancers and small businesses, built in a clean layered architecture (routers, controllers, services, repositories) on Node.js, Express and PostgreSQL. Done so far: project setup, Express skeleton with health checks and graceful shutdown, PostgreSQL 16 via Docker Compose with node-pg-migrate migrations, and the schema for users, clients, invoices, line items and payments. Planned next: JWT auth, client CRUD with ownership checks, ACID invoice creation with server-side totals, invoice status transitions, partial payments and a security audit.",
    stack: ["Node.js", "Express", "PostgreSQL", "Docker"],
    github: "https://github.com/twarangupta/invoiceForge",
  },
];
