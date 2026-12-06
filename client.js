/**
 * dsh-kimi-code-theme — browser half.
 *
 * Kimi Code palette translated onto the Harness `--dsw-*` token names. The
 * values come from the Kimi Code app UI token sheet (kimi.com production
 * palette): white canvas, #f5f5f5 secondary surface, #121212 / #1f1f1f /
 * #292929 dark ladder, #f9fbfc sidebar, blue KMBlue accent, and the app's
 * own WCAG-tuned status ramp.
 *
 * The plugin never touches fonts: `dsh-better-fonts` owns the type stack.
 *
 * Implementation: one `ctx.theme.overrideTokens` layer, which composes over
 * the active palette and supplies both `light` and `dark` values per token,
 * plus a tiny stylesheet for the one thing tokens cannot express — the blue
 * text selection wash. Turning the plugin off removes both.
 */

window.__ModuleLoader__.load({
  id: 'dsh-kimi-code-theme',
  factory(require) {
    const STYLE_ID = 'dsh-kimi-code-theme-styles';
    const SOURCE = 'dsh-kimi-code-theme';

    // token name -> [light value, dark value]
    const TOKENS = {
      // ---- surfaces --------------------------------------------------------
      '--dsw-alias-bg-base': ['#ffffff', '#121212'],
      '--dsw-alias-bg-layer-1': ['#ffffff', '#1f1f1f'],
      '--dsw-alias-bg-layer-2': ['#f5f5f5', '#292929'],
      '--dsw-alias-bg-layer-3': ['#f5f5f5', '#292929'],
      '--dsw-alias-bg-overlay': ['#ffffff', '#292929'],
      '--dsw-alias-bg-skeleton': ['rgba(0, 0, 0, 0.04)', 'rgba(255, 255, 255, 0.08)'],
      '--dsw-alias-bg-multi-select': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-bg-module-platform': ['#f5f5f5', '#1f1f1f'],
      '--dsw-alias-bg-mask-1': ['rgba(0, 0, 0, 0.24)', 'rgba(0, 0, 0, 0.5)'],
      '--dsw-alias-bg-mask-2': ['rgba(0, 0, 0, 0.12)', 'rgba(0, 0, 0, 0.2)'],
      '--dsw-alias-bg-mask-3': ['rgba(0, 0, 0, 0.48)', 'rgba(0, 0, 0, 0.48)'],
      '--dsw-alias-bg-mask-drop': ['rgba(255, 255, 255, 0.7)', 'rgba(39, 39, 48, 0.7)'],
      '--dsw-alias-bg-document-preview': ['#f5f5f5', '#121212'],
      '--dsw-alias-label-document-preview': ['rgba(0, 0, 0, 0.6)', 'rgba(255, 255, 255, 0.56)'],
      '--dsw-alias-bg-document-selection': ['rgba(23, 131, 255, 0.4)', 'rgba(26, 136, 255, 0.4)'],
      '--dsw-alias-bg-presentation-stage': ['#000000', '#000000'],

      // ---- borders ---------------------------------------------------------
      '--dsw-alias-border-l1': ['rgba(0, 0, 0, 0.07)', 'rgba(255, 255, 255, 0.07)'],
      '--dsw-alias-border-l2': ['rgba(0, 0, 0, 0.14)', 'rgba(255, 255, 255, 0.14)'],
      '--dsw-alias-border-l3': ['rgba(0, 0, 0, 0.18)', 'rgba(255, 255, 255, 0.18)'],
      '--dsw-alias-border-l4': ['rgba(0, 0, 0, 0.22)', 'rgba(255, 255, 255, 0.22)'],
      '--dsw-alias-border-l2-darkmode-thin': ['rgba(0, 0, 0, 0.1)', 'rgba(255, 255, 255, 0.06)'],
      '--dsw-alias-border-selected': ['rgba(0, 0, 0, 0.4)', 'rgba(255, 255, 255, 0.36)'],
      '--dsw-alias-border-inverted': ['rgba(0, 0, 0, 0)', 'rgba(255, 255, 255, 0.06)'],
      '--dsw-alias-border-inverted2': ['rgba(0, 0, 0, 0)', 'rgba(255, 255, 255, 0.08)'],

      // ---- brand + labels --------------------------------------------------
      '--dsw-alias-brand-primary': ['rgba(0, 0, 0, 0.9)', 'rgba(255, 255, 255, 0.84)'],
      '--dsw-alias-brand-text': ['rgba(0, 0, 0, 0.9)', 'rgba(255, 255, 255, 0.84)'],
      '--dsw-alias-brand-primary-invert': ['#ffffff', '#1f1f1f'],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': ['#1783ff', '#1a88ff'],
      '--dsw-alias-link': ['#0a5ad0', '#3393ff'],
      '--dsw-alias-label-primary': ['rgba(0, 0, 0, 0.9)', 'rgba(255, 255, 255, 0.84)'],
      '--dsw-alias-label-secondary': ['rgba(0, 0, 0, 0.6)', 'rgba(255, 255, 255, 0.56)'],
      '--dsw-alias-label-tertiary': ['rgba(0, 0, 0, 0.54)', 'rgba(255, 255, 255, 0.52)'],
      '--dsw-alias-label-caption': ['rgba(0, 0, 0, 0.54)', 'rgba(255, 255, 255, 0.52)'],
      '--dsw-alias-label-primary-inverted': ['#ffffff', '#1f1f1f'],
      '--dsw-alias-label-primary-foreground': ['#ffffff', '#121212'],
      '--dsw-alias-label-primary-bluish': ['#0a5ad0', '#a5d6ff'],
      '--dsw-alias-label-primary-dimmed': ['rgba(0, 0, 0, 0.86)', 'rgba(255, 255, 255, 0.9)'],
      '--dsw-alias-label-dimmed': ['rgba(0, 0, 0, 0.3)', 'rgba(255, 255, 255, 0.26)'],
      '--dsw-alias-label-on-color': ['#ffffff', '#ffffff'],
      '--dsw-alias-label-shimmer': ['rgba(0, 0, 0, 0.3)', 'rgba(255, 255, 255, 0.4)'],
      '--dsw-alias-menu-icon': ['rgba(0, 0, 0, 0.6)', 'rgba(255, 255, 255, 0.56)'],

      // ---- status ----------------------------------------------------------
      '--dsw-alias-state-error-primary': ['#c0392b', '#f85149'],
      '--dsw-alias-state-error-secondary': ['#d9534f', '#ff7b72'],
      '--dsw-alias-state-idle-primary': ['rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.3)'],
      '--dsw-alias-state-success-primary': ['#0e7a38', '#3fb950'],
      '--dsw-alias-state-success-secondary': ['#16a34a', '#56d364'],
      '--dsw-alias-state-success-tertiary': ['#e7f6ee', 'rgba(63, 185, 80, 0.14)'],
      '--dsw-alias-state-warn-primary': ['#a9610a', '#d29922'],
      '--dsw-alias-state-warn-secondary': ['#d97706', '#e3b341'],
      '--dsw-alias-state-warn-tertiary': ['#fbf1e0', 'rgba(210, 153, 34, 0.14)'],
      '--dsw-alias-state-warn-label': ['#a9610a', '#d29922'],
      '--dsw-alias-state-done-primary': ['#8250df', '#a371f7'],
      '--dsw-alias-state-business-primary': ['#0b63d0', '#1a88ff'],
      '--dsw-alias-state-business-tertiary': ['#e8f3ff', 'rgba(26, 136, 255, 0.1)'],

      // ---- interaction + controls -----------------------------------------
      '--dsw-alias-interactive-bg-hover': ['rgba(0, 0, 0, 0.03)', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-interactive-bg-active': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-interactive-bg-hover-solid': ['#f5f5f5', '#292929'],
      '--dsw-alias-interactive-bg-hover-accent': ['rgba(0, 0, 0, 0.06)', 'rgba(255, 255, 255, 0.14)'],
      '--dsw-alias-interactive-bg-hover-danger': ['rgba(192, 57, 43, 0.06)', 'rgba(248, 81, 73, 0.15)'],
      '--dsw-alias-button-primary-fill': ['rgba(0, 0, 0, 0.9)', 'rgba(255, 255, 255, 0.84)'],
      '--dsw-alias-button-primary-hover': ['#252525', '#ffffff'],
      '--dsw-alias-button-primary-dimmed': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-button-contrast-fill': ['#0f0f0f', '#f5f5f5'],
      '--dsw-alias-button-elevated-fill': ['#ffffff', '#292929'],
      '--dsw-alias-button-floating-fill': ['#ffffff', '#292929'],
      '--dsw-alias-button-floating-hover': ['#f5f5f5', '#333333'],
      '--dsw-alias-button-ghost-active-fill': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-button-ghost-active-hover': ['rgba(0, 0, 0, 0.08)', 'rgba(255, 255, 255, 0.14)'],
      '--dsw-alias-button-ghost-active-border': ['rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.18)'],
      '--dsw-alias-button-info-fill': ['#0b63d0', '#1a88ff'],
      '--dsw-alias-button-info-hover': ['#0f74e8', '#258eff'],
      '--dsw-alias-switch-thumb': ['#ffffff', 'rgba(255, 255, 255, 0.84)'],
      '--dsw-alias-appearance-selected-fill': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-appearance-selected-border': ['rgba(0, 0, 0, 0.24)', 'rgba(255, 255, 255, 0.3)'],
      '--dsw-alias-trajectory-accent': ['#1783ff', '#1a88ff'],
      '--dsw-alias-turn-trigger-bg': ['#f5f5f5', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-turn-trigger-bg-hover': ['rgba(0, 0, 0, 0.03)', 'rgba(255, 255, 255, 0.1)'],

      // ---- cards, menus, floating layers ----------------------------------
      '--dsw-alias-card-fill': ['#f5f5f5', '#1f1f1f'],
      '--dsw-alias-card-fill-hover': ['#efefef', '#292929'],
      '--dsw-alias-card-tile-fill': ['rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-menu-group-header-fill': ['rgba(255, 255, 255, 0.94)', 'rgba(41, 41, 41, 0.94)'],
      '--dsw-specific-menu': ['rgba(255, 255, 255, 0.95)', 'rgba(41, 41, 41, 0.95)'],
      '--dsw-menu-surface-fill': ['rgba(255, 255, 255, 0.95)', 'rgba(41, 41, 41, 0.95)'],
      '--dsw-alias-tooltip-bg': ['#1f1f1f', '#3a3a3a'],
      '--dsw-alias-tooltip-label': ['#ffffff', '#ffffff'],
      '--dsw-alias-tooltip-key-bg': ['rgba(255, 255, 255, 0.14)', 'rgba(255, 255, 255, 0.14)'],
      '--dsw-alias-toast-bg': ['#1f1f1f', '#292929'],
      '--dsw-alias-toast-label': ['#ffffff', '#ffffff'],
      '--dsw-alias-toast-action': ['#7aaaff', '#7aaaff'],
      '--dsw-alias-hovercard-bg': ['#1f1f1f', '#292929'],
      '--dsw-alias-hovercard-label-primary': ['#ffffff', '#ffffff'],
      '--dsw-alias-hovercard-label-secondary': ['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.7)'],
      '--dsw-alias-hovercard-label-tertiary': ['rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.5)'],
      '--dsw-alias-hovercard-state-done': ['#a371f7', '#a371f7'],
      '--dsw-alias-hovercard-state-error': ['#f85149', '#f85149'],

      // ---- markdown, code, json -------------------------------------------
      '--dsw-alias-markdown-code-block': ['#f5f5f5', '#1f1f1f'],
      '--dsw-alias-markdown-code-block-banner': ['#f5f5f5', '#1f1f1f'],
      '--dsw-alias-markdown-inline-code': ['rgba(0, 0, 0, 0.03)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-markdown-tag': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-alias-markdown-placeholder': ['rgba(0, 0, 0, 0.03)', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-markdown-citation': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.08)'],
      '--dsw-alias-markdown-code-segment-selected': ['#ffffff', '#121212'],
      '--dsw-alias-markdown-code-segment-unselected': ['#f5f5f5', '#292929'],
      '--dsw-alias-json-tree-hover': ['rgba(0, 0, 0, 0.04)', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-json-tree-icon': ['#5f6368', '#9aa0a6'],
      '--dsw-alias-json-tree-keyword': ['#0550ae', '#79c0ff'],
      '--dsw-alias-json-tree-number': ['#0550ae', '#79c0ff'],
      '--dsw-alias-json-tree-property': ['#8250df', '#d2a8ff'],
      '--dsw-alias-json-tree-punctuation': ['rgba(0, 0, 0, 0.9)', 'rgba(255, 255, 255, 0.84)'],
      '--dsw-alias-json-tree-string': ['#0a3069', '#a5d6ff'],

      // ---- syntax highlighting (shiki css-variables theme) -----------------
      '--shiki-token-constant': ['#0550ae', '#79c0ff'],
      '--shiki-token-string': ['#0a3069', '#a5d6ff'],
      '--shiki-token-comment': ['#5f6870', '#8b949e'],
      '--shiki-token-keyword': ['#cf222e', '#ff7b72'],
      '--shiki-token-parameter': ['#953800', '#ffa657'],
      '--shiki-token-function': ['#8250df', '#d2a8ff'],
      '--shiki-token-string-expression': ['#0a3069', '#a5d6ff'],
      '--shiki-token-punctuation': ['#24292f', '#c9d1d9'],
      '--shiki-token-link': ['#0a5ad0', '#3393ff'],

      // ---- diffs -----------------------------------------------------------
      '--dsw-alias-code-diff-added': ['rgba(22, 196, 86, 0.1)', 'rgba(63, 185, 80, 0.14)'],
      '--dsw-alias-code-diff-deleted': ['rgba(255, 77, 77, 0.1)', 'rgba(248, 81, 73, 0.14)'],
      '--dsw-alias-file-diff-added-bg': ['#e6f4e7', '#1f3124'],
      '--dsw-alias-file-diff-added-gutter': ['#edf7ed', '#132016'],
      '--dsw-alias-file-diff-added-marker': ['#01a241', '#41c977'],
      '--dsw-alias-file-diff-deleted-bg': ['#fce6e2', '#3c1f1b'],
      '--dsw-alias-file-diff-deleted-gutter': ['#fdece9', '#28130e'],
      '--dsw-alias-file-diff-deleted-marker': ['#ba2723', '#fa423e'],

      // ---- charts + illustration ------------------------------------------
      '--dsw-alias-chart-messages': ['#1783ff', '#1a88ff'],
      '--dsw-alias-chart-system': ['rgba(0, 0, 0, 0.3)', 'rgba(255, 255, 255, 0.3)'],
      '--dsw-alias-chart-tools': ['#8250df', '#a371f7'],
      '--dsw-alias-illustration-background': ['#f5f5f5', '#1f1f1f'],
      '--dsw-alias-illustration-backing': ['#e5e5e5', '#333333'],
      '--dsw-alias-illustration-detail': ['#d4d4d4', '#4d4d4d'],
      '--dsw-alias-illustration-surface': ['#f0f0f0', '#292929'],
      '--dsw-alias-illustration-inset': ['#f5f5f5', '#333333'],
      '--dsw-alias-illustration-shadow': ['#e5e5e5', '#1a1a1a'],

      // ---- sidebar ---------------------------------------------------------
      '--dsw-specific-sidebar-fill': ['#f9fbfc', '#0d0d0d'],
      '--dsw-specific-sidebar-nav-item-active': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.1)'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['#e8f3ff', 'rgba(26, 136, 255, 0.12)'],
      '--dsw-specific-sidebar-right-flash': ['#1783ff', '#ffffff'],

      // ---- composer, bubbles, inputs --------------------------------------
      '--dsw-specific-input-major': ['#ffffff', '#1f1f1f'],
      '--dsw-specific-selector': ['#f5f5f5', '#1f1f1f'],
      '--dsw-specific-tip': ['#f5f5f5', '#1f1f1f'],
      '--dsw-specific-bubble': ['#f5f5f5', '#292929'],
      '--dsw-specific-bubble-highlight': ['rgba(0, 0, 0, 0.06)', 'rgba(255, 255, 255, 0.12)'],
      '--dsw-specific-file-upload-track': ['rgba(0, 0, 0, 0.08)', 'rgba(0, 0, 0, 0.08)'],
      '--dsw-specific-guide-hero': ['#f5f5f5', '#292929'],
      '--dsw-specific-login-input': ['#f5f5f5', '#121212'],

      // ---- scrollbars ------------------------------------------------------
      '--dsw-alias-scrollbar-bg-l1': ['rgba(0, 0, 0, 0.12)', 'rgba(255, 255, 255, 0.12)'],
      '--dsw-alias-scrollbar-bg-l2': ['rgba(0, 0, 0, 0.16)', 'rgba(255, 255, 255, 0.16)'],
      '--dsw-alias-scrollbar-hover-l1': ['rgba(0, 0, 0, 0.25)', 'rgba(255, 255, 255, 0.25)'],
      '--dsw-alias-scrollbar-hover-l2': ['rgba(0, 0, 0, 0.3)', 'rgba(255, 255, 255, 0.3)'],

      // ---- corner radii (Kimi scale: 4 / 6 / 8 / 12 / 16) ------------------
      '--dsw-radius-xs': ['4px', '4px'],
      '--dsw-radius-sm': ['6px', '6px'],
      '--dsw-radius-md': ['8px', '8px'],
      '--dsw-radius-lg': ['12px', '12px'],
      '--dsw-radius-xl': ['16px', '16px'],
    };

    const OVERRIDES = Object.fromEntries(
      Object.entries(TOKENS).map(([name, pair]) => [name, { light: pair[0], dark: pair[1] }]),
    );

    // Tokens cannot express a selection wash, so it ships as one rule per
    // palette. Everything else stays on the token layer.
    //
    // The second block is Kimi Code geometry. It targets DSH's stable
    // semantic data attributes (data-conversation-content, data-composer-card,
    // data-composer-seat, data-chat-flow-kind) instead of build-specific CSS
    // module hashes, so it survives ordinary DSH upgrades.
    const CSS = `
html body ::selection {
  background-color: rgba(23, 131, 255, 0.22);
}
html body[data-ds-dark-theme] ::selection {
  background-color: rgba(26, 136, 255, 0.28);
}

/* -- Kimi geometry ------------------------------------------------------ */

/* Conversation column: Kimi's --p-content-max is 760px. The width controls
   write an inline --dsh-chat-user-width once the user drags, and that inline
   value still wins; this only sets the default. */
@media (min-width: 1280px) {
  html body [data-conversation-content] {
    --dsh-chat-user-width: 760px;
  }
}

/* Composer: Kimi's 32px superellipse shell, flush with the message column
   instead of 32px wider, and a little closer to the window floor. */
html body [data-composer-card] {
  border-radius: 32px;
  corner-shape: superellipse(1.5);
  max-width: var(--dsh-chat-content-width);
}
html body div:has(> [data-composer-card]) {
  padding-bottom: 2px;
}

/* Chat header: one quieter row instead of the 76px block. min-height: 0 lets
   the content (title row, optional view tabs) define the height. */
html body header:has(> [data-conversation-header-leading]) {
  min-height: 0;
  padding-top: 4px;
  padding-bottom: 4px;
}

/* Messages: Kimi leaves more air before a user turn than DSH's 12px. The
   following-sibling gap rule reads this variable on the user row itself. */
html body [data-conversation-content] [data-chat-flow-kind="user"] {
  --dsh-chat-flow-gap: 28px;
}
`;

    function ensureStyle() {
      if (typeof document === 'undefined') return;
      let el = document.getElementById(STYLE_ID);
      if (el === null) {
        el = document.createElement('style');
        el.id = STYLE_ID;
        document.head.appendChild(el);
      }
      el.textContent = CSS;
    }

    function apply(ctx) {
      ensureStyle();
      ctx.effect(() => ctx.theme.overrideTokens(SOURCE, OVERRIDES), 'dsh-kimi-code-theme: palette layer');
      ctx.effect(() => () => {
        const el = document.getElementById(STYLE_ID);
        if (el !== null) el.remove();
      }, 'dsh-kimi-code-theme: style cleanup');
    }

    // Show the palette as early as the module allows, in case the loader
    // calls apply() a frame later.
    if (typeof document !== 'undefined') ensureStyle();

    const exports = {};
    exports.inject = ['theme'];
    exports.apply = apply;
    return exports;
  },
});
