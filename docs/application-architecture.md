# Application Architecture — Aurora Cycles

## Module Responsibilities

- `index.html`: Semantic document structure, ARIA landmarks, form controls, and deferred script loading.
- `css/style.css`: CSS custom properties for monochromatic palette, `16px`/`32px` spacing tokens, responsive Grid/Flexbox layouts, error states, and loading overlay.
- `js/bicycle.js`: Frozen `window.AuroraCatalog` sample dataset.
- `js/validation.js`: `window.AuroraValidation` providing `sanitizeInput()` and `validateOrderForm()`.
- `js/storage.js`: `window.AuroraStorage` wrapping `localStorage` with `try/catch` error handling.
- `js/app.js`: State management, DOM rendering via `textContent`, debounced search/filter, loading indicator lifecycle, form submission, and analytics logging.
