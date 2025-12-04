
## `reflection.md`

```md
# Reflection — Lab 1 Component Creation & Props

## How did you handle optional props in your components?
I used TypeScript optional properties (`prop?: type`) in the type definitions and provided sensible defaults in the component implementations (for example `showEmail = false`). For callbacks like `onClose` or `onAddToCart`, I guarded calls (`if (onAddToCart) onAddToCart(id)`) so the component is safe whether a consumer passes a callback or not.

## What considerations did you make when designing the component interfaces?
- **Reusability**: Keep props minimal and focused so components are flexible across apps.
- **Discoverability**: Place shared types in `src/types/index.ts` to make interfaces easy to find.
- **Optional vs required**: Make only truly required data required (e.g., `user` or `product`), and make UI modifiers optional with default values.
- **Callback shapes**: Keep callback signatures concise and specific (e.g., `(id: string) => void`) to make integration straightforward.

## How did you ensure type safety across your components?
- All prop shapes are declared in TypeScript interfaces and imported where needed.
- I used explicit return types for components (React.FC<...>) and typed callbacks.
- Tests check that components render required data and call callbacks with expected arguments.

## What challenges did you face when implementing component composition?
- **State flow**: Managing state between parent and child components requires clear callback conventions (I used ID-based callbacks).
- **Children vs props**: Deciding whether some extra content should be a prop or `children`. I used `children` for flexible, arbitrary insertions and props for structured data.
- **Default behaviors**: Ensuring components behave predictably even when optional props are omitted required clear defaults and guards.

## What I learned
- Separating types into a single file helps maintain consistency across components.
- Small, well-typed interfaces reduce integration friction.
- Writing small tests for each component quickly catches prop-handling bugs.

## Next steps / Improvements
- Add more comprehensive accessibility attributes (roles, aria-*).
- Improve visual tests or snapshot tests to cover style regressions.
- Add Storybook for interactive documentation and visual exploration.
