// Tabs of the site: each can have its own list open and save it at the same time. Two tabs on the SAME list: only
// the newest one saves it, so an old tab can't put back an old version when it closes.
import type { Page } from '@playwright/test';
import { expect, openSite, test } from './fixtures';

/** Changes one of the list's theme colours the way the Style panel's colour boxes do. */
async function setColour(page: Page, field: string, colour: string): Promise<void> {
    await page.evaluate(
        ([field, colour]) => {
            // as someone does it: with the Style panel open (a closed panel ignores its controls)
            if (!document.getElementById('appear')!.classList.contains('open')) document.getElementById('stylebtn')!.click();
            const input = document.querySelector<HTMLInputElement>(`[data-t="${field}"]`)!;
            input.value = colour!;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        },
        [field, colour],
    );
}

const savedTextColour = (page: Page) =>
    page.evaluate(() => {
        const id = window.__app.state.session.listId;
        return JSON.parse(localStorage.getItem('ptl_' + id) || '{}').theme?.text;
    });

test('an older tab stops saving when a newer one opens, and closing it changes nothing', async ({ page, context, errors }) => {
    await openSite(page);
    await setColour(page, 'text', '#222222');
    await expect.poll(() => savedTextColour(page)).toBe('#222222');

    const newer = await context.newPage();
    await openSite(newer);
    await expect(page.locator('#tabm')).toBeVisible();
    await expect(newer.locator('#tabm')).toBeHidden();

    await setColour(newer, 'text', '#f1ece2');
    await expect.poll(() => savedTextColour(newer)).toBe('#f1ece2');

    // the old tab closing (as when the browser quits) must not write its old copy back
    await page.close({ runBeforeUnload: true });
    const reopened = await context.newPage();
    await openSite(reopened);
    expect(await savedTextColour(reopened)).toBe('#f1ece2');
    expect(await reopened.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--text').trim())).toBe('#f1ece2');
    expect(errors).toEqual([]);
});

test('"Use this tab instead" reloads the old tab with the latest saves and hands over', async ({ page, context, errors }) => {
    await openSite(page);
    const newer = await context.newPage();
    await openSite(newer);
    await setColour(newer, 'text', '#abcdef');
    await expect.poll(() => savedTextColour(newer)).toBe('#abcdef');

    await page.click('#tabuse');
    await page.waitForFunction(
        () =>
            !!window.__app?.state.session.listId &&
            getComputedStyle(document.documentElement).getPropertyValue('--text').trim() === '#abcdef',
    );
    await expect(page.locator('#tabm')).toBeHidden();
    await expect(newer.locator('#tabm')).toBeVisible();
    expect(errors).toEqual([]);
});

/** Two lists made in this tab, the first open again. Returns both ids. (A new list takes the place of an untouched empty one.) */
async function twoLists(page: Page): Promise<[string, string]> {
    return page.evaluate(async () => {
        const { lists, state } = window.__app;
        await lists.createList('custom', 'Pokémon', 'tiers', { quiet: true });
        const first = state.session.listId as string;
        await lists.createList('custom', 'Animals', 'tiers', { quiet: true });
        const second = state.session.listId as string;
        await lists.openList(first);
        return [first, second];
    });
}

const openListId = (page: Page) => page.evaluate(() => window.__app.state.session.listId as string);
const listNames = (page: Page) =>
    page.evaluate(() => (JSON.parse(localStorage.getItem('pt_lists') || '[]') as { name: string }[]).map((list) => list.name).sort());

test('two tabs with two different lists both keep saving, and each sees what the other made and renamed', async ({
    page,
    context,
    errors,
}) => {
    await openSite(page);
    const [first, second] = await twoLists(page);

    // a new tab opens the list nobody has open, not the one in the first tab
    const other = await context.newPage();
    await openSite(other);
    expect(await openListId(other)).toBe(second);

    await setColour(page, 'text', '#111111');
    await setColour(other, 'text', '#eeeeee');
    await expect.poll(() => savedTextColour(page)).toBe('#111111');
    await expect.poll(() => savedTextColour(other)).toBe('#eeeeee');
    await expect(page.locator('#tabm')).toBeHidden();
    await expect(other.locator('#tabm')).toBeHidden();
    expect(await openListId(page)).toBe(first);

    // a rename in one tab and a new list in the other: both kept, whichever tab saves next
    await page.evaluate(() => {
        const { state } = window.__app.state;
        window.__app.state.currentListMeta()!.name = 'Pokémon favourites';
        window.__app.state.saveListIndex();
        state.tiers[0].label = 'TOP';
        window.__app.persist.saveNow();
    });
    await other.evaluate(() => window.__app.lists.createList('custom', 'Characters', 'tiers', { quiet: true }));
    await setColour(page, 'text', '#121212');
    await expect.poll(() => listNames(page)).toEqual(['Animals', 'Characters', 'Pokémon favourites']);
    // the first tab's list menu shows the list made in the other tab, and that the other tab has it open
    await page.keyboard.press('l');
    await expect(page.locator('#listrows .lrow', { hasText: 'Characters' })).toContainText('In another tab');
    expect(errors).toEqual([]);
});

test('L opens your lists, and a number opens that one', async ({ page, errors }) => {
    await openSite(page);
    const [first, second] = await twoLists(page);
    await page.keyboard.press('l');
    await expect(page.locator('#listpop')).toBeVisible();
    // newest first: the one open now, then the other
    await expect(page.locator('#listrows .lrow').first().locator('.lkey')).toHaveText('1');
    const target = (await page.locator('#listrows .lrow').nth(1).getAttribute('data-id'))!;
    await page.keyboard.press('2');
    await expect.poll(() => openListId(page)).toBe(target);
    expect([first, second]).toContain(target);
    expect(errors).toEqual([]);
});

test('a list deleted in one tab stops the tab that had it open, which can carry on with another', async ({ page, context, errors }) => {
    await openSite(page);
    const [first, second] = await twoLists(page);
    const other = await context.newPage();
    await openSite(other);
    expect(await openListId(other)).toBe(second);

    await page.evaluate((id) => window.__app.lists.forgetList(id), second);
    await expect(other.locator('#tabm')).toBeVisible();
    await expect(other.locator('#tabm')).toContainText('deleted in another tab');
    // it doesn't come back when that tab saves or closes
    await other.evaluate(() => window.__app.persist.saveNow());
    expect(await page.evaluate((id) => localStorage.getItem('ptl_' + id), second)).toBeNull();
    expect(await listNames(page)).not.toContain('Animals');

    await other.click('#tabother');
    await expect(other.locator('#listpop')).toBeVisible();
    await other.locator('#listrows .lrow').first().click();
    await expect(other.locator('#tabm')).toBeHidden();
    expect(await openListId(other)).toBe(first);
    expect(errors).toEqual([]);
});
