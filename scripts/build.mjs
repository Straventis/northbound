import { cp, mkdir, readFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const catalog = JSON.parse(await readFile(path.join(root, "data/tutorials.json"), "utf8"));
const subjects = JSON.parse(await readFile(path.join(root, "data/subjects.json"), "utf8"));
const subjectAreas = new Map(subjects.map((subject) => [subject.id, subject.area]));
const groups = new Set(catalog.groups.map((group) => group.id));
const lessonIds = new Set();
for (const lesson of catalog.lessons) {
  const area = subjectAreas.get(lesson.subjectId);
  const prefix = `subjects/${area}/${lesson.subjectId}/tutorials/`;
  if (!area || !groups.has(lesson.group) || lessonIds.has(lesson.id) ||
      !lesson.path.startsWith(prefix) || !/^[a-z0-9-]+\.md$/.test(lesson.path.slice(prefix.length))) {
    throw new Error(`Invalid tutorial entry: ${lesson.id}`);
  }
  lessonIds.add(lesson.id);
  await readFile(path.join(root, lesson.path), "utf8");
}
await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, "data"), { recursive: true });
for (const file of ["index.html", "subjects.html", "styles.css", "subjects.css", "tutorials.css", "compass.css", "compass.js", "script.js", "subjects.js"]) {
  await cp(path.join(root, file), path.join(output, file));
}
for (const file of ["subjects.json", "tutorials.json"]) {
  await cp(path.join(root, "data", file), path.join(output, "data", file));
}
for (const lesson of catalog.lessons) {
  const target = path.join(output, lesson.path);
  await mkdir(path.dirname(target), { recursive: true });
  await cp(path.join(root, lesson.path), target);
}
