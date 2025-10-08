# Agent Guidelines for simple-dot-widget-exploration

## Build/Lint/Test Commands
- **Build**: `npm run build` or `next build --turbopack`
- **Dev server**: `npm run dev` or `next dev --turbopack` (NEVER run automatically - leave to user)
- **Type check**: `npm run typecheck` or `tsc --noEmit`
- **Lint**: `npm run lint`
- **No test framework configured** - run lint and typecheck after changes DO NOT "npm run build" leave that to the user.

## Code Style Guidelines

### TypeScript & Imports
- Use strict TypeScript with path aliases (`@/*` → `./src/*`)
- Import organization enabled via Biome
- Use JSDoc comments for exported functions

### Formatting (Biome)
- **Indentation**: Tabs (2 spaces width)
- **Line width**: 80 characters
- **Quotes**: Double quotes
- **Semicolons**: Always required
- **Trailing commas**: All
- **Arrow parentheses**: Always

### Naming Conventions
- **Files**: kebab-case (enforced by Biome)
- **Components**: PascalCase
- **Functions**: camelCase
- **Types**: PascalCase

### Component Patterns
- Use `class-variance-authority` for component variants
- Use `cn()` utility for conditional class merging
- Follow shadcn/ui patterns for UI components

### Error Handling
- Use try-catch blocks with descriptive error messages
- Log errors with `console.error()`
- Return fallback values on errors when appropriate

### Security
- Never expose secrets or API keys
- Validate all user inputs
- Use proper TypeScript types for data validation