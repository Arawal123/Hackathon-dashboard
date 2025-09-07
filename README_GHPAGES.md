
# GitHub Pages Deployment (Static Export)

This project was patched to work on GitHub Pages:
- API route moved to a **Service Worker** that mocks `/api/generate-report` (client-side).
- Absolute asset paths replaced with a dynamic **asset prefix** so images load under `/REPO_NAME`.
- **Static export** enabled via `next.config.mjs` (`output: 'export'`).

## Build & Deploy
```bash
# 1) Install deps
npm install

# 2) Build static site to ./out
npm run export

# 3) Push the ./out folder to the gh-pages branch or set Pages to serve from /docs
# Option A: publish 'out' as your repository root on the 'gh-pages' branch
npx gh-pages -d out

# Option B: if using GitHub Pages from the /docs folder on main:
rm -rf docs && mkdir docs && cp -r out/* docs/
git add docs && git commit -m "Publish docs" && git push
```

## Notes
- If your repository name is `student-dropout-dashboard`, update `package.json -> homepage` to:
  `https://<username>.github.io/student-dropout-dashboard`

- The app registers `public/sw.js` on load to intercept POST `/api/generate-report` and returns a mock report.
- Dynamic route `/student/[id]` is rendered client-side; direct deep links on GitHub Pages may require the 404 fallback trick.
