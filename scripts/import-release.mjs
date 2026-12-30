import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import release from '../src/data/release.mjs';

const [tag, ...options] = process.argv.slice(2);
if (!/^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(tag ?? '')) {
  throw new Error('Usage: node scripts/import-release.mjs vX.Y.Z [--play-status unverified|submitted-alpha]');
}
const statusIndex = options.indexOf('--play-status');
const playStatus = statusIndex < 0 ? 'unverified' : options[statusIndex + 1];
if (!['unverified', 'submitted-alpha'].includes(playStatus)) throw new Error('Invalid --play-status');

const versionName = tag.slice(1);
const response = await fetch(`https://api.github.com/repos/maxistar/gitsy/releases/tags/${tag}`, {
  headers: { accept: 'application/vnd.github+json', 'user-agent': 'gitsy-website-release-import' }
});
if (!response.ok) throw new Error(`GitHub Release ${tag} was not found or is unavailable (${response.status})`);
const ghRelease = await response.json();
if (ghRelease.draft || ghRelease.tag_name !== tag) throw new Error(`GitHub Release ${tag} is not published`);

const temp = await mkdtemp(path.join(os.tmpdir(), 'gitsy-release-import-'));
try {
  const git = (...args) => {
    const result = spawnSync('git', args, { cwd: temp, encoding: 'utf8' });
    if (result.status !== 0) throw new Error(result.stderr.trim() || `git ${args[0]} failed`);
    return result.stdout.trim();
  };
  git('init', '-q');
  git('fetch', '--depth=1', 'https://github.com/maxistar/gitsy.git', `refs/tags/${tag}`);
  const show = file => git('show', `FETCH_HEAD:${file}`);
  const gradle = show('app/build.gradle');
  const names = [...gradle.matchAll(/^\s*versionName\s+["']([^"']+)["']\s*$/gm)].map(x => x[1]);
  const codes = [...gradle.matchAll(/^\s*versionCode\s+(\d+)\s*$/gm)].map(x => Number(x[1]));
  if (names.length !== 1 || codes.length !== 1 || names[0] !== versionName) throw new Error('Tag and app versionName do not match exactly once');
  const notes = {};
  for (const [locale, directory] of [['en', 'en-US'], ['ru', 'ru-RU'], ['de', 'de-DE']]) {
    const body = show(`fastlane/metadata/android/${directory}/changelogs/${codes[0]}.txt`);
    const lines = body.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    if (lines[0] && /^RELEASE NOTES\s*\(/i.test(lines[0])) lines.shift();
    notes[locale] = lines.map(x => x.replace(/^[-*]\s+/, '').trim()).filter(Boolean);
    if (!notes[locale].length || notes[locale].some(x => /TODO:?\s*RELEASE[ _]NOTES/i.test(x))) throw new Error(`Missing or placeholder release notes for ${directory}`);
  }
  const candidate = {
    versionName, versionCode: codes[0], tag,
    releaseUrl: `https://github.com/maxistar/gitsy/releases/tag/${tag}`,
    playStatus, notesProvenance: `Imported from immutable ${tag}.`, notes
  };
  if (candidate.versionCode < release.versionCode) throw new Error('Older release rejected');
  if (candidate.versionCode === release.versionCode) {
    if (JSON.stringify(candidate) !== JSON.stringify(release)) throw new Error('Conflicting data for current version; review release status or notes');
    console.log(`${tag} already matches src/data/release.json; no changes made.`);
  } else {
    await writeFile('src/data/release.json', `${JSON.stringify(candidate, null, 2)}\n`);
    console.log(`Imported ${tag} into src/data/release.json. Review the diff, then publish the website manually.`);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
