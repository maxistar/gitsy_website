import data from './generated-releases.json' with { type: 'json' };

export const releaseHistory = data.releases;
export default data.current;
