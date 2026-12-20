// tests/e2e/first-visit.spec.ts
// ─────────────────────────────────────────────────────────────────────────────
//  The site as a visitor gets it, with nothing stored (every other test starts
//  with all the controls ticked into view, see fixtures.ts): the short bars and
//  what's behind More and ⋯, the hint, ranking from a search, the tier editor's
//  Cancel, the Share window, a shared list opened as
//  a view, a new list opening one thing at a time, and Back closing a window.
// ─────────────────────────────────────────────────────────────────────────────

import type { Page } from '@playwright/test';
import { expect, openSite, SPRITE_PNG, test } from './fixtures';

const onPhone = (): boolean => test.info().project.name === 'phone';
const press = (page: Page, selector: string): Promise<void> => (onPhone() ? page.tap(selector) : page.click(selector));

/** Opens the site with nothing stored. */
async function visit(page: Page): Promise<void> {
    await openSite(page);
    await page.evaluate(() => {
        sessionStorage.setItem('visitor', '1');
        localStorage.clear();
    });
    await page.reload();
    await page.waitForFunction(() => !!window.__app?.state.session.listId);
}

/** A visitor's own list with a few pictures in the pool. Returns their ids, in order. */
async function ownList(page: Page, names = ['Pretzel', 'Waffle', 'Brownie', 'Donut']): Promise<number[]> {
    await visit(page);
    await press(page, '#startempty');
    return page.evaluate(
        async ([png, names]) => {
            const app = window.__app;
            await app.ownItems.addImageFiles(
                names.map((name: string) => new File([new Uint8Array(png)], name + '.png', { type: 'image/png' })),
            );
            return app.state.state.ownItems.map((item: { id: number }) => item.id);
        },
        [[...SPRITE_PNG], names] as const,
    );
}

const tiers = (page: Page): Promise<number[][]> =>
    page.evaluate(() => window.__app.state.state.tiers.map((tier: { items: number[] }) => tier.items));

test('the bars are short, and everything else is one press away under More and ⋯', async ({ page, errors }) => {
    await ownList(page);
    expect(await page.locator('#toolbar').evaluate((bar) => bar.scrollWidth <= bar.clientWidth + 1)).toBe(true);
    // File is in the bar on a computer (saving and opening shouldn't be two levels down); a phone keeps it under More
    if (onPhone()) await expect(page.locator('#toolbar #filebtn')).toHaveCount(0);
    else await expect(page.locator('#toolbar #filebtn')).toBeVisible();
    await press(page, '#morebtn');
    await expect(page.locator(onPhone() ? '#morepop #filebtn' : '#morepop #addtbtn')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#morepop')).toBeHidden();

    await expect(page.locator('#psearch')).toBeVisible();
    await expect(page.locator('#psortbtn')).toBeHidden();
    await press(page, '#pmorebtn');
    await expect(page.locator('#psortbtn')).toBeVisible();
    // it stays as you left it
    await page.reload();
    await page.waitForFunction(() => !!window.__app?.state.session.listId);
    await expect(page.locator('#psortbtn')).toBeVisible();
    expect(errors).toEqual([]);
});

test('a hint above the pool says how to rank, and goes once something is ranked', async ({ page, errors }) => {
    await ownList(page);
    await expect(page.locator('#phint')).toBeVisible();
    await expect(page.locator('#phint')).toContainText(onPhone() ? 'Hold a picture' : 'Drag a picture');
    await expect(page.locator('#tipsm')).not.toHaveClass(/show/);
    await press(page, '#pgrid .pi:visible');
    if (onPhone()) {
        // a touch screen has no number keys: the selection bar says what to do and offers every tier
        await expect(page.locator('#selbar .fortouch')).toBeVisible();
        await page.tap('#seltiers button:first-child');
    } else await page.keyboard.press('1');
    expect((await tiers(page))[0]).toHaveLength(1);
    await expect(page.locator('#phint')).toBeHidden();
    expect(errors).toEqual([]);
});

test('search, click, number, number: each press ranks one and picks up the next match', async ({ page, errors }) => {
    test.skip(onPhone(), 'number keys');
    await ownList(page, ['Pretzel', 'Pretzel bun', 'Pretzel roll', 'Donut']);
    await page.fill('#psearch', 'pret');
    await page.click('#pgrid .pi:visible');
    await page.keyboard.press('1');
    await page.keyboard.press('2');
    expect(await page.inputValue('#psearch')).toBe('pret'); // the numbers went to the tiers, not the box
    const ranked = await tiers(page);
    expect([ranked[0]!.length, ranked[1]!.length]).toEqual([1, 1]);
    await expect(page.locator('#toast')).not.toContainText('Moved');

    await page.fill('#psearch', 'zzzz');
    await expect(page.locator('#pgrid')).toHaveAttribute('data-nomatch', /.+/);
    expect(errors).toEqual([]);
});

test('Add tier, then Cancel: the tier is gone again', async ({ page, errors }) => {
    await ownList(page);
    const count = (): Promise<number> => page.evaluate(() => window.__app.state.state.tiers.length);
    const before = await count();
    await press(page, '#morebtn');
    await press(page, '#addtbtn');
    await expect(page.locator('#ted')).toBeVisible();
    expect(await count()).toBe(before + 1);
    await press(page, '#edclose');
    await expect(page.locator('#ted')).toBeHidden();
    expect(await count()).toBe(before);

    await press(page, '#morebtn');
    await press(page, '#addtbtn');
    await page.fill('#edlbl', 'Maybe');
    await press(page, '#edsave');
    expect(await count()).toBe(before + 1);
    await expect(page.locator('#tsec .tlbl-main').last()).toHaveText('Maybe');
    expect(errors).toEqual([]);
});

test('the list’s name is on its button in the top bar and nowhere over the tiers; a list of your own starts with names on', async ({
    page,
    errors,
}) => {
    await ownList(page);
    await expect(page.locator('#listbtn')).toContainText('My tier list');
    await expect(page.locator('#tsec h1')).toHaveCount(0);
    await expect(page).toHaveTitle(/My tier list/);
    expect(await page.evaluate(() => [window.__app.state.state.labelMode, window.__app.state.state.exportOptions.labelMode])).toEqual([
        'name',
        'name',
    ]);
    expect(errors).toEqual([]);
});

test('Share shows the picture before you save it; a shared link opens as a list to look at, or to rank yourself', async ({
    page,
    errors,
}) => {
    const [pretzel, waffle] = await ownList(page);
    await page.evaluate(
        ([first, second]) => {
            const { state } = window.__app.state;
            state.tiers[0].items = [first];
            state.tiers[1].items = [second];
            window.__app.board.placeAllTiles();
            window.__app.persist.saveNow();
        },
        [pretzel!, waffle!],
    );
    await press(page, '#sharetop');
    await expect(page.locator('#exppanel')).toBeVisible();
    await expect(page.locator('#expprevimg')).toBeVisible({ timeout: 15_000 });
    expect(await page.locator('#expprevimg').getAttribute('src')).toMatch(/^blob:/);
    await expect(page.locator('#exppxnote')).toContainText('×');
    await expect(page.locator('#explink')).toBeVisible();
    await page.keyboard.press('Escape');

    const { link } = await page.evaluate(() => window.__app.share.makeShareLink());
    await page.goto('about:blank');
    await page.goto(link!.replace(/^https?:\/\/[^/]+/, ''));
    await page.waitForFunction(() => !!window.__app?.state.currentListMeta()?.preview);
    await expect(page.locator('#sharebar')).toBeVisible();
    await expect(page.locator('#toolbar')).toBeHidden();
    await expect(page.locator('#tsec .pi')).toHaveCount(2);
    await press(page, '#sharerank');
    await expect(page.locator('#sharebar')).toBeHidden();
    await expect(page.locator('#toolbar')).toBeVisible();
    expect((await tiers(page)).flat()).toEqual([]);
    await expect(page.locator('#pgrid .pi')).toHaveCount(4);
    expect(errors).toEqual([]);
});

test('a template opens on its first thing, large; Show everything goes to the whole board', async ({ page, errors }) => {
    await visit(page);
    await press(page, '#startgal');
    await page.locator('#tplm .tplcard', { hasText: 'Dog breeds' }).first().click();
    await expect(page.locator('#stream')).toBeVisible({ timeout: 20_000 });
    expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(false);
    await expect(page.locator('#sleave')).toContainText('Show everything');
    // rank the one shown, then leave: that was a yes, so the next new list opens the same way
    await page.locator('#sboard .srow').first().click();
    await press(page, '#sleave');
    await expect(page.locator('#stream')).toBeHidden();
    expect((await tiers(page)).flat()).toHaveLength(1);
    expect(await page.evaluate(() => localStorage.getItem('pt_startfull'))).not.toBe('1');
    expect(errors).toEqual([]);
});

test('the browser’s Back closes the window that’s open and stays on the site', async ({ page, errors }) => {
    await ownList(page);
    await press(page, '#addbtn');
    await expect(page.locator('#addm')).toHaveClass(/show/);
    // (opens on typing names the first time)
    await expect(page.locator('#addtabs [data-t="txt"]')).toHaveClass(/on/);
    await page.goBack();
    await expect(page.locator('#addm')).not.toHaveClass(/show/);
    expect(await page.evaluate(() => !!window.__app.state.session.listId)).toBe(true);
    expect(errors).toEqual([]);
});

test('the item window says which tier it’s in and moves it with one press', async ({ page, errors }) => {
    const [pretzel] = await ownList(page);
    await page.click(`#pgrid .pi[data-id="${pretzel}"]`, { button: 'right' });
    await expect(page.locator('#iedtiers button.on')).toHaveText('Pool');
    await press(page, '#iedtiers button:nth-child(2)');
    expect((await tiers(page))[1]).toEqual([pretzel]);
    await expect(page.locator('#iedtiers button.on')).toHaveText(await page.evaluate(() => window.__app.state.state.tiers[1].label));
    expect(errors).toEqual([]);
});
