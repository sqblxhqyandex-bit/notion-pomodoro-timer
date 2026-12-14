// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>.
// The page's geometry is the platform's layout kit (app/frame.css); the site's
// look is this recipe and the styles its engineer writes. Rules that fetch,
// execute or cover the page are not allowed in it.
export const recipeStyles: string = "button:hover{filter:brightness(.85)}button:active{filter:brightness(.7)}button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid var(--text);outline-offset:3px}button:disabled{opacity:.5}input:hover{border-color:var(--accent)}@media (prefers-reduced-motion:reduce){*{animation-duration:0.01ms!important;transition-duration:0.01ms!important}}";
