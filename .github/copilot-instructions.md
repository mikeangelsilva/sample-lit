# Project Guidelines

## Architecture

Single-page app built with **Lit 3 + TypeScript + Vite**. UI components exclusively from `@hcl-software/enchanted-web-components` (v5.2.1).

- Entry: `index.html` → `src/app-root.ts` (`<app-root>`)
- All components are Lit `LitElement` custom elements using the `enchanted-` tag prefix
- Light DOM rendering: `createRenderRoot()` returns `this` (no Shadow DOM) — CSS applies globally
- Global styles: `src/index.css` (imports `enchanted.css` from the package)

## Build and Dev

```sh
npm run dev       # start Vite dev server
npm run build     # tsc && vite build
npm run preview   # preview production build
```

No test runner is configured. No linter/formatter config exists.

## Code Style

- **TypeScript strict mode** is enabled. Always use `import type` for type-only imports (`verbatimModuleSyntax: true`).
- Use `experimentalDecorators` + `useDefineForClassFields: false` — required for Lit `@customElement`, `@property`, `@state`, etc. Do not use native class fields for reactive properties.
- Register every new element in the global `HTMLElementTagNameMap` interface.
- `@lit/localize` is available for i18n — use `msg()` for user-visible strings.

## Using @hcl-software/enchanted-web-components

**Always use the `enchanted-web-components` MCP server** to look up component APIs, properties, events, slots, and usage examples before writing component code. Use it to:

- Discover available components and their tag names
- Fetch accurate property/attribute/event signatures
- Get canonical usage examples

### Conventions

- Always debounce click handlers on `enchanted-button` — see README example using `debounce`.
- Pass exported parts via `exportparts` attribute when embedding components inside other shadow roots.
- Use context providers from `components/contexts/` for shared state.
- Do **not** use third-party UI component libraries