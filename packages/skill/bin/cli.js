#!/usr/bin/env node
import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_NAME = 'dovetailcss';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, '../skill-src');

// Optional: --dir .claude/skills for tools that use their own folder
const flag = process.argv.indexOf('--dir');
const base = flag > -1 ? process.argv[flag + 1] : '.agents/skills';
const target = path.resolve(process.cwd(), base, SKILL_NAME);

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });

console.log(`Installed ${SKILL_NAME} skill to ${path.relative(process.cwd(), target)}`);
