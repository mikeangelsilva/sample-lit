# Admin Dashboard — Project Guidelines

A **Lit + Vite + TypeScript** admin dashboard for list/table views, built with web components.

## Stack

- **[Lit 3.x](https://lit.dev/docs/)** — Web components framework. All components extend `LitElement`.
- **Vite 8** — Dev server and bundler.
- **TypeScript 5.9** — Strict mode enabled (`strict: true`, `noUnusedLocals`, `noUnusedParameters`).

## Build & Dev

```sh
npm run dev      # start dev server (Vite)
npm run build    # tsc + vite build
npm run preview  # preview production build
```

## Component Conventions

- Use `@customElement('tag-name')` decorator for component registration.
- Always extend `LitElement`; use `html` tagged templates for rendering.
- Define types in global `HTMLElementTagNameMap` for every custom element.
- Prefer `LitElement` CSS parts and slots for extensibility — document with JSDoc `@slot` / `@csspart`.

Example pattern: [src/app-root.ts](../src/app-root.ts)

## UI Components — Enchanted Web Components (MCP)

**Always use the `enchanted-web-components` MCP server** when building UI.

- Before writing a new component, call `mcp_enchanted-web_search_components` to find an existing one.
- Fetch component API with `mcp_enchanted-web_get_component_docs` before using it.
- Use `mcp_enchanted-web_get_usage_example` to see live usage patterns.
- Use `mcp_enchanted-web_get_design_tokens` for spacing, color, and typography tokens — never hardcode values.

## TypeScript

- Strict mode is on — avoid `any`; use proper types.
- Experimental decorators are enabled for Lit; do not suppress decorator-related TS warnings without cause.
- `noEmit: true` — TypeScript is type-checking only; Vite handles bundling.
