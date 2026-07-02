# tsdown dual-format dts `PARSE_ERROR` reproduction

Building an ESM+CJS package with `dts: true` fails during the declaration build:

```
[PARSE_ERROR] Cannot use export statement outside a module
   ╭─[ dist/index.cjs:1:1 ]
 1 │ export { }
```

## Steps

```sh
npm ci          # uses the committed package-lock.json (tsdown@0.22.3 / rolldown@1.1.4)
npm run build   # fails deterministically
```

> Use `npm ci` rather than `npm install` so the exact pinned versions are used. With
> `npm install`, the version ranges could resolve to a newer (potentially fixed)
> release and mask the bug.

## Required conditions (all of them)

1. `format: ['esm', 'cjs']` + `dts: true` (dual `.d.mts` **and** `.d.cts`).
2. `package.json` with `"type": "module"` and a dual `exports` map whose `require`
   condition points at the emitted `./dist/index.cjs` / `./dist/index.d.cts`.
3. The **entry lives at the package root** (`./index.ts`, next to `package.json` and
   `dist/`). Moving it under `src/` and setting `entry: ['./src/index.ts']` makes the
   build pass — see notes below.
4. A local module (`./lib/handler.ts`) that exports a **value whose signature
   references a type**, and the **entry re-exports that type with
   `export type { X } from './lib/handler'`** while importing the value.

No third-party dependencies are needed.

## Workaround

In `index.ts`, replace

```ts
export type { Options } from './lib/handler';
```

with

```ts
import type { Options } from './lib/handler';
export type { Options };
```

Build then passes reliably.

## What makes it pass (each independently)

- Entry under `src/` instead of the package root.
- The `import type … + export type { … }` block workaround above.
- A type-only entry (no value export), or a value whose signature does not reference
  the re-exported type.
