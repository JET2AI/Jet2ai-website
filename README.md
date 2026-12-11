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

The Consultation and Assessment pages direct visitors to email `contact@jet2aigroup.com` to request an option. Consultation instructions appear above the plan cards, and assessment instructions appear in the report scope section. Service descriptions and navigation groups are in `app/content.ts`.

## Deployment

Import the client-owned GitHub repository into Vercel using the Next.js preset. Verify the preview, then add the approved domain to the Vercel project and apply the DNS records Vercel provides. Verify HTTPS, the homepage, and the inquiry instructions after DNS propagates.
