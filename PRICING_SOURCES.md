# PRICING_SOURCES

Prices are USD per 1M tokens, Standard tier.

## OpenAI
- gpt-6.3-astra: input $8 / output $40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: write $10 / read $0.4 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Above 272,000 input tokens: input $16 / output $60 / cache write $20 / cache read $0.8
  - Batch: input $4 / output $20
- gpt-6.2-sol: input $2 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: write $2.5 / read $0.1 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Above 272,000 input tokens: input $4 / output $15 / cache write $5 / cache read $0.2
  - Batch: input $1 / output $5
- gpt-6.1-terra: input $1 / output $5 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: write $1.25 / read $0.05 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Above 272,000 input tokens: input $2 / output $7.5 / cache write $2.5 / cache read $0.1
  - Batch: input $0.5 / output $2.5
- gpt-6-luna: input $0.1 / output $0.5 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: write $0.125 / read $0.01 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Above 272,000 input tokens: input $0.2 / output $0.75 / cache write $0.25 / cache read $0.02
  - Batch: input $0.05 / output $0.25
- gpt-4o: input $2.5 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: no extra write fee / read $1.25 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Batch: input $1.25 / output $5 (no cached-input rate listed)
- gpt-4.1: input $2 / output $8 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: no extra write fee / read $0.5 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Batch: input $1 / output $4 (no cached-input rate listed)
- gpt-4.1-mini: input $0.4 / output $1.6 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: no extra write fee / read $0.1 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Batch: input $0.2 / output $0.8 (no cached-input rate listed)
- gpt-4o-mini: input $0.15 / output $0.6 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Prompt caching: no extra write fee / read $0.075 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-24
  - Batch: input $0.075 / output $0.3 (no cached-input rate listed)

## Notes and assumptions
- Caching rules: https://developers.openai.com/api/docs/guides/prompt-caching
- Newer models: cache writes use the 30-minute lifetime; minimum prefix 1,024 tokens.
- Older models: the minimum varies from 1,024 to 2,048 tokens; the engine assumes 2,048.
- Regional processing uplifts are not included.