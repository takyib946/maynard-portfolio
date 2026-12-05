import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages hosts project sites below /<repository>/; local and Netlify
// builds continue to use the domain root.
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/').pop();
const base = process.env.GITHUB_ACTIONS === 'true' && repositoryName
  ? `/${repositoryName}/`
  : '/';

export default defineConfig({
  base,
  plugins: [react()],
});
