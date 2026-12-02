// A new list opens on its first item, large, with the tiers beside it: one decision at a time instead of a wall of
// pictures. "Show everything" leaves; leaving without ranking anything turns this off, and the box in One at a time's
// own window turns it back on.
import { local } from '../../core/local';

export async function rankOneAtATimeFirst(): Promise<void> {
    if (local.get('pt_startfull') === '1') return;
    const { setupStream, startQuietly } = await import('./stream');
    setupStream();
    startQuietly();
}
