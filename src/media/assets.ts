import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

/* The media stylesheet and script are written to be read; browsers get them without comments and indentation.
   The script trim relies on media.js having no multi-line strings. */
const source = (file: string) => readFileSync(path.join(process.cwd(), "src/media", file), "utf8").replace(/\r\n/g, "\n");
export const styles = () => source("media.css").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "").replace(/;\}/g, "}");
export const script = () => source("media.js").replace(/^\s*\/\/.*\n/gm, "").replace(/\/\* -+.*-+ \*\/\n/g, "").replace(/ \/\/ [^"'`\n]*$/gm, "").replace(/^\s+/gm, "");
/** A short stamp for the address, so a changed file is fetched again and an unchanged one never is. */
export const stamp = (text: string) => createHash("sha1").update(text).digest("hex").slice(0, 8);
