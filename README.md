# চাকুরীজীবি / উদ্যোক্তার তথ্য ফরম (PDF Generator)

Form fill kore ek A4 page-er PDF download korar web app. Kono backend lage na.

## Run (Live Server)
1. VS Code-e folder ta open korun.
2. "Live Server" extension install korun.
3. `index.html`-e right-click -> **Open with Live Server**.

Onno upay: `python -m http.server 5500` chalan, tarpor browser-e `http://localhost:5500` kholen.

## Structure
- `index.html`  - form UI
- `css/style.css` - styles (form + PDF sheet)
- `js/app.js`   - fields, PDF layout, signature upload, PDF export
- `libs/`       - html2canvas, jsPDF (local copy)

## Customize
- Field add/edit: `js/app.js`-er `F1, F2, FJ, FE, F4` array.
- PDF layout: `sheetHTML()` function + `#sheet` CSS.
- PDF quality: `html2canvas(sh,{scale:4})`.

Note: Bangla font (Noto) Google Fonts theke load hoy, tai prothombar internet lagbe.
