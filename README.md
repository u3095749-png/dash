<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a4c9e232-e299-4a51-b4ca-644b15e7fee6

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Production performance checks

Build and serve the production bundle before running Lighthouse:

1. `npm run build`
2. `npm start`
3. Audit `http://localhost:4173/`

Do not use the development server (`npm run dev`) to benchmark production performance.
