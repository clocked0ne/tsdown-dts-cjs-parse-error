import {defineConfig} from 'tsdown';

export default defineConfig({
  dts: true,
  entry: ['./index.ts'],
  format: ['esm', 'cjs']
});
