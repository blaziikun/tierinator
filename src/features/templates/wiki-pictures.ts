// src/features/templates/wiki-pictures.ts
// ─────────────────────────────────────────────────────────────────────────────
//  The freely licensed lead picture of English Wikipedia pages, and its file name
//  (for its credit), for a template's items. Nothing is hosted here: the pictures stay
//  on Wikimedia's servers until someone opens a template. 50 pages a request, one at a time.
// ─────────────────────────────────────────────────────────────────────────────
import { asArray, asText, dig, isRecord } from 'tier-engine/core';
import { getJSON, sleep } from '../../lib/net';

export const WIKIPEDIA_API = 'https://en.wikipedia.org/w/api.php';
/** MediaWiki's limit on titles per query for anyone without a bot account. */
const TITLES_PER_REQUEST = 50;
const GAP_MS = 300;
const TIMEOUT_MS = 15_000;

/** Wikipedia answers with thumbnails only from its own picture server. */
const isWikimediaPicture = (address: string): boolean => /^https:\/\/upload\.wikimedia\.org\//.test(address);

/** A page's lead picture: its address, and its file's name as Wikipedia gives it ("Pluto_in_true_colour.jpg"). */
export interface LeadPicture {
    address: string;
    file?: string;
}

/**
 * One batch's question: lead pictures 256 px wide and their file names, only freely licensed ones (pilicense=free),
 * and, when asked for, each page's Wikidata item (a pack of animals finds each on iNaturalist by it).
 */
const pictureQuery = (titles: readonly string[], withItems: boolean): string =>
    WIKIPEDIA_API +
    '?' +
    new URLSearchParams({
        action: 'query',
        format: 'json',
        origin: '*',
        redirects: '1',
        prop: withItems ? 'pageimages|pageprops' : 'pageimages',
        ...(withItems ? { ppprop: 'wikibase_item' } : {}),
        piprop: 'thumbnail|name',
        pithumbsize: '256',
        pilicense: 'free',
        titles: titles.join('|'),
    });

/**
 * Each asked title → its page's picture. Wikipedia answers under the page's real title,
 * so the spelling fixes ("normalized") and redirects it reports are followed back.
 */
export function picturesFromAnswer(answer: unknown, titles: readonly string[]): Map<string, LeadPicture> {
    return perAskedTitle(answer, titles, (page) => {
        const address = asText(dig(page, 'thumbnail', 'source'));
        const file = asText(page.pageimage);
        return isWikimediaPicture(address) ? { address, ...(file ? { file } : {}) } : undefined;
    });
}

/** Each asked title → its page's Wikidata item ("Q19939"), where Wikipedia gives one. */
export function wikidataItemsFromAnswer(answer: unknown, titles: readonly string[]): Map<string, string> {
    return perAskedTitle(answer, titles, (page) => {
        const item = asText(dig(page, 'pageprops', 'wikibase_item'));
        return /^Q\d{1,12}$/.test(item) ? item : undefined;
    });
}

/** Reads something from each page of an answer, then hands it back under the title that was asked for. */
function perAskedTitle<T>(
    answer: unknown,
    titles: readonly string[],
    read: (page: Record<string, unknown>) => T | undefined,
): Map<string, T> {
    const renamed = new Map<string, string>();
    for (const list of ['normalized', 'redirects'])
        for (const step of asArray(dig(answer, 'query', list)).filter(isRecord))
            if (typeof step.from === 'string' && typeof step.to === 'string') renamed.set(step.from, step.to);
    const rawPages = dig(answer, 'query', 'pages');
    const pages = (Array.isArray(rawPages) ? rawPages : isRecord(rawPages) ? Object.values(rawPages) : []).filter(isRecord);
    const ofPage = new Map<string, T>();
    for (const page of pages) {
        const value = read(page);
        if (typeof page.title === 'string' && value !== undefined) ofPage.set(page.title, value);
    }
    const found = new Map<string, T>();
    for (const title of titles) {
        let current = title;
        // a redirect can point at another redirect; a loop stops after a few steps
        for (let step = 0; step < 4 && renamed.has(current); step++) current = renamed.get(current)!;
        const value = ofPage.get(current);
        if (value !== undefined) found.set(title, value);
    }
    return found;
}

/** One batch, asked again once after a pause if Wikipedia is busy or the connection drops. */
async function askBatch(titles: readonly string[], withItems: boolean): Promise<unknown> {
    try {
        return await getJSON(pictureQuery(titles, withItems), {}, TIMEOUT_MS);
    } catch {
        await sleep(2000);
        return getJSON(pictureQuery(titles, withItems), {}, TIMEOUT_MS);
    }
}

/**
 * The free lead picture of each page title that has one, and with `withItems` each page's Wikidata item. `onBatch`
 * hears how many titles have been looked up so far; `reachedWikipedia` is false if no batch got an answer.
 */
export async function findFreePictures(
    titles: readonly string[],
    onBatch: (lookedUp: number) => void,
    shouldStop: () => boolean = () => false,
    { withItems = false } = {},
): Promise<{ pictures: Map<string, LeadPicture>; items: Map<string, string>; reachedWikipedia: boolean }> {
    const unique = [...new Set(titles)];
    const pictures = new Map<string, LeadPicture>();
    const items = new Map<string, string>();
    let answered = 0;
    for (let start = 0; start < unique.length && !shouldStop(); start += TITLES_PER_REQUEST) {
        if (start) await sleep(GAP_MS);
        const batch = unique.slice(start, start + TITLES_PER_REQUEST);
        try {
            const answer = await askBatch(batch, withItems);
            for (const [title, picture] of picturesFromAnswer(answer, batch)) pictures.set(title, picture);
            for (const [title, item] of wikidataItemsFromAnswer(answer, batch)) items.set(title, item);
            answered++;
        } catch {}
        onBatch(Math.min(unique.length, start + TITLES_PER_REQUEST));
    }
    return { pictures, items, reachedWikipedia: answered > 0 || !unique.length };
}
