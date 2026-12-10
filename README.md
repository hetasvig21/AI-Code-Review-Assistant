<<<<<<< HEAD
# DevPulse - AI-Powered GitHub Pull Request Reviewer

<p align="center">
  <strong>Ship Better Code. Catch Bugs Earlier. Review Smarter with AI.</strong>
</p>

<p align="center">   An intelligent GitHub Pull Request review platform that uses Large Language Models (LLMs) to analyze code changes, detect potential bugs, identify code smells, and deliver actionable code improvement suggestions. </p>

<p align="center">   <img src="https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript" alt="TypeScript" />   <img src="https://img.shields.io/badge/Next.js-Frontend-black?logo=next.js" alt="Next.js" />   <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" alt="Node.js" />   <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql" alt="PostgreSQL" />   <img src="https://img.shields.io/badge/AI-Powered-purple" alt="AI Powered" />   <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT License" /> </p>

## Overview

**DevPulse** is an AI-powered developer productivity platform designed to make GitHub Pull Request reviews faster, smarter, and more effective.

Traditional code reviews can be time-consuming and may overlook subtle bugs, edge cases, security vulnerabilities, and maintainability issues.

DevPulse integrates directly with GitHub and uses AI to analyze Pull Request code changes, providing structured, actionable feedback that helps developers improve code quality before merging.

Connect your repositories, select a Pull Request, run an AI-powered review, and explore detailed findings through a developer-friendly dashboard.

### Why DevPulse?

- Automate repetitive code review tasks.
- Detect potential bugs before they reach production.
- Identify code smells and maintainability problems.
- Highlight security and performance concerns.
- Receive actionable, file-level code improvement suggestions.
- Maintain a history of AI-powered code reviews.

---

## Features

### GitHub Authentication

- Secure GitHub OAuth 2.0 authentication.
- Retrieve authenticated GitHub user information.
- Encrypted OAuth token storage.
- Secure account and session management.

### Repository Management

- Connect multiple GitHub repositories.
- Fetch repositories accessible to authenticated users.
- Synchronize repository metadata.
- Manage connected repositories from one dashboard.

### Pull Request Management

- Retrieve Pull Requests from connected repositories.
- View PR titles, numbers, authors, and statuses.
- Inspect open, closed, and merged Pull Requests.
- Access changed files and code diffs.

### AI-Powered Code Review

Analyze Pull Request changes using LLMs to identify:

- Logic errors and potential bugs.
- Code smells and anti-patterns.
- Edge-case failures.
- Maintainability issues.
- Security vulnerabilities.
- Performance optimization opportunities.

### Review Dashboard

- AI-generated review summaries.
- Severity-based findings.
- File-level and line-level feedback.
- Actionable improvement suggestions.
- Historical review results.

### Advanced Features (Planned)

- [ ] Code quality scoring (0–100).
- [ ] Dedicated security analysis.
- [ ] Performance optimization analysis.
- [ ] Automated GitHub webhook reviews.
- [ ] Review history and commit comparisons.
- [ ] Repository analytics.
- [ ] Export reports in Markdown, PDF, and JSON.
- [ ] Multi-provider AI support (OpenAI and Anthropic).

---

## Tech Stack

| Category           | Technology                     |
| ------------------ | ------------------------------ |
| Frontend           | Next.js, React, TypeScript     |
| Styling            | Tailwind CSS, shadcn/ui        |
| Backend            | Node.js, Express.js            |
| Language           | TypeScript                     |
| Database           | PostgreSQL                     |
| ORM                | Prisma                         |
| Validation         | Zod                            |
| AI Integration     | OpenAI API / Anthropic API     |
| GitHub Integration | GitHub OAuth, Octokit REST API |
| Authentication     | GitHub OAuth 2.0               |
| Architecture       | TypeScript Monorepo            |
| Containerization   | Docker                         |
| Deployment         | Vercel, Railway / Render       |

---

## Architecture

DevPulse follows a modular monorepo architecture that separates frontend, backend, shared contracts, and AI processing logic.

```text
DevPulse/
│
├── apps/
│   ├── web/                     # Next.js frontend
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── lib/
│   │
│   └── api/                     # Express backend
│       ├── src/
│       │   ├── config/
│       │   ├── controllers/
│       │   ├── middleware/
│       │   ├── routes/
│       │   ├── services/
│       │   └── webhooks/
│       └── prisma/
│
├── packages/
│   └── shared/                  # Shared types and Zod schemas
│       ├── src/
│       │   ├── schemas/
│       │   ├── types/
│       │   └── constants/
│       └── package.json
│
├── services/
│   └── ai-review/               # AI review engine
│       ├── src/
│       │   ├── clients/
│       │   ├── prompts/
│       │   ├── parsers/
│       │   ├── chunkers/
│       │   └── review-engine.ts
│       └── package.json
│
├── infrastructure/
│   └── docker/
│       ├── Dockerfile.api
│       ├── Dockerfile.web
│       └── docker-compose.yml
│
├── docs/
│   ├── architecture.md
│   └── api.md
│
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── .env.example
└── README.md
```

---

## How It Works

```mermaid
flowchart TD
    A[Developer] --> B[Next.js Dashboard]
    B --> C[GitHub OAuth]
    C --> D[Express API]
    D --> E[(PostgreSQL)]
    D --> F[GitHub REST API]
    F --> G[Pull Request Diff]
    G --> H[AI Review Engine]
    H --> I[OpenAI / Claude]
    I --> J[Structured JSON Findings]
    J --> K[Zod Validation]
    K --> E
    E --> L[Review Dashboard]
    L --> A
```

### Review Workflow

1. **Authenticate:** Sign in using your GitHub account.
2. **Connect:** Select repositories you want DevPulse to monitor.
3. **Select PR:** Browse Pull Requests from connected repositories.
4. **Extract Diff:** Fetch changed files and unified code patches.
5. **Analyze:** Send sanitized and chunked diffs to the AI review engine.
6. **Validate:** Validate structured AI responses using shared Zod schemas.
7. **Persist:** Store review summaries and findings in PostgreSQL.
8. **Visualize:** Explore categorized findings and actionable suggestions.

---

## Database Design

DevPulse uses PostgreSQL with Prisma ORM.

### Core Entities

| Entity         | Responsibility                                |
| -------------- | --------------------------------------------- |
| Users          | Platform user profiles                        |
| GitHubAccounts | Linked GitHub identities and encrypted tokens |
| Repositories   | Connected GitHub repositories                 |
| PullRequests   | Repository Pull Request metadata              |
| Reviews        | AI review execution records                   |
| ReviewFindings | Individual code review findings               |

### Entity Relationships

```mermaid
erDiagram
    USERS ||--o{ GITHUB_ACCOUNTS : owns
    GITHUB_ACCOUNTS ||--o{ REPOSITORIES : connects
    REPOSITORIES ||--o{ PULL_REQUESTS : contains
    PULL_REQUESTS ||--o{ REVIEWS : receives
    REVIEWS ||--o{ REVIEW_FINDINGS : contains
```

### Review Finding Structure

Each AI-generated finding contains:

- `file_path`: Affected source file.
- `line_number`: Relevant code line.
- `severity`: Critical, high, medium, or low.
- `category`: Bug, security, performance, or maintainability.
- `title`: Short finding description.
- `suggestion`: Actionable recommendation.

AI-generated results are validated before database persistence.

---

## Security

Security is a core architectural requirement.

DevPulse follows these practices:

- Encrypt GitHub OAuth access tokens at rest using authenticated encryption.
- Never expose raw GitHub tokens to the frontend.
- Store sensitive configuration in environment variables.
- Validate incoming API requests with Zod.
- Verify GitHub webhook signatures using `X-Hub-Signature-256`.
- Use secure authentication sessions and appropriate authorization checks.
- Sanitize and limit untrusted diff content before sending it to an LLM.
- Treat AI-generated code suggestions as untrusted output.
- Apply rate limits and request size limits to API endpoints.

**Important:** AI code review is advisory. Developers should verify findings before applying suggested changes.

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js 20+
- pnpm
- PostgreSQL 15+
- Git
- GitHub account
- OpenAI API key or Anthropic API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DevPulse.git

cd DevPulse
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file using the example:

```bash
cp .env.example .env
```

Configure the required variables:

```env
# Application
NODE_ENV=development

# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/devpulse"

# Backend
API_PORT=4000
API_BASE_URL=http://localhost:4000

# Frontend
WEB_URL=http://localhost:3000

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:4000/auth/github/callback

# Encryption
TOKEN_ENCRYPTION_KEY=your_32_byte_encryption_key

# AI Provider
OPENAI_API_KEY=your_openai_api_key
AI_MODEL=your_supported_model

# Session
SESSION_SECRET=your_secure_session_secret
```

Use separate environment files or a secure secrets manager for individual applications in production. Never commit real secrets.

### 4. Set Up the Database

```bash
pnpm prisma generate

pnpm prisma migrate dev
```

### 5. Start Development Servers

```bash
pnpm dev
```

Expected local development URLs:

| Application   | URL                                            |
| ------------- | ---------------------------------------------- |
| Web Dashboard | [http://localhost:3000](http://localhost:3000) |
| Backend API   | [http://localhost:4000](http://localhost:4000) |

*The commands and URLs assume the corresponding workspace scripts and development servers are configured.*

---

## GitHub OAuth Configuration

1. Open GitHub Developer Settings.

2. Navigate to OAuth Apps.

3. Create a new OAuth application.

4. Configure the application homepage URL:

   `http://localhost:3000`

5. Configure the authorization callback URL:

   `http://localhost:4000/auth/github/callback`

6. Copy the Client ID and Client Secret.

7. Add them to your backend environment configuration.

Request only the GitHub permissions necessary for the features you implement. For private repository access, configure appropriate repository permissions and obtain user consent.

---

## Testing

The project is designed to support:

- Unit testing for AI review logic.
- API integration testing.
- GitHub OAuth flow testing.
- Zod schema validation testing.
- Database integration testing.
- End-to-end dashboard testing.

Recommended tools:

- Vitest
- Supertest
- Playwright

Run tests using:

```bash
pnpm test
```

---

## Development Roadmap

| Timeline | Milestone          | Deliverables                                    |
| -------- | ------------------ | ----------------------------------------------- |
| Week 1   | Foundation         | Monorepo, Next.js, Express, Prisma              |
| Week 2   | GitHub Integration | OAuth, token encryption, repository sync        |
| Week 3   | PR Engine          | PR listing, file changes, diff extraction       |
| Week 4   | AI Review          | LLM integration, structured findings, dashboard |
| Week 5   | Production Polish  | Testing, Docker, deployment, review history     |

### Future Vision

DevPulse aims to evolve into a comprehensive AI-powered code quality platform that helps engineering teams maintain healthier, more secure, and more maintainable codebases.

---

## Deployment

Recommended deployment architecture:

| Component      | Platform                  |
| -------------- | ------------------------- |
| Frontend       | Vercel                    |
| Backend API    | Railway / Render          |
| Database       | Supabase / Neon / Railway |
| Source Control | GitHub                    |
| AI Provider    | OpenAI / Anthropic        |

Configure production OAuth callback URLs, HTTPS, database credentials, encryption keys, webhook secrets, and API keys before deployment.

---

## Contributing

Contributions, feature requests, and suggestions are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "feat: add your feature"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request.

Please ensure your changes include appropriate validation and tests.

---

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

## 👨‍💻 Author

**YOUR NAME**

Full Stack Developer | AI Engineer | Vibe Coder

- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn Profile](https://www.linkedin.com/)

---

\<p align="center">
&#x20; \<strong>Built with ❤️ for developers who care about code quality.\</strong>
\</p>

\<p align="center">
&#x20; ⭐ If you find DevPulse useful, consider giving the repository a star!
\</p>
=======
# DevPulse — AI Code Review Assistant

Production-ready monorepo for **DevPulse**, an AI-powered pull request and code review assistant.

## Monorepo Structure

| Directory | Responsibility |
| --- | --- |
| `apps/web` | Next.js frontend (pages, layouts, components, frontend API clients) |
| `apps/api` | Express backend (controllers, routes, middleware, business logic) |
| `packages/shared` | Shared TypeScript types, Zod schemas, constants |
| `services/ai-review` | AI prompts, LLM clients, diff parsing and chunking |
| `prisma` | Database schema and migrations |
| `infrastructure` | Docker and deployment configuration |
| `docs` | Architecture and technical documentation |
| `tests` | Integration tests and shared test fixtures |

## Boundary Rules

- Do not put AI prompts in Express controllers (`apps/api`). Keep all prompt templates and LLM calls inside `services/ai-review`.
- Do not duplicate API request schemas or shared types between `apps/web` and `apps/api`. Define them once in `packages/shared`.
>>>>>>> e2432f1 (Folder structure created)
