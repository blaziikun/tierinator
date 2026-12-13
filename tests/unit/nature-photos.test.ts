// tests/unit/nature-photos.test.ts
// iNaturalist's photos for the animals pack: which photos are used, who's credited, and how a
// Wikipedia page leads to them (through its Wikidata item).

import { describe, expect, it } from 'vitest';
import { readPictureCredit } from '../../src/core/snapshot';
import { licenceName, photographer, photosOfTaxon, readPhoto, taxaFromAnswer } from '../../src/features/packs/nature-photos';
import { wikidataItemsFromAnswer } from '../../src/features/templates/wiki-pictures';

const photo = (id: number, licence: string | null, host = 'inaturalist-open-data.s3.amazonaws.com') => ({
    id,
    license_code: licence,
    attribution: `(c) Jane Doe, some rights reserved (${licence?.toUpperCase()})`,
    url: `https://${host}/photos/${id}/square.jpg`,
    medium_url: `https://${host}/photos/${id}/medium.jpg`,
});

describe('a photo', () => {
    it('is used when it has a Creative Commons licence, credited to its photographer with its page', () => {
        expect(readPhoto(photo(7, 'cc-by-nc'))).toEqual({
            address: 'https://inaturalist-open-data.s3.amazonaws.com/photos/7/medium.jpg',
            credit: {
                src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/7/medium.jpg',
                page: 'https://www.inaturalist.org/photos/7',
                licence: 'CC BY-NC',
                by: 'Jane Doe',
            },
        });
    });

    it('is left out when all its rights are reserved, or it lives anywhere but iNaturalist', () => {
        expect(readPhoto(photo(7, null))).toBeNull();
        expect(readPhoto(photo(7, 'gfdl'))).toBeNull();
        expect(readPhoto(photo(7, 'cc-by', 'example.com'))).toBeNull();
        expect(readPhoto({ ...photo(7, 'cc-by'), id: '7' })).toBeNull();
    });

    it('without a medium address, takes it from the square one', () => {
        const { medium_url: _, ...square } = photo(9, 'cc0');
        expect(readPhoto(square)?.address).toBe('https://inaturalist-open-data.s3.amazonaws.com/photos/9/medium.jpg');
    });

    it('names its licence and photographer the way people write them', () => {
        expect(licenceName('cc-by-nc-sa')).toBe('CC BY-NC-SA');
        expect(licenceName('cc0')).toBe('CC0');
        expect(photographer('(c) Ana María, no rights reserved (CC0)')).toBe('Ana María');
        expect(photographer('Some text')).toBe('');
    });
});

describe('a species’ photos', () => {
    it('start with its chosen photo, then its others, each once, the reserved ones left out', () => {
        const taxon = {
            id: 41944,
            default_photo: photo(1, 'cc-by'),
            taxon_photos: [{ photo: photo(1, 'cc-by') }, { photo: photo(2, null) }, { photo: photo(3, 'cc-by-sa') }],
        };
        expect(photosOfTaxon(taxon).map((one) => one.credit.page)).toEqual([
            'https://www.inaturalist.org/photos/1',
            'https://www.inaturalist.org/photos/3',
        ]);
    });

    it('when the chosen photo is reserved, starts with the first free one', () => {
        expect(photosOfTaxon({ default_photo: photo(1, null), taxon_photos: [{ photo: photo(5, 'cc-by') }] })[0]?.credit.page).toBe(
            'https://www.inaturalist.org/photos/5',
        );
    });
});

describe('from a Wikipedia page to iNaturalist', () => {
    it('reads each page’s Wikidata item, following redirects back to the title asked for', () => {
        const answer = {
            query: {
                redirects: [{ from: 'Snow Leopard', to: 'Snow leopard' }],
                pages: {
                    1: { title: 'Snow leopard', pageprops: { wikibase_item: 'Q30197' } },
                    2: { title: 'Tiger', pageprops: { wikibase_item: 'bad' } },
                },
            },
        };
        expect(Object.fromEntries(wikidataItemsFromAnswer(answer, ['Snow Leopard', 'Tiger']))).toEqual({ 'Snow Leopard': 'Q30197' });
    });

    it('reads Wikidata’s answer as item → taxon, ignoring anything malformed', () => {
        const answer = {
            results: {
                bindings: [
                    { item: { value: 'http://www.wikidata.org/entity/Q19939' }, taxon: { value: '41967' } },
                    { item: { value: 'http://www.wikidata.org/entity/Q30197' }, taxon: { value: 'x' } },
                    { item: { value: 'nonsense' }, taxon: { value: '5' } },
                ],
            },
        };
        expect(Object.fromEntries(taxaFromAnswer(answer))).toEqual({ Q19939: 41967 });
    });
});

describe('a saved photo credit', () => {
    it('keeps an iNaturalist photo’s address and page, and nothing pointing anywhere else', () => {
        const credit = {
            src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/7/medium.jpg',
            page: 'https://www.inaturalist.org/photos/7',
            by: 'Jane',
            licence: 'CC BY',
        };
        expect(readPictureCredit(credit)).toEqual(credit);
        expect(readPictureCredit({ ...credit, page: 'https://evil.example/photos/7' })).toBeUndefined();
        expect(readPictureCredit({ ...credit, src: 'https://evil.example/photos/7/medium.jpg' })).toBeUndefined();
    });
});
