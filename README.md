# Rahul Rumalla - Personal Website

Personal portfolio website showcasing talks, blog, and professional background in music and Web3 industries.

Built with [VitePress](https://vitepress.dev) and deployed to GitHub Pages.

## Quick Start

```bash
# 1. Install dependencies
npm ci

# 2. Start development server
npm run docs:dev
```

Visit http://localhost:5173

## Commands

```bash
npm run docs:dev      # Start dev server with hot reload
npm run docs:build    # Build for production
npm run docs:preview  # Preview production build locally
npm run docs:clean    # Clean build cache
```

## Project Structure

```
docs/
├── index.md              # Homepage (hero layout)
├── about.md              # About/bio page
├── talks.md              # Conference talks with videos
├── blog/                 # Blog placeholder (links to Substack)
├── public/               # Static assets
│   └── profile.jpg
└── .vitepress/
    ├── config.mts        # Site configuration
    └── theme/
        ├── index.js      # Theme setup
        └── custom.css    # Custom styling
```

## Deployment

Automatic deployment to GitHub Pages via GitHub Actions on push to `main` branch.

See [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) for details.

## Tech Stack

- **Framework:** VitePress v1.0.0-rc.20
- **Package Manager:** npm
- **Node Version:** 22+
- **Hosting:** GitHub Pages
- **CI/CD:** GitHub Actions

## License

© 2025 Rahul Rumalla · RSQUARE UG
