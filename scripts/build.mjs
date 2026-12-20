import { cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, "data"), { recursive: true });
for (const file of ["index.html", "subjects.html", "styles.css", "subjects.css", "script.js", "subjects.js"]) {
  await cp(path.join(root, file), path.join(output, file));
}
await cp(path.join(root, "data", "subjects.json"), path.join(output, "data", "subjects.json"));
