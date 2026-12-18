# Fieldnotes: static blog (Next.js + Sanity + Cloudflare Pages)

## 1. Create the content backend (Sanity, free)
```bash
cd sanity
cp .env.example .env          # set SANITY_STUDIO_PROJECT_ID (create a project at sanity.io/manage)
npm install
npm run dev                   # Studio at http://localhost:3333
npm run deploy                # optional: host the Studio free at <name>.sanity.studio
```
Publish at least one post. Keep the dataset public (default) so the build can read it.

## 2. Run the site locally
```bash
cd ..                         # project root
cp .env.example .env.local    # fill in NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SITE_URL
npm install
npm run dev                   # http://localhost:3000
npm run build && npm run preview   # test the static export in ./out
```

## 3. Deploy to Cloudflare Pages
Push to GitHub, then Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
- Build command: `npm run build`
- Build output directory: `out`
- Environment variables: everything from `.env.local` (set NODE_VERSION=20)

To rebuild when you publish: Pages > Settings > Builds > Deploy hooks, then add that URL as a
webhook in Sanity (manage > API > Webhooks, trigger on create/update/delete).
# themeridian-blog
"# themeridian-blog" 
