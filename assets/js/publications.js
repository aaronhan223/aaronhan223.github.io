(() => {
    const section = document.getElementById('publications');
    const filters = section.querySelector('.publication-filters');
    const views = Array.from(filters.querySelectorAll('[data-view]'));
    const papers = section.querySelectorAll('.publication-item');
    const years = section.querySelectorAll('#navbar-year a');

    function showView() {
        const requested = new URLSearchParams(location.search).get('pubs');
        const active = views.find(link => link.dataset.view === requested)
            || views.find(link => link.dataset.view === filters.dataset.defaultView);
        const view = active.dataset.view;
        let count = 0;

        views.forEach(link => link.removeAttribute('aria-current'));
        active.setAttribute('aria-current', 'true');
        // A topic always searches the entire collection, including unselected papers.
        papers.forEach(paper => {
            const matches = view === 'all' || (view === 'selected'
                ? paper.hasAttribute('data-selected')
                : paper.dataset.topics.split(' ').includes(view));
            paper.hidden = !matches;
            if (matches) count++;
        });
        years.forEach(link => {
            const group = document.getElementById(link.hash.slice(1));
            link.hidden = group.hidden = !group.querySelector('.publication-item:not([hidden])');
        });
        // Let Bootstrap initialize from the page's data-offset before refreshing.
        const scrollspy = window.jQuery?.(document.body).data('bs.scrollspy');
        if (scrollspy) scrollspy.refresh();
        const label = active.firstChild.textContent.trim();
        filters.querySelector('[role="status"]').textContent = label + ', ' + count + ' results';
        return active;
    }

    filters.hidden = false;
    showView();
    window.addEventListener('popstate', showView);
    section.addEventListener('click', event => {
        const link = event.target.closest('a[data-view]');
        if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

        event.preventDefault();
        if (location.href !== link.href) history.pushState(null, '', link.href);
        const active = showView();
        if (!filters.contains(link)) {
            active.focus({ preventScroll: true });
            section.scrollIntoView();
        }
    });
})();
