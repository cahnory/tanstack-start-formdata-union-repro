# TanStack Start: `FormData | object` validator input rejected

```sh
npm install
npm run typecheck
```

`src/repro.ts`: a POST server function validator accepting `FormData` alone or an object alone type-checks, but one accepting the union `FormData | { title: string }` fails.
