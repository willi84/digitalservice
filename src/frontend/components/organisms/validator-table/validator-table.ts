const ROOT_SELECTOR = '[data-validator-filter]';
const TABLE_SELECTOR = '[data-validator-table]';

const filterRows = (filter: string) => {
    const table = document.querySelector<HTMLTableElement>(TABLE_SELECTOR);
    table
        ?.querySelectorAll<HTMLTableRowElement>('[data-status]')
        .forEach((row) => {
            row.hidden = filter !== 'all' && row.dataset.status !== filter;
        });
};

const selectButton = (root: Element, selected: HTMLButtonElement) => {
    root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(
        (button) => {
            const active = button === selected;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', `${active}`);
        }
    );
};

const activateFilter = (root: Element) => {
    root.addEventListener('click', (event) => {
        const button = (event.target as Element).closest<HTMLButtonElement>(
            '[data-filter]'
        );
        if (!button?.dataset.filter) return;
        selectButton(root, button);
        filterRows(button.dataset.filter);
    });
};

/** 🎯 Activates the status filters for validator tables. */
export const activateValidatorTables = () => {
    document.querySelectorAll(ROOT_SELECTOR).forEach(activateFilter);
};
