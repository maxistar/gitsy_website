import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import current from '../src/data/release.json' with { type: 'json' };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'src/data/generated-releases.json');
const locales = [
  ['en', 'en-US'],
  ['ru', 'ru-RU'],
  ['de', 'de-DE']
];

if (!/^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(current.currentTag ?? '') ||
    !['unverified', 'submitted-alpha'].includes(current.playStatus)) {
  throw new Error('src/data/release.json must contain a valid currentTag and playStatus');
}

async function getJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/vnd.github+json', 'user-agent': 'gitsy-website-build' } });
  if (!response.ok) throw new Error(`GitHub request failed (${response.status}): ${url}`);
  return response.json();
}

async function getText(url, { optional = false } = {}) {
  const response = await fetch(url, { headers: { 'user-agent': 'gitsy-website-build' } });
  if (optional && response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub request failed (${response.status}): ${url}`);
  return response.text();
}

const publicReleases = [];
for (let page = 1; ; page += 1) {
  const batch = await getJson(`https://api.github.com/repos/maxistar/gitsy/releases?per_page=100&page=${page}`);
  if (!Array.isArray(batch)) throw new Error('GitHub releases response was not a list');
  publicReleases.push(...batch.filter(item => !item.draft));
  if (batch.length < 100) break;
}

async function readRelease(githubRelease) {
  const tag = githubRelease.tag_name;
  if (!/^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(tag ?? '')) return null;
  const raw = `https://raw.githubusercontent.com/maxistar/gitsy/${tag}/`;
  const gradle = await getText(`${raw}app/build.gradle`, { optional: true });
  if (!gradle) return null;
  const versionNames = [...gradle.matchAll(/^\s*versionName\s+["']([^"']+)["']\s*$/gm)].map(match => match[1]);
  const versionCodes = [...gradle.matchAll(/^\s*versionCode\s+(\d+)\s*$/gm)].map(match => Number(match[1]));
  const versionName = tag.slice(1);
  if (versionNames.length !== 1 || versionCodes.length !== 1 || versionNames[0] !== versionName || !Number.isSafeInteger(versionCodes[0])) {
    throw new Error(`Release ${tag} has invalid or mismatched Gradle version metadata`);
  }

  const notes = {};
  for (const [locale, directory] of locales) {
    const body = await getText(`${raw}fastlane/metadata/android/${directory}/changelogs/${versionCodes[0]}.txt`, { optional: true });
    if (body === null) continue;
    const lines = body.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (lines[0] && /^RELEASE NOTES\s*\(/i.test(lines[0])) lines.shift();
    const parsed = lines.map(line => line.replace(/^[-*]\s+/, '').trim()).filter(Boolean);
    if (!parsed.length || parsed.some(line => /TODO:?\s*RELEASE[ _]NOTES/i.test(line))) {
      throw new Error(`Release ${tag} has empty or placeholder notes for ${directory}`);
    }
    notes[locale] = parsed;
  }
  return {
    versionName,
    versionCode: versionCodes[0],
    tag,
    releaseUrl: githubRelease.html_url,
    notes
  };
}

const releases = (await Promise.all(publicReleases.map(readRelease)))
  .filter(Boolean)
  .sort((a, b) => b.versionCode - a.versionCode);
const latest = releases.find(item => item.tag === current.currentTag);
if (!latest) throw new Error(`Current release ${current.currentTag} was not found as a published GitHub Release`);
if (!['en', 'ru', 'de'].every(locale => latest.notes[locale]?.length)) {
  throw new Error(`Current release ${current.currentTag} must have English, Russian, and German notes`);
}

await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, `${JSON.stringify({ current: { ...latest, playStatus: current.playStatus }, releases }, null, 2)}\n`);
console.log(`Fetched ${releases.length} published Android releases from GitHub; current release is ${latest.tag}.`);
