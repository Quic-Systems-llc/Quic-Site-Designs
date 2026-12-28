/**
 * Quic Financial Ecosystem — Non-Intrusive V3 Warm Floating Corner Switcher
 * Works across root index.html, mockups/<site>/index.html, and mockups/<site>/<view>/index.html
 * on local file://, local HTTP servers, and GitHub Pages project subpaths (/Quic-Site-Designs/).
 */
(function () {
  const scriptEl =
    document.currentScript ||
    document.querySelector('script[data-v3-root]');
  const rootPrefix = (scriptEl && scriptEl.getAttribute('data-v3-root')) || '.';
  const currentKey = (scriptEl && scriptEl.getAttribute('data-v3-current')) || 'hub';

  const routes = [
    {
      group: 'Design Hub & Portal',
      items: [
        { key: 'hub', label: 'Quic-Site-Designs Hub', meta: 'Gallery & Tokens', path: 'index.html' },
        { key: 'quic.financial', label: 'quic.financial', meta: 'Ecosystem Portal', path: 'mockups/quic.financial/v3-warm/index.html' }
      ]
    },
    {
      group: '4 Ecosystem Pillars (V3 Warm)',
      items: [
        { key: 'spending.money', label: 'spending.money', meta: 'Canonical Reference', path: 'mockups/spending.money/v3-warm-minimalist/index.html' },
        { key: 'options.vision-store', label: 'options.vision', meta: 'Product Storefront', path: 'mockups/options.vision/v3-warm/index.html' },
        { key: 'options.vision-app', label: 'options.vision App', meta: '5 Tracker Views · Dark Toggle', path: 'mockups/options.vision/v3-warm/app.html' },
        { key: 'quic-ledger', label: 'quic-ledger', meta: 'Go + Ruby Double-Entry SDK', path: 'mockups/quic-ledger/v3-warm/index.html' }
      ]
    },
    {
      group: 'Quantitative Desk & Blueprints',
      items: [
        { key: 'quic.trading', label: 'quic.trading', meta: 'Bounded Desk · Dark Toggle', path: 'mockups/quic.trading/v3-warm/index.html' },
        { key: 'quic.legal', label: 'quic.legal', meta: 'MN Prenup Studio · Light/Dark', path: 'mockups/quic.legal/index.html' }
      ]
    }
  ];

  function buildUrl(relPath) {
    const cleanRoot = rootPrefix.replace(/\/+$/, '');
    return cleanRoot + '/' + relPath;
  }

  function mountSwitcher() {
    if (document.getElementById('v3-floating-switcher')) return;

    const container = document.createElement('aside');
    container.id = 'v3-floating-switcher';
    container.className = 'v3-floating-switcher';
    container.setAttribute('aria-label', 'Quic V3 Warm Ecosystem Switcher');

    let groupsHtml = '';
    routes.forEach(function (group) {
      let linksHtml = '';
      group.items.forEach(function (item) {
        const isCurrent = item.key === currentKey;
        linksHtml +=
          '<a href="' + buildUrl(item.path) + '" class="v3-switcher-link' + (isCurrent ? ' is-current' : '') + '">' +
            '<span>' + item.label + '</span>' +
            '<span class="v3-mono" style="font-size:11px;opacity:0.78;">' + (isCurrent ? 'Active ●' : item.meta) + '</span>' +
          '</a>';
      });
      groupsHtml +=
        '<div style="margin-bottom:0.625rem;">' +
          '<div class="v3-mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:var(--v3-ink-faint);padding:0.25rem 0.5rem;">' +
            group.group +
          '</div>' +
          '<div>' + linksHtml + '</div>' +
        '</div>';
    });

    container.innerHTML =
      '<div id="v3-switcher-panel" class="v3-switcher-panel" role="dialog" aria-label="Jump across Quic V3 Warm sites">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;padding:0.25rem 0.5rem 0.625rem;border-bottom:1px solid var(--v3-border-hairline);margin-bottom:0.5rem;">' +
          '<span style="font-family:var(--v3-font-display);font-weight:600;font-size:0.95rem;">V3 Warm Ecosystem</span>' +
          '<span class="v3-mono" style="font-size:10px;color:var(--v3-data-positive);">8 Screens</span>' +
        '</div>' +
        groupsHtml +
      '</div>' +
      '<button type="button" id="v3-switcher-btn" class="v3-switcher-trigger" aria-expanded="false" aria-controls="v3-switcher-panel">' +
        '<span style="width:8px;height:8px;border-radius:9999px;background:var(--v3-accent);display:inline-block;"></span>' +
        '<span>V3 Warm Switcher</span>' +
        '<span class="v3-mono" style="font-size:11px;opacity:0.7;">↑</span>' +
      '</button>';

    document.body.appendChild(container);

    const btn = document.getElementById('v3-switcher-btn');
    const panel = document.getElementById('v3-switcher-panel');

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = panel.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!container.contains(e.target) && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountSwitcher);
  } else {
    mountSwitcher();
  }
})();
