// src/core/state.ts
// ─────────────────────────────────────────────────────────────────────────────
//  The open list's state, the list index (which lists exist, which is open) and
//  the lookup tables every feature shares (tiles, picked pictures).
// ─────────────────────────────────────────────────────────────────────────────

import { randomId } from '../lib/dom';
import { pokedex } from '../pokemon/data';
import { createListState } from './defaults';
import { local } from './local';
import type { ItemId, ListKind, ListMeta, ListState, Tier } from './types';

/** Which lists exist and which one is open. `generation` changes on every list switch, so slow downloads can tell they're stale. */
export const session: { lists: ListMeta[]; listId: string | null; needsPack: boolean; generation: number } = {
    lists: [],
    listId: null,
    needsPack: false,
    generation: 0,
};

export const state: ListState = createListState();

// ── the list index (localStorage "pt_lists") ──
// Every open tab keeps a copy and writes it back, so a write folds in what other tabs changed first: a list made,
// renamed or deleted in another tab survives a save here. What this tab changed since it last read or wrote the
// index is its own to keep; everything else is taken from what's stored.

/** The index as this tab last read or wrote it, each entry as JSON. */
let indexAsSeen = new Map<string, string>();
const rememberIndex = (): void => {
    indexAsSeen = new Map(session.lists.map((list) => [list.id, JSON.stringify(list)]));
};
const changedHere = (list: ListMeta): boolean => indexAsSeen.get(list.id) !== JSON.stringify(list);

function readStoredIndex(): ListMeta[] {
    let saved: unknown = [];
    try {
        saved = JSON.parse(local.get('pt_lists') || '[]');
    } catch {}
    return (Array.isArray(saved) ? saved : []).filter(
        (l): l is ListMeta =>
            !!l && typeof l.id === 'string' && typeof l.name === 'string' && (l.kind === 'pokemon' || l.kind === 'custom'),
    );
}

export function loadListIndex(): void {
    session.lists = readStoredIndex();
    rememberIndex();
}

/** Folds the stored index into this tab's (in place, so a list's entry stays the same object). */
function mergeStoredIndex(): void {
    const stored = new Map(readStoredIndex().map((list) => [list.id, list]));
    // gone from storage and not changed here since: another tab deleted it
    session.lists = session.lists.filter((list) => stored.has(list.id) || !indexAsSeen.has(list.id) || changedHere(list));
    for (const list of session.lists) {
        const theirs = stored.get(list.id);
        if (!theirs || changedHere(list)) continue;
        for (const key of Object.keys(list) as (keyof ListMeta)[]) if (!(key in theirs)) delete list[key];
        Object.assign(list, theirs);
    }
    // new in storage and never seen here: another tab made it (one deleted here stays deleted)
    const here = new Set(session.lists.map((list) => list.id));
    for (const [id, list] of stored) if (!here.has(id) && !indexAsSeen.has(id)) session.lists.push(list);
}

/** After another tab wrote the index: its changes, with nothing written back. */
export function refreshListIndex(): void {
    mergeStoredIndex();
    rememberIndex();
}

export const saveListIndex = (): void => {
    mergeStoredIndex();
    try {
        local.set('pt_lists', JSON.stringify(session.lists));
    } catch {}
    rememberIndex();
};
export const currentListMeta = (): ListMeta | undefined => session.lists.find((l) => l.id === session.listId);
export function addListMeta(name: string, kind: ListKind): ListMeta {
    const l: ListMeta = {
        id: 'l' + randomId() + Date.now().toString(36).slice(-3),
        name,
        kind,
        updated: Date.now(),
    };
    session.lists.push(l);
    saveListIndex();
    return l;
}
// ── shared lookup tables for the open list ──
/** Picked pictures, as files. */
export const spriteBlobs = new Map<ItemId, Blob>();
/** Picked pictures, as addresses the page can show (blob: URLs, or web addresses). */
export const spriteUrls = new Map<ItemId, string>();
/** Each item's tile (.pi). Every item has exactly one: in the pool or in one tier. */
export const tileById = new Map<ItemId, HTMLElement>();
/** Each item's row in the Sprite Studio list. */
export const studioRowById = new Map<ItemId, HTMLElement>();
export const findTier = (tid: string): Tier | undefined => state.tiers.find((t) => t.id === tid);

// ════════════════════════════════════════════════════════════════
//  LISTS
// ════════════════════════════════════════════════════════════════
/** Clean-up each feature registers for when another list opens (views, caches, pop-ups). */
const resetHooks: (() => void)[] = [];
export function onListReset(hook: () => void): void {
    resetHooks.push(hook);
}

/** What features do once a list is open and drawn (banners, the start screen). */
const openHooks: (() => void)[] = [];
export function onListOpen(hook: () => void): void {
    openHooks.push(hook);
}
export const listOpened = (): void => {
    openHooks.forEach((hook) => {
        hook();
    });
};

/** Empties everything about the open list before another one opens. */
export function resetListState(): void {
    const view = state.view;
    const topBarHidden = state.topBarHidden;
    Object.assign(state, createListState(), { view, topBarHidden });
    tileById.clear();
    studioRowById.clear();
    spriteUrls.forEach((url) => {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    });
    spriteUrls.clear();
    spriteBlobs.clear();
    resetHooks.forEach((hook) => {
        hook();
    });
}
/** A Pokémon list whose pack is installed. */
export const isPokemonList = (): boolean => state.kind === 'pokemon' && !!pokedex.pack;
/** What to call things in messages: "Pokémon" on a Pokémon list, else "item" or "items". */
export const itemWord = (count: number): string => (isPokemonList() ? 'Pokémon' : count === 1 ? 'item' : 'items');
