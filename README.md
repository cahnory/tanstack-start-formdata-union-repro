# TanStack Start: `FormData | object` validator input rejected

[Open in StackBlitz](https://stackblitz.com/github/cahnory/tanstack-start-formdata-union-repro): the type check runs on startup.

Locally:

```sh
npm install
npm run typecheck
```

`src/repro.ts`: a POST server function validator accepting `FormData` alone or an object alone type-checks, but one accepting the union `FormData | { title: string }` fails with TS2345.

Reproduced with TypeScript 5.9.3 (used here, so that it runs in StackBlitz) and 7.1.2.
