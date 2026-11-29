import { initialTeam } from '../data/team.js';

const store = {
    statsAsOf: '2026-11-29',
    statsSource: 'snapshot',
    language: 'en',
    filter: 'popular',
    current: null,
    lastFocus: null,
    serial: 0,
    motionOff: false,
    mrComplete: false,
    teamLive: false,
    teamIndex: 0,
    teamPaused: false,
    teamHover: false,
    members: initialTeam.map(member => ({ ...member })),
    syncing: false
};
try {
    store.language = localStorage.getItem('mirror-language') === 'ru' ? 'ru' : 'en';
    store.motionOff = localStorage.getItem('mirror-motion') === 'off';
}
catch {
}
export { store };
