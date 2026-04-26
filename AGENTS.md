# Project Guidelines

- Componentize admin sections aggressively, but along real responsibility boundaries: pages fetch/authenticate as Server Components, shells and static wrappers stay server-rendered, and only components that need browser state, transitions, form events, drag-and-drop, or confirmations should be Client Components.
- Prefer small admin components named after their job, such as `SectionHeader`, `CreateForm`, `Table`, `Row`, `Card`, `Badges`, and `Actions`, instead of growing one large section component.
- Never put multiple components in the same file unless the file is intentionally using the Composition pattern. When a parent component needs private child components, turn it into a folder with `index.tsx`, move each child component to its own file, and place shared local types in `types.ts`.
