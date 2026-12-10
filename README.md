# OpenReach

OpenReach is a lightweight React + Vite prospect enrichment frontend. It does not include mock enrichment results or a bundled API.

## Run locally

```sh
npm install
npm run dev
```

## Connect an n8n webhook

Configure `VITE_N8N_ENRICH_WEBHOOK_URL` in `.env.local` with the n8n Production Webhook URL. Restart Vite after changing environment variables. Each submission sends a `POST` request with this JSON body:

```json
{
  "linkedin_url": "https://linkedin.com/in/example",
  "full_name": "",
  "company": "",
  "company_domain": ""
}
```

The frontend accepts a JSON response (or a JSON string containing that object) with top-level `reacher` and `apify` objects. It displays each provider's returned email candidates separately beneath the form; a missing or empty provider result is shown without suppressing the other provider. A successful webhook response confirms the workflow was triggered, not necessarily that enrichment has finished. HTTP errors are reported in the existing notification area, with a short response detail when provided. Configure CORS on the webhook to allow requests from the deployed frontend origin.
