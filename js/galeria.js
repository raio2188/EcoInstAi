(() => {
    const gallery = document.querySelector('.galeria-div');
    const modal = document.querySelector('#galeria-modal');
    if (!gallery || !modal) return;

    const image = modal.querySelector('.galeria-modal-image');
    const title = modal.querySelector('#galeria-modal-title');
    const description = modal.querySelector('#galeria-modal-description');
    const details = modal.querySelector('.galeria-modal-details');
    const closeButton = modal.querySelector('.galeria-modal-close');
    const category = modal.querySelector('.galeria-modal-label');
    const position = modal.querySelector('.galeria-modal-position');
    const previousButton = modal.querySelector('.galeria-modal-prev');
    const nextButton = modal.querySelector('.galeria-modal-next');
    const filters = document.querySelector('.galeria-filters');
    const status = document.querySelector('.galeria-status');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const items = [...gallery.querySelectorAll('[data-gallery-item]')];
    let visibleItems = items;
    let currentIndex = 0;
    let opener;
    let scrollPosition;
    let closing = false;
    let closeTimer;

    const getTitle = item => item.dataset.title || item.querySelector('.galeria-card-title').textContent.trim();

    items.forEach(item => {
        item.querySelector('.galeria-card-category').textContent = item.dataset.category;
        item.setAttribute('aria-haspopup', 'dialog');
        item.setAttribute('aria-controls', modal.id);
        item.setAttribute('aria-label', `Ampliar: ${getTitle(item)}. ${item.dataset.category}`);
    });

    filters.addEventListener('click', event => {
        const button = event.target.closest('[data-filter]');
        if (!button) return;
        const selected = button.dataset.filter;
        filters.querySelectorAll('[data-filter]').forEach(filter => {
            filter.setAttribute('aria-pressed', String(filter === button));
        });
        items.forEach(item => {
            item.hidden = selected !== 'Todos' && item.dataset.category !== selected;
        });
        visibleItems = items.filter(item => !item.hidden);
        const count = visibleItems.length;
        status.textContent = count ? `${count} ${count === 1 ? 'imagem' : 'imagens'} · ${selected}` : 'Nenhuma imagem nesta categoria.';
    });

    function renderItem() {
        const item = visibleItems[currentIndex];
        const source = item.querySelector('img');
        title.textContent = getTitle(item);
        category.textContent = item.dataset.category || 'Galeria ECO';
        description.textContent = item.dataset.description || 'Descrição não informada.';
        image.alt = source.alt || title.textContent;
        image.src = item.dataset.fullSrc || source.currentSrc || source.src;
        details.replaceChildren();

        // Metadados opcionais além da categoria já exibida no cabeçalho.
        const fields = { author: 'Autoria', date: 'Data' };
        Object.entries(fields).forEach(([key, label]) => {
            if (!item.dataset[key]) return;
            const term = document.createElement('dt');
            const value = document.createElement('dd');
            term.textContent = label;
            value.textContent = item.dataset[key];
            details.append(term, value);
        });
        details.hidden = !details.childElementCount;
        previousButton.disabled = nextButton.disabled = visibleItems.length < 2;
        position.textContent = `Imagem ${currentIndex + 1} de ${visibleItems.length} · ${title.textContent} · ${category.textContent}`;
    }

    function openModal(item) {
        if (modal.open || !visibleItems.includes(item)) return;
        opener = item;
        currentIndex = visibleItems.indexOf(item);
        renderItem();
        scrollPosition = { x: window.scrollX, y: window.scrollY };
        document.documentElement.classList.add('galeria-modal-open');
        modal.showModal(); // O navegador torna o fundo inerte e contém a navegação por foco.
        closeButton.focus({ preventScroll: true });
        // Registra o estado inicial antes de iniciar a transição de entrada.
        modal.getBoundingClientRect();
        requestAnimationFrame(() => {
            if (modal.open && !closing) modal.classList.add('is-visible');
        });
    }

    function finishClose() {
        clearTimeout(closeTimer);
        modal.classList.remove('is-visible');
        document.documentElement.classList.remove('galeria-modal-open');
        if (scrollPosition) {
            window.scrollTo({ left: scrollPosition.x, top: scrollPosition.y, behavior: 'instant' });
        }
        opener?.focus({ preventScroll: true });
        closing = false;
    }

    function closeModal() {
        if (!modal.open || closing) return;
        closing = true;
        modal.classList.remove('is-visible');
        // Mantém o dialog modal durante toda a transição de saída.
        closeTimer = window.setTimeout(() => modal.close(), reducedMotion.matches ? 0 : 200);
    }

    function getItem(target) {
        return target.closest('[data-gallery-item]');
    }

    gallery.addEventListener('click', event => {
        const item = getItem(event.target);
        if (!item || !gallery.contains(item)) return;
        event.preventDefault();
        openModal(item);
    });

    // Botões nativos já respondem a Enter/Espaço. A navegação respeita o filtro ativo.
    function navigate(direction) {
        if (!modal.open || closing || visibleItems.length < 2) return;
        currentIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length;
        renderItem();
    }
    previousButton.addEventListener('click', () => navigate(-1));
    nextButton.addEventListener('click', () => navigate(1));
    modal.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            navigate(event.key === 'ArrowLeft' ? -1 : 1);
        }
        if (event.key === 'Tab') {
            const buttons = [...modal.querySelectorAll('button:not(:disabled)')];
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('cancel', event => {
        event.preventDefault();
        closeModal();
    });
    modal.addEventListener('close', finishClose);

    // Exige que o gesto comece e termine fora para não fechar ao arrastar a imagem.
    let pointerStartedOutside = false;
    function isOutside(event) {
        const rect = modal.getBoundingClientRect();
        return event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom;
    }
    modal.addEventListener('pointerdown', event => {
        pointerStartedOutside = event.target === modal && isOutside(event);
    });
    modal.addEventListener('click', event => {
        if (pointerStartedOutside && event.target === modal && isOutside(event)) closeModal();
        pointerStartedOutside = false;
    });

    // Comportamento local: mantém as outras páginas e o script compartilhado intactos.
    const menuButton = document.querySelector('#menu-toggle');
    const menu = document.querySelector('#nav-links');
    function setMenu(open) {
        menu.classList.toggle('active', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', event => {
        if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !modal.open && menuButton.getAttribute('aria-expanded') === 'true') {
            setMenu(false);
            menuButton.focus();
        }
    });
    document.addEventListener('click', event => {
        if (!event.target.closest('.navbar')) setMenu(false);
    });
    window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenu(false));
})();
