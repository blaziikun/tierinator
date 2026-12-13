// src/features/packs/nature-photos.ts
// ─────────────────────────────────────────────────────────────────────────────
//  Photos of living things from iNaturalist, for packs that ask for them (the
//  animals pack): each species' photo its community chose, then more of its
//  freely licensed ones, each with who took it. Nothing is hosted here.
//
//    Wikipedia page ─▶ its Wikidata item (asked with the lead picture, wiki-pictures.ts)
//    Wikidata item  ─▶ its iNaturalist taxon (property P3151, one query a few hundred at a time)
//    taxon          ─▶ its photos (iNaturalist's API, 30 taxa a request, about one request a second)
//
//  Photos marked "all rights reserved" are left out. Anything not found keeps its Wikipedia picture.
// ─────────────────────────────────────────────────────────────────────────────
import { asArray, asText, dig, isRecord } from 'tier-engine/core';
import type { PictureCredit } from '../../core/types';
import { getJSON, sleep } from '../../lib/net';

const WIKIDATA_QUERY = 'https://query.wikidata.org/sparql';
const INATURALIST_API = 'https://api.inaturalist.org/v1/taxa/';
const ITEMS_PER_QUERY = 200;
const TAXA_PER_REQUEST = 30;
/** iNaturalist asks for no more than about one request a second. */
const GAP_MS = 1100;
const TIMEOUT_MS = 20_000;
/** The chosen photo and this many more, per animal. */
const PHOTOS_PER_TAXON = 8;

/** A photo ready to use: its address (500 px across) and its credit. */
export interface NaturePhoto {
    address: string;
    credit: PictureCredit;
}

/** iNaturalist's photo hosts: its open-data bucket (licensed photos) and its own server. */
const isPhotoHost = (address: string): boolean =>
    /^https:\/\/(inaturalist-open-data\.s3\.amazonaws\.com|static\.inaturalist\.org)\/photos\/\d+\//.test(address);

/** "cc-by-nc" → "CC BY-NC", "cc0" → "CC0". */
export const licenceName = (code: string): string => (code === 'cc0' ? 'CC0' : code.toUpperCase().replace(/^CC-/, 'CC '));

/** "(c) Jane Doe, some rights reserved (CC BY-NC)" → "Jane Doe". */
export function photographer(attribution: string): string {
    const name = /^\(c\)\s*(.+?),\s*(some|no|all) rights reserved/i.exec(attribution)?.[1] ?? '';
    return name.trim().slice(0, 120);
}

/** One photo from iNaturalist's answer, or null if it isn't freely licensed or isn't where photos live. */
export function readPhoto(raw: unknown): NaturePhoto | null {
    if (!isRecord(raw)) return null;
    const code = asText(raw.license_code).toLowerCase();
    const id = raw.id;
    if (!/^cc(0|-by(-nc)?(-sa|-nd)?)$/.test(code) || !Number.isInteger(id)) return null;
    const medium = asText(raw.medium_url) || asText(raw.url).replace(/\/square\./, '/medium.');
    if (!isPhotoHost(medium)) return null;
    const by = photographer(asText(raw.attribution));
    return {
        address: medium,
        credit: { src: medium, page: `https://www.inaturalist.org/photos/${id}`, licence: licenceName(code), ...(by ? { by } : {}) },
    };
}

/** A taxon's photos, its chosen one first, without repeats. */
export function photosOfTaxon(taxon: unknown): NaturePhoto[] {
    const photos: NaturePhoto[] = [];
    const add = (raw: unknown) => {
        const photo = readPhoto(raw);
        if (photo && !photos.some((other) => other.address === photo.address)) photos.push(photo);
    };
    add(dig(taxon, 'default_photo'));
    for (const taxonPhoto of asArray(dig(taxon, 'taxon_photos'))) add(dig(taxonPhoto, 'photo'));
    return photos.slice(0, PHOTOS_PER_TAXON);
}

/** Wikidata's answer → each item's iNaturalist taxon id. */
export function taxaFromAnswer(answer: unknown): Map<string, number> {
    const taxa = new Map<string, number>();
    for (const row of asArray(dig(answer, 'results', 'bindings'))) {
        const item = /\/(Q\d{1,12})$/.exec(asText(dig(row, 'item', 'value')))?.[1];
        const taxon = Number(asText(dig(row, 'taxon', 'value')));
        if (item && Number.isInteger(taxon) && taxon > 0 && !taxa.has(item)) taxa.set(item, taxon);
    }
    return taxa;
}

const taxonQuery = (items: readonly string[]): string =>
    `${WIKIDATA_QUERY}?format=json&query=${encodeURIComponent(
        `SELECT ?item ?taxon WHERE { VALUES ?item { ${items.map((item) => 'wd:' + item).join(' ')} } ?item wdt:P3151 ?taxon }`,
    )}`;

/**
 * Wikidata items ("Q19939") → their photos on iNaturalist. `onStep` hears how far it's got
 * (0 to 1); `shouldStop` ends it early with what was found so far.
 */
export async function findNaturePhotos(
    items: readonly string[],
    onStep: (fraction: number) => void,
    shouldStop: () => boolean = () => false,
): Promise<Map<string, NaturePhoto[]>> {
    const unique = [...new Set(items)];
    const taxonOf = new Map<string, number>();
    for (let start = 0; start < unique.length && !shouldStop(); start += ITEMS_PER_QUERY) {
        try {
            const answer = await getJSON(
                taxonQuery(unique.slice(start, start + ITEMS_PER_QUERY)),
                { headers: { accept: 'application/sparql-results+json' } },
                TIMEOUT_MS,
            );
            for (const [item, taxon] of taxaFromAnswer(answer)) taxonOf.set(item, taxon);
        } catch {}
        onStep((Math.min(unique.length, start + ITEMS_PER_QUERY) / unique.length) * 0.15);
    }
    const taxa = [...new Set(taxonOf.values())];
    const photosOfTaxonId = new Map<number, NaturePhoto[]>();
    for (let start = 0; start < taxa.length && !shouldStop(); start += TAXA_PER_REQUEST) {
        if (start) await sleep(GAP_MS);
        try {
            const answer = await getJSON(INATURALIST_API + taxa.slice(start, start + TAXA_PER_REQUEST).join(','), {}, TIMEOUT_MS);
            for (const taxon of asArray(dig(answer, 'results'))) {
                const photos = photosOfTaxon(taxon);
                if (photos.length && Number.isInteger(dig(taxon, 'id'))) photosOfTaxonId.set(dig(taxon, 'id') as number, photos);
            }
        } catch {}
        onStep(0.15 + (Math.min(taxa.length, start + TAXA_PER_REQUEST) / taxa.length) * 0.85);
    }
    const photos = new Map<string, NaturePhoto[]>();
    for (const [item, taxon] of taxonOf) {
        const found = photosOfTaxonId.get(taxon);
        if (found) photos.set(item, found);
    }
    return photos;
}
