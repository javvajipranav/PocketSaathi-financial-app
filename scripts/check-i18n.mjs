import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const i18nPath = path.resolve(__dirname, '../src/data/i18n.ts');

const source = fs.readFileSync(i18nPath, 'utf8');

// Extract all interface keys from `export interface Translations { ... }`
const ifaceMatch = source.match(/export interface Translations\s*\{([\s\S]*?)\}/);
if (!ifaceMatch) {
  console.error('Could not locate Translations interface in src/data/i18n.ts');
  process.exit(1);
}

const interfaceKeys = [...ifaceMatch[1].matchAll(/^\s*([a-zA-Z0-9_]+)\s*:\s*string;/gm)].map((m) => m[1]);
const langs = ['en', 'hi', 'ta', 'te'];

// Parse each language object block inside `export const I18N`
const i18nStart = source.indexOf('export const I18N');
if (i18nStart === -1) {
  console.error('Could not locate I18N object in src/data/i18n.ts');
  process.exit(1);
}
const i18nBody = source.slice(i18nStart);

function extractLangBlock(lang) {
  const marker = new RegExp(`\\n  ${lang}: \\{`);
  const m = i18nBody.match(marker);
  if (!m || m.index === undefined) return null;
  let idx = m.index + m[0].length;
  let depth = 1;
  const start = idx;
  while (idx < i18nBody.length && depth > 0) {
    const ch = i18nBody[idx];
    if (ch === '{') depth += 1;
    else if (ch === '}') depth -= 1;
    idx += 1;
  }
  return i18nBody.slice(start, idx - 1);
}

const ALLOWED_IDENTICAL = new Set(['openAiAssistant', 'aiAssistantTitle']);
let hasErrors = false;
const parsed = {};

for (const lang of langs) {
  const block = extractLangBlock(lang);
  if (!block) {
    console.error(`[FAIL] Missing language block: ${lang}`);
    hasErrors = true;
    continue;
  }
  const map = {};
  const entryRe = /^\s*([a-zA-Z0-9_]+):\s*(?:'((?:\\'|[^'])*)'|"((?:\\"|[^"])*)")/gm;
  let match;
  while ((match = entryRe.exec(block)) !== null) {
    map[match[1]] = (match[2] ?? match[3] ?? '').trim();
  }
  parsed[lang] = map;

  const missing = interfaceKeys.filter((k) => !(k in map));
  const empty = interfaceKeys.filter((k) => k in map && map[k].length === 0);

  if (missing.length > 0) {
    console.error(`[FAIL] ${lang}: missing ${missing.length} key(s): ${missing.join(', ')}`);
    hasErrors = true;
  }
  if (empty.length > 0) {
    console.error(`[FAIL] ${lang}: empty ${empty.length} key(s): ${empty.join(', ')}`);
    hasErrors = true;
  }
  if (missing.length === 0 && empty.length === 0) {
    console.log(`[PASS] ${lang}: ${interfaceKeys.length}/${interfaceKeys.length} keys present and non-empty.`);
  }
}

// Check for untranslated strings identical to English (informational warning unless unexpected)
if (parsed.en) {
  for (const lang of ['hi', 'ta', 'te']) {
    if (!parsed[lang]) continue;
    const identical = interfaceKeys.filter(
      (k) => !ALLOWED_IDENTICAL.has(k) && parsed[lang][k] && parsed[lang][k] === parsed.en[k]
    );
    if (identical.length > 0) {
      console.warn(`[WARN] ${lang}: ${identical.length} key(s) identical to English: ${identical.join(', ')}`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  console.error('\nTranslation completeness check FAILED.');
  process.exit(1);
}
console.log(`\nTranslation completeness check PASSED (${interfaceKeys.length} keys x ${langs.length} languages).`);
