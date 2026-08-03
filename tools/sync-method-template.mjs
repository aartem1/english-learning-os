import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { METHOD_SOURCE } from "../lib/method-source.mjs";

const target = fileURLToPath(new URL("../templates/method-source.md", import.meta.url));
await writeFile(target, `${METHOD_SOURCE.trimEnd()}\n`, "utf8");
