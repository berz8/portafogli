# Agent Guidelines for Portafogli

## Commands
- **Build**: `bun run build`
- **Lint**: `bun run lint` (Biome linter)
- **Format**: `bun run format` (Biome formatter)
- **Test**: `bun run test` (Vitest)
- **Single test**: `bunx vitest run <test-file>`
- **Type check**: Run `bun run check` (includes Biome check)

## Code Style
- **Formatting**: Use Biome with tab indentation, double quotes for strings
- **Imports**: Auto-organize imports enabled, use `@/*` path aliases for src imports
- **TypeScript**: Strict mode enabled, no unused locals/parameters
- **Components**: Follow shadcn/ui patterns with cva for variants
- **UI Components**: Use `bunx shadcn@latest add <component>` for new components
- **Styling**: Use Tailwind CSS with `cn()` utility for class merging
- **Database**: Drizzle ORM with SQLite, use `bun run db:*` commands for migrations