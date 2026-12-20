// src/features/layout/top-bar.ts
// ─────────────────────────────────────────────────────────────────────────────
//  The top bar's layout: which groups are in the bar and in what order, how big,
//  and whether it wraps or scrolls. Groups that aren't ticked for the bar live
//  under More ▾, so nothing is ever out of reach. Set in Style → Top bar; saved
//  per browser ("pt_bar"). On a phone the bar keeps only what fits.
// ─────────────────────────────────────────────────────────────────────────────

import { isRecord } from 'tier-engine/core';
import { html, setHtml } from 'tier-engine/safe';
import { app } from '../../core/app';
import { local } from '../../core/local';
import { currentListMeta, state } from '../../core/state';
import { byId } from '../../lib/dom';
import { closePopovers, placePopover, toast } from '../../lib/ui';
import { logoParts } from '../appearance/theme';
import { measureRowWidth } from '../tier-board/board';

/** Each group of buttons in the bar (its data-bar name) and what the settings call it. */
export const TOP_BAR_ITEMS: readonly [key: string, label: string][] = [
    ['logo', 'Site name (logo)'],
    ['list', 'Lists'],
    ['tabs', 'Tiers, Grid and Studio tabs'],
    ['share', 'Share'],
    ['undo', 'Undo / redo'],
    ['style', 'Style'],
    ['file', 'File: save, open, back up'],
    ['size', 'Picture size'],
    ['labels', 'Names under pictures'],
    ['hover', 'Hover card'],
    ['tier', 'Add tier'],
    ['stream', 'One at a time'],
    ['keys', '⌨ Shortcuts'],
    ['pool', 'Pool: beside, below or hidden'],
    ['hidebar', 'Hide bar'],
    ['more', 'More'],
];
const KNOWN = TOP_BAR_ITEMS.map(([key]) => key);

/** Groups that were split up: a layout saved before keeps them where they were, shown or hidden as they were. */
const SPLIT_GROUPS: Readonly<Record<string, readonly string[]>> = { view: ['pool', 'hidebar'] };
const withSplitGroups = (keys: unknown[]): unknown[] => keys.flatMap((key) => SPLIT_GROUPS[String(key)] ?? [key]);

interface TopBarLayout {
    order: string[];
    hide: string[];
    size: 's' | 'm' | 'l';
    wrap: 'scroll' | 'wrap';
}
/** In the bar from the start: the name, your lists, the views, Share, undo, Style, File. The rest is one click away under More. */
const IN_BAR = ['logo', 'list', 'tabs', 'share', 'undo', 'style', 'file', 'more'];
/** Always in the bar: More is where the rest is found. */
const NEVER_HIDDEN = ['more'];
/** What a phone's bar gives up to More so that it fits without scrolling sideways. */
const PHONE_GIVES_UP = ['logo', 'undo', 'style', 'file'];
/**
 * Saved layouts carry this. Before it, File started under More, which put saving and opening a level too deep: a
 * layout saved then gets File back in the bar once (untick it in Style → Top bar to keep it under More).
 */
const LAYOUT_VERSION = 2;
const phone = matchMedia('(max-width: 720px)');
const defaultLayout = (): TopBarLayout => ({
    order: [...KNOWN],
    hide: KNOWN.filter((key) => !IN_BAR.includes(key)),
    size: 'm',
    wrap: 'scroll',
});

/** The saved layout, checked: unknown groups dropped, new groups added at the end, Style never hidden. */
/**
 * True once you've arranged the bar yourself (here or in a restored backup). Until then a phone gets the short bar;
 * after, it gets what you ticked, and "Too wide?" in Style decides whether that scrolls or wraps.
 */
let ownLayout = false;

function loadLayout(): TopBarLayout {
    let saved: unknown = null;
    try {
        saved = JSON.parse(local.get('pt_bar') || 'null');
    } catch {}
    const layout = defaultLayout();
    ownLayout = isRecord(saved);
    if (!isRecord(saved)) return layout;
    const order = Array.isArray(saved.order) ? withSplitGroups(saved.order).filter((k): k is string => KNOWN.includes(k as string)) : [];
    layout.order = [...new Set([...order, ...KNOWN])];
    // More goes last unless it was placed on purpose
    if (!order.includes('more')) layout.order = [...layout.order.filter((key) => key !== 'more'), 'more'];
    if (Array.isArray(saved.hide))
        layout.hide = withSplitGroups(saved.hide).filter(
            (k): k is string => KNOWN.includes(k as string) && !NEVER_HIDDEN.includes(k as string),
        );
    if (saved.v !== LAYOUT_VERSION) layout.hide = layout.hide.filter((key) => key !== 'file');
    if (saved.size === 's' || saved.size === 'm' || saved.size === 'l') layout.size = saved.size;
    if (saved.wrap === 'scroll' || saved.wrap === 'wrap') layout.wrap = saved.wrap;
    return layout;
}

export let topBar: TopBarLayout = loadLayout();

const saveTopBar = (): void => {
    try {
        local.set('pt_bar', JSON.stringify({ ...topBar, v: LAYOUT_VERSION }));
        ownLayout = true;
    } catch {}
};

export function applyTopBar(): void {
    const bar = byId('toolbar');
    const more = byId('morepop');
    topBar.order.forEach((key, i) => {
        const group = document.querySelector<HTMLElement>(`[data-bar="${key}"]`);
        if (!group) return;
        group.style.setProperty('--o', String(i));
        const unticked = topBar.hide.includes(key);
        // the site's name is either in the bar or nowhere; everything else unticked moves under More
        const shortBar = phone.matches && !ownLayout;
        group.classList.toggle('barhid', key === 'logo' && (unticked || shortBar));
        const underMore = key !== 'logo' && (unticked || (shortBar && PHONE_GIVES_UP.includes(key)));
        const home = underMore ? more : bar;
        if (group.parentElement !== home || group !== home.lastElementChild) home.append(group);
    });
    // nothing under More: no need for the button
    byId('morebtn').parentElement?.classList.toggle('barhid', !more.children.length);
    const body = document.body.classList;
    body.remove('bar-s', 'bar-m', 'bar-l');
    body.add('bar-' + topBar.size);
    body.toggle('bar-wrap', topBar.wrap === 'wrap');
    renderListButton();
    setTimeout(measureRowWidth, 60);
}

/**
 * The list menu's button carries the list's name, and so does the browser tab; with the site's name unticked the
 * button shows it in the logo style instead. Nothing else on the page says it: hide the bar and only the tiers are left.
 */
export function renderListButton(): void {
    const meta = currentListMeta();
    const button = byId('listbtn');
    const asLogo = topBar.hide.includes('logo') && !(phone.matches && !ownLayout);
    button.classList.toggle('aslogo', asLogo);
    const name = meta ? meta.name : 'Tier list';
    // the browser tab says which list this is; the site's name only when no list is open
    document.title = meta?.name || app.name;
    const badge = meta?.kind === 'pokemon' && html` <span class="kbadge">Pokémon</span>`;
    setHtml(
        button,
        asLogo
            ? html`<span class="logo ${state.theme.logo}">${logoParts(name)}</span>${badge}<span class="caret">▾</span>`
            : html`<span class="lname">${name}</span>${badge} ▾`,
    );
}

export function renderTopBarList(): void {
    byId<HTMLSelectElement>('barsize').value = topBar.size;
    byId<HTMLSelectElement>('barwrap').value = topBar.wrap;
    const last = topBar.order.length - 1;
    setHtml(
        byId('barlist'),
        html`${topBar.order.map((key, i) => {
            const label = TOP_BAR_ITEMS.find(([k]) => k === key)?.[1] ?? key;
            const hidden = topBar.hide.includes(key);
            return html`<div class="barrow${hidden ? ' off' : ''}" data-k="${key}"><input type="checkbox" aria-label="${label} in the bar"${hidden ? '' : html` checked`}${NEVER_HIDDEN.includes(key) && html` disabled title="Always in the bar: it holds everything that isn't."`}><span class="bn">${label}</span><button data-mv="-1" aria-label="Move ${label} up"${i ? '' : html` disabled`}>↑</button><button data-mv="1" aria-label="Move ${label} down"${i < last ? '' : html` disabled`}>↓</button></div>`;
        })}`,
    );
}

function layoutChanged(): void {
    saveTopBar();
    applyTopBar();
    renderTopBarList();
}

// ── wiring (runs once at start-up, from start.ts) ──
export function setupTopBar(): void {
    const moreButton = byId('morebtn');
    moreButton.onclick = () => {
        const wasOpen = byId('morepop').classList.contains('open');
        closePopovers();
        if (!wasOpen) placePopover(byId('morepop'), moreButton);
        moreButton.setAttribute('aria-expanded', String(!wasOpen));
    };
    phone.addEventListener('change', applyTopBar);
    byId('barlist').addEventListener('change', (e) => {
        const row = (e.target as HTMLElement).closest<HTMLElement>('.barrow');
        if (!row) return;
        const key = row.dataset.k!;
        topBar.hide = topBar.hide.filter((k) => k !== key);
        if (!(e.target as HTMLInputElement).checked) topBar.hide.push(key);
        layoutChanged();
    });
    byId('barlist').addEventListener('click', (e) => {
        const move = (e.target as HTMLElement).closest<HTMLElement>('[data-mv]');
        if (!move) return;
        const key = move.closest<HTMLElement>('.barrow')!.dataset.k!;
        const from = topBar.order.indexOf(key);
        const to = from + Number(move.dataset.mv);
        if (to < 0 || to >= topBar.order.length) return;
        topBar.order.splice(from, 1);
        topBar.order.splice(to, 0, key);
        layoutChanged();
    });
    byId<HTMLSelectElement>('barsize').onchange = (e) => {
        topBar.size = (e.target as HTMLSelectElement).value as TopBarLayout['size'];
        saveTopBar();
        applyTopBar();
    };
    byId<HTMLSelectElement>('barwrap').onchange = (e) => {
        topBar.wrap = (e.target as HTMLSelectElement).value as TopBarLayout['wrap'];
        saveTopBar();
        applyTopBar();
    };
    byId('barreset').onclick = () => {
        topBar = defaultLayout();
        layoutChanged();
        toast('Top bar reset');
    };
}
