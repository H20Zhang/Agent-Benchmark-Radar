import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MODULE_ROOT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

/**
 * Resolve the repository root from `startDirectory`, its parent directory,
 * or the canonical location of this standalone `scripts/lib/` module.
 * @param {string} [startDirectory]
 */
export function resolveRepositoryRoot(startDirectory = process.cwd()) {
  const candidates = [
    resolve(startDirectory),
    resolve(startDirectory, ".."),
    MODULE_ROOT,
  ];

  for (const candidate of candidates) {
    if (existsSync(resolve(candidate, "data", "benchmarks.json"))) {
      return candidate;
    }
  }

  throw new Error(`Unable to resolve repository root from ${startDirectory}`);
}

/** @param {...string} segments */
export function fromRepositoryRoot(...segments) {
  return resolve(resolveRepositoryRoot(), ...segments);
}
