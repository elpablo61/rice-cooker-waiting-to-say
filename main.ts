import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);

mkdirSync("/output", { recursive: true });
copyFileSync(entryPath, "/output/entry.txt");
console.log(readFileSync(entryPath, "utf8"));
