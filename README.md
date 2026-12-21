# Eryze website

The site is a Next.js App Router project deployed to Cloudflare Workers through [Vinext](https://github.com/cloudflare/vinext). Use Node.js 22 or newer and pnpm.

## Local development

Install dependencies and start the Next.js development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). To test with the Cloudflare-compatible Vinext runtime instead:

```bash
pnpm dev:vinext
```

## Checks

```bash
pnpm typecheck
pnpm build:vinext
```

## Deploy to Cloudflare

Authenticate once for local deployments:

```bash
pnpm exec cf auth login
```

Set the Cloudflare account ID, then deploy the `eryze` Worker:

```bash
export CLOUDFLARE_ACCOUNT_ID="your-account-id"
pnpm deploy:vinext
```

For CI, provide `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as secrets. The API token should use Cloudflare's **Edit Cloudflare Workers** template.

The Worker configuration declares `eryze.com` as its custom domain. For the initial migration, activate the zone by changing the registrar nameservers to the pair Cloudflare assigns. Cloudflare then manages the DNS record and certificate automatically. Confirm `https://eryze.com` serves the Worker before disabling the former Render service.

## Next.js references

- [Next.js documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
