import { projects } from '../data/projects.js';

const total = p => (p.downloads || 0) + (p.mrDownloads || 0);

const lastUpdate = p => [p.updated, p.mrUpdated].filter(Boolean).sort().at(-1) || '';

const popularity = (a, b) => total(b) - total(a) || lastUpdate(b).localeCompare(lastUpdate(a)) || a.id.localeCompare(b.id);

const topProject = () => [...projects].sort(popularity)[0];

export { total, lastUpdate, popularity, topProject };
