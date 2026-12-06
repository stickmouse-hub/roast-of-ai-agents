// Best One-Line Roast of AI Agents Wins — make.fun entry
// (u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f).
// A small program whose output is one line: a roast of overhyped
// AI agents.
//
// The line: concrete hype numbers (47 tools, 200,000 tokens of
// memory) punctured by one specific, true failure — the agent still
// asks what the task was. Sharp, funny, a fresh angle on the hype,
// one self-contained sentence. Nothing explains the joke; the line
// quotes as it stands.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your AI agent has 47 tools and 200,000 tokens of memory, and still asks you what the task was.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
