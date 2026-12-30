import data from './release.json' with { type: 'json' };

export function validateRelease(release) {
  if (!release || typeof release !== 'object' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(release.versionName) ||
      !Number.isSafeInteger(release.versionCode) || release.versionCode < 1 ||
      release.tag !== `v${release.versionName}` ||
      release.releaseUrl !== `https://github.com/maxistar/gitsy/releases/tag/${release.tag}` ||
      !['unverified', 'submitted-alpha'].includes(release.playStatus) ||
      typeof release.notesProvenance !== 'string' || !release.notesProvenance.trim() ||
      !['en', 'ru', 'de'].every(locale => Array.isArray(release.notes?.[locale]) &&
        release.notes[locale].length > 0 && release.notes[locale].every(note => typeof note === 'string' && note.trim() && !/TODO:?\s*RELEASE[ _]NOTES/i.test(note)))) {
    throw new Error('Invalid release metadata');
  }
  return release;
}

export default validateRelease(data);
