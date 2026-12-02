// The browser's Back button (and a phone's back gesture) closes the window that's open instead of leaving the site.
// The first window to open adds one step to the tab's history, and Back spends it. The step is never taken out
// again from here: stepping back in code can land on the page before this one when a reload is under way (restoring
// a backup does that), and one Back that does nothing is a small price next to a Back that loses your place.

const OPEN = '.modal.show, .pop.show, #appear.open, #stream:not(.hid)';

const anythingOpen = (): boolean => document.querySelector(OPEN) !== null;

export function setupBackButton(): void {
    let stepAdded = false;
    const addStep = (): void => {
        if (stepAdded) return;
        stepAdded = true;
        history.pushState({ windowOpen: true }, '');
    };
    new MutationObserver(() => {
        if (anythingOpen()) addStep();
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('popstate', () => {
        if (!stepAdded) return;
        stepAdded = false;
        if (!anythingOpen()) return;
        // Esc already knows how to close each window properly (cancel a download, leave one-at-a-time…)
        for (let tries = 0; tries < 6 && anythingOpen(); tries++)
            (document.activeElement ?? document.body).dispatchEvent(
                new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
            );
        for (const stuck of document.querySelectorAll('.modal.show, .pop.show')) stuck.classList.remove('show');
    });
}
