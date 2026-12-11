# OpenReach

**Prospect Intelligence, Made Simple.**

live -> https://open-reach.vercel.app/ 
GitHub Repository -> https://github.com/kalashjain03/OpenReach

OpenReach is a prospect intelligence platform built with React, n8n and modular email verification services. It brings together profile intelligence, candidate email discovery, deliverability checks and confidence scoring through an API-driven architecture.

## The Problem

Existing prospecting and email intelligence platforms often rely on expensive premium subscriptions, usage-based credits and restrictive verification limits.

OpenReach was built to explore a more flexible and cost-conscious approach using open-source infrastructure, self-hosted services and third-party APIs.

A key engineering challenge was achieving reliable email verification without depending entirely on paid verification platforms.

## What OpenReach Can Do

- **Prospect Intelligence:** Accepts LinkedIn profile and company information for enrichment.
- **Email Discovery:** Generates and evaluates potential professional email addresses.
- **Email Verification:** Uses Reacher and Apify to independently evaluate email deliverability.
- **Confidence Scoring:** Processes verification signals to rank candidate email addresses.
- **Provider Comparison:** Displays Reacher and Apify results separately for comparison.
- **Workflow Automation:** Executes enrichment and verification workflows through n8n.
- **Structured Results:** Processes API responses and presents email candidates with their verification status and associated confidence scores.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Workflow Orchestration | n8n |
| Verification Services | Reacher, Apify |
| Infrastructure | Docker, Docker Compose |
| Networking | REST APIs, HTTP Webhooks, ngrok |
| Email Protocols | SMTP, DNS, MX Records |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## System Architecture

- **Frontend:** React-based interface for submitting prospects and displaying enrichment results.
- **Workflow Engine:** n8n coordinates API integrations, processing, verification and response handling.
- **Verification Layer:** Reacher and Apify operate as independent verification providers.
- **Containerization:** Docker isolates and manages self-hosted backend services.
- **Connectivity:** HTTP webhooks connect the deployed frontend with locally hosted backend infrastructure through ngrok.

## Engineering Challenges: Email Deliverability

One of the major challenges was implementing reliable email verification without relying entirely on premium verification APIs.

OpenReach uses Reacher, an open-source email verification service, alongside Apify's verification capabilities.

A significant part of the challenge involved understanding the **SMTP (Simple Mail Transfer Protocol)** and its role in email deliverability.

Key technical considerations included:

- **DNS & MX Lookup:** Identifying the mail servers responsible for receiving emails for a domain.
- **SMTP Handshake:** Establishing communication with receiving mail servers to evaluate whether an address appears deliverable.
- **Port 25 Connectivity:** Handling outbound SMTP restrictions imposed by ISPs and hosting providers.
- **Verification Reliability:** Distinguishing between safe, invalid and unknown results instead of treating every inconclusive response as a valid email.
- **Confidence Scoring:** Combining available verification signals to assess the reliability of candidate addresses.

A notable infrastructure challenge was restricted outbound TCP port 25 connectivity. SMTP verification initially failed on the regular network but succeeded when tested through an alternative network connection.

This highlighted an important distinction between a syntactically valid email address, a domain with valid MX records and an address that can actually be verified as deliverable.

## Future Roadmap

- **Cloud Infrastructure:** Migrate self-hosted backend services to persistent cloud infrastructure.
- **Verification Intelligence:** Improve confidence scoring and verification accuracy.
- **Workflow Observability:** Introduce execution-level tracking, logs and error monitoring.
- **Scalability:** Implement background job processing, retries and rate-limit management.
- **Authentication:** Introduce user authentication and access control.
- **Analytics:** Build dashboards for verification performance, usage and operational metrics.

## Local Development

```bash
git clone https://github.com/kalashjain03/OpenReach.git
cd OpenReach
npm install
npm run dev
```

Configure `.env.local`:

```env
VITE_N8N_ENRICH_WEBHOOK_URL=your_n8n_production_webhook_url
```

Restart the development server after changing environment variables.

## Production Build

```bash
npm run build
npm run preview
```

---

**OpenReach is an evolving engineering project focused on building cost-conscious, modular and scalable prospect intelligence infrastructure using open-source technologies and API integrations.**
