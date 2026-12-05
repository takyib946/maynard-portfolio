# MAYNARD — 3D Creator

A responsive portfolio landing page built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
pnpm install
pnpm dev
```

Create a production build with `pnpm build` and serve it with `pnpm preview`.

The portfolio uses the image URLs supplied in the brief. Replace them with locally hosted assets if you need the page to work without an internet connection.

## Publish on GitHub Pages

The included GitHub Actions workflow builds the site and publishes it to GitHub Pages whenever a commit is pushed to `main`. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The public site will be available at `https://<your-github-username>.github.io/<repository-name>/` after the first successful deployment.
