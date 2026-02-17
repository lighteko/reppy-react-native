## Must-follow Architecture for Expo React Native

- Use Expo Router for all navigation and routing.
- Place business logic in `src/domains`.
- Place presentational, UI-only components in `src/atomics` (Atomic Design pattern).
- Place reusable, domain-neutral utilities and logic in `src/shared`.
- Respect dependency boundaries:
  - `src/shared` must not depend on `src/domains`.
  - `src/atomics` must not depend on `src/domains`.

## TanStack Query Usage

- Do **not** use `useQuery`, `useMutation`, or `useInfiniteQuery` hooks directly.
- Use only the custom hooks: `useApiQuery`, `useApiMutation`, `useApiInfiniteQuery`.
- All query keys must use centralized factories (e.g., `QUERY_KEYS`).
