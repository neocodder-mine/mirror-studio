import { store } from '../home/state.js';
import { refreshCF } from './curseforge.js';
import { refreshMR } from './modrinth.js';
import { render, renderFeature } from '../home/catalog.js';
async function refreshStats() {
    if (store.syncing) {
        return;
    }
    store.syncing = true;
    try {
        await Promise.allSettled([refreshCF(), refreshMR()]);
    }
    finally {
        store.syncing = false;
        renderFeature();
        render();
    }
}
export { refreshStats };
