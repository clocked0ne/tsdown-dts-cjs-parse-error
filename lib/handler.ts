export type Options = { id: string };

// The exported value's signature references the exported type. The entry (index.ts)
// imports this value AND re-exports the type via `export type { Options } from './handler'`.
export const run = (options: Options): string => options.id;
