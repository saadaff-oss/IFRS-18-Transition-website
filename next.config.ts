import type { NextConfig } from "next";

// GITHUB_PAGES is set to "true" only by the GitHub publishing workflow
// (.github/workflows/github-pages.yml). Everywhere else, including your
// computer and Vercel, the normal settings below are used.
const forGitHubPages = process.env.GITHUB_PAGES === "true";

// The repository name. GitHub Pages shows the site at
// https://<user>.github.io/<repository-name>/, so every link needs it.
// If you rename the repository on GitHub, change this to match.
const repositoryName = "IFRS-18-Transition-website";

const nextConfig: NextConfig = forGitHubPages
  ? {
      // Save every page as a plain HTML file in the "out" folder,
      // which GitHub Pages can serve.
      output: "export",
      basePath: `/${repositoryName}`,
      // Save /checklist as /checklist/index.html so GitHub Pages finds it.
      trailingSlash: true,
      // These two Next.js features do not work with plain HTML files yet.
      cacheComponents: false,
      partialPrefetching: false,
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
    };

export default nextConfig;
