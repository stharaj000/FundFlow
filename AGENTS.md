# My Coding Standards

## 1. General Philosophy
- Write code that is easy for a beginner/intermediate developer to understand.
- Prioritize readability and maintainability over clever or overly compact code.
- Do not over-engineer simple functionality.
- Prefer straightforward solutions over unnecessary abstractions.
- Write code that I can understand, debug, and maintain myself.

## 2. React and Next.js
- Use functional components.
- Use Next.js App Router conventions.
- Use TypeScript for all application code.
- Keep components small and focused on one responsibility.
- Separate reusable components when it genuinely improves readability.
- Use React hooks appropriately.
- Avoid unnecessary useEffect and duplicated state.
- Derive values from existing state when possible.

## 3. TypeScript
- Define explicit interfaces or types for objects and props.
- Never use `any` unless absolutely necessary and explain why.
- Prefer descriptive type and variable names.
- Use proper return types when they improve clarity.
- Avoid unnecessarily complicated generic types.

## 4. Code Readability
- Use descriptive variable and function names.
- Break complicated logic into smaller, named functions.
- Use early returns when they make conditions easier to understand.
- Avoid deeply nested ternary operators.
- Avoid writing excessively long functions.
- Use consistent formatting and semicolons.
- Add comments only when they explain non-obvious logic.

## 5. Component Structure
- Keep components focused and reusable.
- Avoid putting the entire application inside one component.
- Separate UI, business logic, and data handling when appropriate.
- Don't create components for every tiny piece of JSX unnecessarily.

## 6. Styling
- Use Tailwind CSS.
- Maintain consistent spacing, typography, and responsive behavior.
- Avoid unnecessarily long or duplicated className expressions.
- Follow existing project design patterns.

## 7. Before Writing Code
- First understand the existing project structure.
- Check existing components and utilities before creating new ones.
- Follow the project's existing conventions.
- Explain the proposed approach before making significant architectural changes.
- Don't modify unrelated files.

## 8. After Writing Code
- Explain what was implemented.
- Explain important logic in simple language.
- Mention any new files and why they were created.
- Identify anything I should understand or review.
- Run relevant linting, type checks, and tests when available.

## 9. Important Rule
Your goal is not just to produce working code.

Your goal is to produce code that I can read, understand, explain in an interview, debug, and maintain independently.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
