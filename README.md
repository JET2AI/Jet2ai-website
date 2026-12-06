# Jet2AI

Jet2AI’s marketing site uses the Next.js App Router and TypeScript.

## Local development

Use Node.js 22 or newer.

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` before release.

## Inquiries

Consultation and assessment pages currently open an email inquiry to Jet2AI. Add the approved booking and assessment checkout URLs before enabling online scheduling or payment. Service descriptions and navigation groups are in `app/content.ts`.

## Deployment

Import the client-owned GitHub repository into Vercel using the Next.js preset. Verify the preview, then add the approved domain to the Vercel project and apply the DNS records Vercel provides. Verify HTTPS, the homepage, and the inquiry links after DNS propagates.
