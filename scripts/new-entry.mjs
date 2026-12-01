// Usage: npm run new "Title of the entry"
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('Usage: npm run new "Title of the entry"'); process.exit(1); }
const n = new Date();
const date = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
const slug = title.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dir = `src/content/log/${date}-${slug}`;
const file = `${dir}/index.md`;
if (existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
mkdirSync(dir, { recursive: true });
writeFileSync(file, `---
title: ${JSON.stringify(title)}
date: ${date}
# research, reading, conversation, visit, experiment, iteration, feedback, user test, reflection
type: research
summary: ""
# for example: [OLR03-I-2, OLR05-I-1]
outcomes: []
draft: true
---

## What I did

## What I found

## What I decided and why

## Next step
`);
console.log(`Created ${file}. Put images in the same folder. Set draft to false to publish.`);
