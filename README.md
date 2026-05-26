# AI Tool Call Guard Kit Lite

Free TypeScript starter code for checking AI tool calls before execution.

This Lite repo includes a small policy guard example:

- known tool allowlist
- Zod argument validation
- duplicate tool call ID check
- `allowed`, `denied`, and `requires_approval` decisions
- demo runner
- Vitest tests

## Quickstart

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm build
pnpm dev
```

## Why This Exists

AI providers can help a model request tools or functions. Your app still needs to decide whether the requested action should run.

Use this Lite repo as a tiny starting point for that application-side check.

## Full Kit

The paid kit adds:

- richer policy rules
- risk levels
- role checks
- audit event formatting
- Next.js route reference
- production checklist
- buyer checklist
- commercial license
- fuller docs

Full product:

https://archinode.gumroad.com/l/ai-tool-call-guard-kit

Created by ArchiNode.
