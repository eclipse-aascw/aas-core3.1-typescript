// SPDX-FileCopyrightText: 2026 aas-core3.1-typescript AUTHORS
//
// SPDX-License-Identifier: MIT

import { defineConfig, type Options } from "tsup";

// One output per public entry point, see "exports" in package.json.
const entry = {
  index: "src/index.ts",
  types: "src/types.ts",
  jsonization: "src/jsonization.ts",
  stringification: "src/stringification.ts",
  verification: "src/verification.ts",
  xmlization: "src/xmlization.ts"
};

const shared: Options = {
  entry,
  // The same as our runtime dependency xmlsax-typescript, so this does not
  // raise the minimum runtime of the package.
  target: "es2020",
  sourcemap: true,
  clean: true,
  // Shared modules go into common chunks instead of being copied into every
  // entry point, so that, e.g., the classes from "./types" and the ones
  // returned by "./xmlization" are the same and instanceof works across them.
  splitting: true,
  // The declarations are emitted by tsc, see "build:declarations".
  dts: false
};

export default defineConfig([
  { ...shared, format: "esm", outDir: "dist/lib/esm" },
  { ...shared, format: "cjs", outDir: "dist/lib/cjs" }
]);
