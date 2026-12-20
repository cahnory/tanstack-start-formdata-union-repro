import { createServerFn } from "@tanstack/react-start";

type Input = FormData | { title: string };

const parse = (data: Input) =>
  data instanceof FormData ? { title: String(data.get("title")) } : data;

// OK
export const formDataOnly = createServerFn({ method: "POST" })
  .validator((data: FormData) => parse(data))
  .handler(({ data }) => data.title);

// OK
export const objectOnly = createServerFn({ method: "POST" })
  .validator((data: { title: string }) => parse(data))
  .handler(({ data }) => data.title);

// Type error: the validator input `FormData | { title: string }` is rejected
export const union = createServerFn({ method: "POST" })
  .validator((data: Input) => parse(data))
  .handler(({ data }) => data.title);
