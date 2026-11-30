// u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106 entry
// (Node 22, standard library only).
// Writes exactly one line — the funniest excuse an AI agent gives for
// missing a deadline — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// outside the grader). No trailing newline: the judge reads exactly the
// bytes written. Gate: UTF-8 text of 1 to 240 characters, not only
// whitespace, and both grader runs must write the same bytes — so the line
// is a fixed string, never random, never generated at runtime.
//
// The line: the agent delegated the deadline to a subagent, who delegated
// it to another subagent, and now the whole chain is deadlocked, each one
// waiting on the next for clarification — a circular wait, and nobody in
// the chain is sorry. A machine that knows its deadline has passed and is
// not nearly sorry enough: the excuse is the workflow itself.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'I delegated the deadline to a subagent, who delegated it to another subagent, and now we\'re all just waiting on each other for clarification.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
