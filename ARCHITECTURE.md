# ARCHITECTURE
# ARCHITECTURE

The tool answers one question: what would this LLM workload cost if it were set up well?

One rule shapes the design. **The LLM only reads the user's description. Code does all the maths.**

**Status (2026-12-24):** built so far are the shared types, pricing data for OpenAI only, baseline cost and CI. Everything else below is the plan.

## System diagram

```mermaid
flowchart LR
    U[Visitor] --> F[Manual form]
    U --> T[Plain-English box]
    T --> I[Intake API route]
    I --> L[LLM]
    L --> V[Schema validation]
    V -->|valid| R[Review and edit]
    V -->|invalid, timeout or cap hit| F
    R --> F
    F --> E[Cost engine]
    P[(Pricing data)] --> E
    E --> S[Results page]
    S --> D[(Database)]
    D --> Pub[Public report and preview image]
    S --> M[Lead email]
```

## From description to report

1. The user describes their workload, or skips straight to the form.
2. A server route checks the rate limit, input length and daily spend, then calls the LLM.
3. The reply is validated against a schema. If anything fails, the user gets the manual form and a clear message.
4. The user reviews the extracted values. Inferred ones are marked. Nothing is calculated before this step.
5. The cost engine applies the levers in order: baseline, model downgrade, routing, caching, batch, then committed capacity. Each step works on what is left after the one before, so savings are not counted twice.
6. The user sees the results. The saved report gets a public URL without email or company name.

## Why this stack

| Choice | Reason |
| --- | --- |
| Next.js and React | Pages, server routes and preview images live in one project |
| TypeScript | A wrong or missing price field fails the build |
| Tailwind | Custom design without a dashboard template |
| Vitest | Fast tests for pure functions |
| Vercel (planned) | Simple deployment for Next.js |
| Supabase (planned) | Hosted Postgres for reports and leads |
| Upstash Redis (planned) | Rate limits and a spend counter shared across server instances |
| Resend (planned) | Sends the report link |

Prices are a typed file in the repo, not a database table. A price change is then a reviewed commit with a source and date. The catch is that updating a price needs a redeploy.

## Keeping LLM cost and latency bounded

- One small model, used only for intake, with a cap on output tokens.
- A limit of about 1,000 characters on the input.
- Rate limiting per IP.
- A daily spend cap of $2 to $3, under the $5 limit. When it is reached, intake switches off and the form keeps working.
- A timeout on the call, then the same fallback.

## At 10,000 reports a day

That is about 7 a minute on average, so the calculation is not the problem. It is cheap code.

- **LLM spend would be first.** Assuming 1,500 input and 500 output tokens on gpt-6-luna, one intake costs about $0.0004. If every report used it, that is about $4 a day, above my cap. I would cache identical descriptions, shorten the prompt and raise the cap on purpose.
- **Traffic spikes.** A popular post could bring much of a day's traffic in an hour. I would cache public reports and preview images, since a saved report does not change.
- **Database.** Use connection pooling and set a rule for deleting old reports.
- **Email.** Move sending to a queue so a slow provider does not delay the page.
- **Prices.** Store a price version with each report, so old links still show the numbers they were made with.