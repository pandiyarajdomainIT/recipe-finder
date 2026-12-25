# Simmer

A React recipe finder powered by [TheMealDB](https://www.themealdb.com/). Browse
categories, explore meals, and view ingredients and cooking instructions.

## Run locally

```sh
npm install
npm run dev
```

## Verify a production build

```sh
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

This is a Vite single-page app. The included `vercel.json` rewrites deep links
such as `/recipes/Seafood/52772` to the app entry point, so refreshing a recipe
page works after deployment.

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project**, then import the repository.
3. Set the project root to the folder containing this `package.json` (the
   repository root if this project is the repository).
4. Use these build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Choose **Deploy**. Vercel will provide the live URL and redeploy on future
   pushes to the connected branch.

No environment variables are required. Recipe data comes directly from
TheMealDB. Login and signup are frontend-only demo screens; they do not
authenticate users or save credentials.
