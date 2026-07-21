# IvoGo Coding Rules

- Use PNPM only. Do not use npm or yarn.
- Use the Next.js App Router under `src/app`.
- Keep the app mobile-first by default.
- Use `@/` imports for code inside `src`.
- Keep feature code under `src/features/<feature-name>`.
- Keep shared UI primitives under `src/components/ui`.
- Keep layout components under `src/components/layout`.
- Keep reusable non-layout components under `src/components/shared`.
- Validate runtime environment access through `src/lib/env.ts`.
- Do not add Express, NestJS, Socket.IO, Redis, React Native, or a separate backend server.
- Do not implement auth, Prisma, payments, realtime, uploads, maps, or OCR until those tasks are explicitly requested.
