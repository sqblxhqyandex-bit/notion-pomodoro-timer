// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>.
// The page's geometry is the platform's layout kit (app/frame.css); the site's
// look is this recipe and the styles its engineer writes. Rules that fetch,
// execute or cover the page are not allowed in it.
export const recipeStyles: string = ":root{--background:#ffffff;--surface:#ffffff;--text:#102e2a;--accent:#07564d;--on-accent:#ffffff;--surface-alt:#d9f1eb;--line:#42766e;--radius:12px;font-family:'DM Sans',sans-serif}body{background:var(--background);color:#ffffff}.ss-tool,.ss-section,.ss-footer{background:var(--surface);color:var(--text)}button:hover{filter:brightness(.85)}button:active{filter:brightness(.7)}button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #102e2a;outline-offset:3px}button:disabled{opacity:.5}input:hover{border-color:#07564d}@media (prefers-reduced-motion:reduce){*{animation-duration:0.01ms!important;transition-duration:0.01ms!important}}";
