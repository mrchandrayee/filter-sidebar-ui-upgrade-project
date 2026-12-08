# Filter Sidebar UI Upgrade — Runnable Project

Recreation of the uploaded **“FILTER SIDEBAR UI UPGRADE — HTML | CSS | JS”** video.

## UI shown in the video

The project compares two filter panels:

- **Basic Filter Sidebar UI:** simple search, category radio options, brand chips, stock toggle, storage checkboxes, price range, color swatches, sort selector and Reset/Apply actions.
- **Premium Filter Sidebar UI:** the same filter groups in separated rounded cards, search filter button, item counts, selected brand/storage counts, purple active chips and a prominent Apply button.

## Working interactions

- Search filters the visible filter groups/options.
- Category radio selection.
- Multi-select brand chips.
- In-stock toggle.
- Storage checkboxes.
- Adjustable maximum price slider with live amount.
- Color swatch selection.
- Sort dropdown.
- Collapse/expand each filter group.
- Reset All restores defaults and shows a toast.
- Apply shows a summary toast.
- Close control dims/restores the panel.

## Readable source snippets transcribed from the video

### HTML

```html
<div class="filter-panel premium-panel">
  <div class="filter-header"></div>
  <div class="filter-search"></div>
  <div class="filter-section">
    <div class="section-heading"></div>
    <div class="filter-options">
      <label class="radio-option"></label>
    </div>
  </div>
  <!-- Brand --><!-- Availability -->
  <!-- Storage --><!-- Price Range -->
  <!-- Color --><!-- Sort by -->
  <div class="filter-actions">
    <button class="clear-btn"></button>
    <button class="apply-btn"></button>
  </div>
</div>
```

### CSS (visible portions)

```css
.premium-panel {
  box-shadow: 0 12px 35px rgba(124, 58, 237, 0.07),
    0 3px 8px rgba(0, 0, 0, 0.025);
}

.premium-panel .filter-section {
  border: 1px solid #eeeefb;
  background: #fff;
}

.premium-panel .brand-pill::before {
  transform: translateY(165%);
}
```

The code panels are small; only clearly readable portions have been transcribed. The rest of the HTML, CSS and JavaScript is reconstructed to match the UI and make the filters interactive.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
filter-sidebar-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the visible screen and legible source snippets. It is not a byte-for-byte extraction of the creator's complete original project.
