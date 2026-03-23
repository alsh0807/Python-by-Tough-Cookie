# Python by Tough Cookie

A Python guide for First-time Coder — Documentation site built with Astro and Starlight.

## Local Development

```bash
npm install
npm run dev
```

Local dev server runs at `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

Production output is generated in `dist/`.

## Project Structure

```text
.
├── public/                   # Static assets
├── src/
│   ├── assets/               # Images such as logos
│   ├── components/           # Starlight component overrides
│   │   └── SiteTitle.astro   # Custom header title component
│   ├── content/
│   │   └── docs/             # Documentation content
│   │       ├── index.mdx     # Landing page
│   │       ├── guides/       # Guide pages
│   │       └── reference/    # Reference pages
│   └── styles/
│       └── custom.scss       # Site-wide custom styles
├── astro.config.mjs          # Astro and Starlight config
├── package.json              # Scripts and dependencies
└── tsconfig.json             # TypeScript config
```

## Notes

- Main docs content lives in `src/content/docs`.
- Site-level styling is managed in `src/styles/custom.scss`.
- The header title is customized in `src/components/SiteTitle.astro`.

## Acknowledgements

Built with Astro and Starlight.
UI customization were assisted by OpenAI Codex.
