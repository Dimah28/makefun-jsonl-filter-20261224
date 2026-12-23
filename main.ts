// JSONL object filter: keep lines that parse (RFC 8259) as a single
// top-level JSON object, writing their original bytes unchanged + LF.
// Grader contract: read the only file in /input (<id>.in), write
// /output/<id>.out. A line ends at LF only; CR is part of the line.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const names = readdirSync(inputDir)
  .filter((n) => n.endsWith(".in"))
  .sort();
const name = names[0];
const id = name.slice(0, -3);

const data: Buffer = readFileSync(inputDir + "/" + name);

const kept: Buffer[] = [];
const LF = 0x0a;
const CR = 0x0d;
const TAB = 0x09;
const SPACE = 0x20;
const LBRACE = 0x7b;

let start = 0;
const n = data.length;
while (start < n) {
  let end = data.indexOf(LF, start);
  if (end === -1) end = n;
  // Line is data[start..end). Fast reject: first non-JSON-whitespace
  // byte must be '{' for the line to be an object.
  let i = start;
  while (i < end && (data[i] === SPACE || data[i] === TAB || data[i] === CR)) i++;
  if (i < end && data[i] === LBRACE) {
    const text = data.toString("utf8", start, end);
    let ok = false;
    try {
      const value: unknown = JSON.parse(text);
      ok = typeof value === "object" && value !== null && !Array.isArray(value);
    } catch {
      ok = false;
    }
    if (ok) {
      kept.push(data.subarray(start, end));
      kept.push(Buffer.from([LF]));
    }
  }
  if (end === n) break;
  start = end + 1;
}

writeFileSync(outputDir + "/" + id + ".out", Buffer.concat(kept));
