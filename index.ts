import { run } from './lib/handler';

// This re-export form is what triggers the bug. Replacing it with
//   import type { Options } from './lib/handler';
//   export type { Options };
// makes the build reliable.
export type { Options } from './lib/handler';

export const api = { run };
