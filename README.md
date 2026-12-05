# ThinkTrim website

Next.js site for the ThinkTrim Windows app (alpha). English at `/en`. The Korean version is saved on the `korean-version` branch.

```bash
npm install
npm run dev
```

Environment variables are listed in `.env.example`. Never commit real values.

Webhook check: start with `GROBLE_WEBHOOK_SECRET=test npx next start -p 3100`, then `node scripts/groble-webhook-check.mjs`.
