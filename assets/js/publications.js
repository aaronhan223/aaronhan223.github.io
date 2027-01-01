(() => {
    const section = document.getElementById('publications');
    const filters = section.querySelector('.publication-filters');
    const views = Array.from(filters.querySelectorAll('[data-view]'));
    const papers = section.querySelectorAll('.publication-item');
    const years = section.querySelectorAll('#navbar-year a');
    const highlights = section.querySelector('.publication-highlights');
    const ranked = Array.from(section.querySelectorAll('[data-highlight-order]'))
        .sort((a, b) => a.dataset.highlightOrder - b.dataset.highlightOrder);

    // Move the same cards back to their chronological slots for All and topic views.
    function positionHighlights(selected) {
        if (selected && !highlights.children.length) {
            highlights.append(...ranked);
        } else if (!selected && highlights.children.length) {
            ranked.forEach(paper => {
                const slot = section.querySelector(`[data-highlight-slot="${paper.dataset.highlightOrder}"]`);
                slot.after(paper);
            });
        }
    }

    function showView() {
        const requested = new URLSearchParams(location.search).get('pubs');
        const active = views.find(link => link.dataset.view === requested)
            || views.find(link => link.dataset.view === filters.dataset.defaultView);
        const view = active.dataset.view;
        let count = 0;

        views.forEach(link => link.removeAttribute('aria-current'));
        active.setAttribute('aria-current', 'true');
        positionHighlights(view === 'selected');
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
        updateMotion();
        // Let Bootstrap initialize from the page's data-offset before refreshing.
        const scrollspy = window.jQuery?.(document.body).data('bs.scrollspy');
        if (scrollspy) scrollspy.refresh();
        const label = active.firstChild.textContent.trim();
        filters.querySelector('[role="status"]').textContent = label + ', ' + count + ' results';
        return active;
    }

    // A static SVG fragment also works without JavaScript and with reduced motion.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const switches = section.querySelectorAll('.publication-motion');
    const preview = section.querySelector('.publication-preview');
    const largeFigure = preview.querySelector('img');
    let motion = true;
    let currentFigure;

    function updateMotion() {
        const playing = motion && !reducedMotion.matches;
        section.classList.toggle('motion-off', !playing);
        const hasAnimations = section.querySelector('.publication-item:not([hidden]) img[data-animated]');
        switches.forEach(control => {
            const relevant = preview.contains(control) ? currentFigure?.hasAttribute('data-animated') : hasAnimations;
            control.hidden = reducedMotion.matches || !relevant;
            control.setAttribute('aria-checked', String(playing));
        });
        section.querySelectorAll('img[data-animated]').forEach(img => {
            const src = img.src.split('#')[0] + (playing ? '' : '#still');
            if (img.src !== src) img.src = src;
        });
        if (currentFigure) largeFigure.src = currentFigure.src;
    }

    switches.forEach(control => control.addEventListener('click', () => {
        motion = !motion;
        updateMotion();
    }));
    reducedMotion.addEventListener('change', updateMotion);

    if (preview.showModal) {
        section.querySelectorAll('.figure-link').forEach(link => {
            link.addEventListener('click', event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                currentFigure = link.querySelector('img');
                preview.querySelector('h2').textContent = link.closest('article').querySelector('.publication-title').textContent;
                preview.querySelector('p').textContent = currentFigure.alt;
                updateMotion();
                preview.showModal();
            });
        });
        preview.querySelector('.close').addEventListener('click', () => preview.close());
        preview.addEventListener('click', event => {
            if (event.target !== preview) return;
            const rect = preview.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) preview.close();
        });
        preview.addEventListener('close', () => {
            // A queued close event can arrive after the next figure has opened.
            if (preview.open) return;
            currentFigure = null;
            largeFigure.removeAttribute('src');
        });
    }

    filters.hidden = false;
    showView();
    window.addEventListener('popstate', showView);

    function selectView(event) {
        const link = event.target.closest('a[data-view]');
        if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

        event.preventDefault();
        if (location.href !== link.href) history.pushState(null, '', link.href);
        const active = showView();
        if (!filters.contains(link)) {
            active.focus({ preventScroll: true });
            section.scrollIntoView();
        }
    }

    section.addEventListener('click', selectView);
    document.querySelector('.research-overview')?.addEventListener('click', selectView);
})();
