// src/core/persist.ts
// ─────────────────────────────────────────────────────────────────────────────
//  Saving the open list to this browser: half a second after the last change,
//  and when the page closes. Each tab saves its own list; a list open in two tabs
//  is saved only by the one that opened it last.
//  The stored format itself lives in core/snapshot.ts.
// ─────────────────────────────────────────────────────────────────────────────
import { isRecord } from 'tier-engine/core';
import { byId, randomId } from '../lib/dom';
import { toast } from '../lib/ui';
import { entryById } from './items';
import { local } from './local';
import { readTiers, type StoredList, toStored } from './snapshot';
import { currentListMeta, saveListIndex, session, state } from './state';
import type { ItemId, Tier } from './types';

/** Tiers from a file or from undo history, cleaned up (unknown items and duplicates dropped). */
export const sanitizeTiers = (raw: unknown): Tier[] => readTiers(raw, (id: ItemId) => entryById.has(id), randomId);

/** The open list in its stored form. */
export const toSnapshot = (): StoredList => toStored(state, currentListMeta()?.name || '');

// ── autosave ──
let saveTimer: ReturnType<typeof setTimeout> | undefined;

/** A failed save has been reported, and nothing has saved since. */
let saveFailureShown = false;

/** Writes the open list to this browser right now. */
export function writeCurrentList(): void {
    if (session.needsPack || !session.listId || tabs.otherTabInCharge || tabs.stopped) return;
    try {
        local.set('ptl_' + session.listId, JSON.stringify(toSnapshot()));
        saveFailureShown = false;
        delete document.documentElement.dataset.unsaved;
        const meta = currentListMeta();
        if (meta) {
            meta.updated = Date.now();
            meta.count = state.tiers.reduce((count, tier) => count + tier.items.length, 0);
            saveListIndex();
            if (meta.count || state.ownItems.length) askToKeepStorage();
        }
    } catch {
        // storage full or blocked: keep ranking, but say so once (and mark the list's name) until a save works again
        document.documentElement.dataset.unsaved = '';
        if (saveFailureShown) return;
        saveFailureShown = true;
        toast(
            "Your changes aren't being saved: this browser's storage is full or blocked. Save the list as a file (Ctrl/⌘ S), then delete lists you don't need.",
            10_000,
        );
    }
}

let keepStorageAsked = false;
/**
 * Asks the browser not to clear this site's storage when space runs low (once, and only
 * when there's something worth keeping: Firefox shows a question, the others decide quietly).
 */
function askToKeepStorage(): void {
    if (keepStorageAsked || !navigator.storage?.persist) return;
    keepStorageAsked = true;
    navigator.storage
        .persisted()
        .then((kept) => kept || navigator.storage.persist())
        .catch(() => {});
}

/** Saves half a second after the last change (many quick changes, one write). */
export function autosave(): void {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(writeCurrentList, 500);
}

export function saveNow(): void {
    clearTimeout(saveTimer);
    writeCurrentList();
}

// ═════════════════════════════════════════════════════════════════════════════
//  TABS: EACH WITH ITS OWN LIST
//  Every tab can have a list open and save it, so different lists can be worked on
//  side by side. Two tabs with the same list would overwrite each other (each holds
//  its own copy and saves it), so for each list the tab that opened it last is in
//  charge: another tab with it open saves what it has, stops saving and offers to
//  reload or open another list. Tabs tell each other what they have open over a
//  BroadcastChannel (or, in a browser without one, through localStorage). The list
//  index they all share is merged on every save (core/state.ts).
// ═════════════════════════════════════════════════════════════════════════════

/** What tabs say to each other. */
type TabMessage =
    | { type: 'opened' | 'here' | 'deleted'; tab: string; list: string }
    | { type: 'who' | 'closed' | 'stop' | 'reload'; tab: string };

const tabs = { id: randomId(), otherTabInCharge: false, stopped: false };
/** The list each other open tab has open, by tab. */
export const listsInOtherTabs = new Map<string, string>();
const listeners: ((message: TabMessage) => void)[] = [];
const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('tierinator-tabs') : null;
/** Where messages go without a BroadcastChannel ("storage" fires in every other tab when it changes). */
const MESSAGE_KEY = 'pt_tabmsg';
/** Tabs from before tabs could each have a list stop saving when this changes (still written once at start). */
const OLD_TAB_KEY = 'pt_tab';
/** This tab's list, kept across a reload of this tab only. */
const TAB_LIST_KEY = 'pt_tablist';

function tell(message: TabMessage): void {
    try {
        if (channel) channel.postMessage(message);
        else local.set(MESSAGE_KEY, JSON.stringify({ ...message, n: randomId() }));
    } catch {}
}

/** Something to run when another tab says anything (the list menu redraws who has what open). */
export const onTabMessage = (listener: (message: TabMessage) => void): void => {
    listeners.push(listener);
};

const isTabMessage = (raw: unknown): raw is TabMessage =>
    isRecord(raw) &&
    typeof raw.tab === 'string' &&
    raw.tab !== tabs.id &&
    (['who', 'closed', 'stop', 'reload'].includes(raw.type as string) ||
        (['opened', 'here', 'deleted'].includes(raw.type as string) && typeof raw.list === 'string'));

function hear(raw: unknown): void {
    if (!isTabMessage(raw)) return;
    const message = raw;
    if (message.type === 'opened' || message.type === 'here') {
        listsInOtherTabs.set(message.tab, message.list);
        // another tab opened the list this one has open: that one is in charge of it now
        if (message.type === 'opened' && message.list === session.listId && !tabs.otherTabInCharge && !tabs.stopped)
            handOverToOtherTab('open');
    } else if (message.type === 'who') {
        if (session.listId && !tabs.otherTabInCharge) tell({ type: 'here', tab: tabs.id, list: session.listId });
    } else if (message.type === 'closed') listsInOtherTabs.delete(message.tab);
    else if (message.type === 'deleted') {
        if (message.list === session.listId && !tabs.stopped) handOverToOtherTab('deleted');
    } else if (message.type === 'stop') stopSaving();
    else if (message.type === 'reload') {
        stopSaving();
        location.reload();
    }
    for (const listener of listeners) listener(message);
}

/** This tab now has `id` open: it's in charge of it, and the other tabs are told. */
export function tabOpenedList(id: string): void {
    tabs.otherTabInCharge = false;
    byId('tabm').classList.remove('show');
    reopenInThisTab(id);
    tell({ type: 'opened', tab: tabs.id, list: id });
}

/** The list this tab opens when it next reloads (a restore that reloads opens what it brought back). */
export function reopenInThisTab(id: string): void {
    try {
        sessionStorage.setItem(TAB_LIST_KEY, id);
    } catch {}
}

/** The list this tab had open before it was reloaded, if it was. */
export function tabsOwnList(): string | null {
    try {
        return sessionStorage.getItem(TAB_LIST_KEY);
    } catch {
        return null;
    }
}

/** The lists open in other tabs right now (they answer within a moment). */
export async function listsOpenElsewhere(): Promise<Set<string>> {
    tell({ type: 'who', tab: tabs.id });
    await new Promise((done) => setTimeout(done, 150));
    return new Set(listsInOtherTabs.values());
}

/** A list was deleted here: a tab that has it open stops saving it, so it isn't brought back. */
export const tellListDeleted = (id: string): void => tell({ type: 'deleted', tab: tabs.id, list: id });

/**
 * Before this tab replaces everything saved (Delete everything, a restore that reloads): every other tab stops
 * saving first, so nothing old is written back, then reloads once `everyTabReload` is called.
 */
export const stopEveryOtherTab = (): void => tell({ type: 'stop', tab: tabs.id });
export const everyTabReload = (): void => tell({ type: 'reload', tab: tabs.id });

/** After "Delete everything": nothing more is written before the page reloads. */
export function stopSaving(): void {
    clearTimeout(saveTimer);
    tabs.stopped = true;
}

function handOverToOtherTab(why: 'open' | 'deleted'): void {
    if (why === 'open')
        saveNow(); // anything not yet saved here is written before the other tab carries on
    else clearTimeout(saveTimer);
    tabs.otherTabInCharge = true;
    const notice = byId('tabm');
    notice.dataset.why = why;
    notice.classList.add('show');
}

// ── wiring (runs once at start-up, from start.ts) ──
export function setupPersist(): void {
    try {
        local.set(OLD_TAB_KEY, tabs.id);
    } catch {}
    channel?.addEventListener('message', (e) => hear(e.data));
    window.addEventListener('storage', (e) => {
        if (e.key !== MESSAGE_KEY || !e.newValue) return;
        try {
            hear(JSON.parse(e.newValue));
        } catch {}
    });
    window.addEventListener('pagehide', () => {
        saveNow();
        tell({ type: 'closed', tab: tabs.id });
    });
    // back from the browser's back/forward cache: say again what this tab has open
    window.addEventListener('pageshow', (e) => {
        if (e.persisted && session.listId && !tabs.otherTabInCharge) tell({ type: 'opened', tab: tabs.id, list: session.listId });
    });
    tell({ type: 'who', tab: tabs.id });
    byId('tabuse').onclick = () => location.reload(); // reloading reads the latest saves and takes charge again
    byId('tabother').onclick = () => {
        byId('tabm').classList.remove('show');
        byId('listbtn').click();
    };
}
