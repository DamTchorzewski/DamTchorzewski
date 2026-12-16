/**
 * Counter pill of README.md (profile views, stars, contributions, repositories): a rounded capsule with a colored
 * icon, the number in bold and a muted label, in a dark and a light variant. Used by generate-views.mjs and
 * generate-stats.mjs, so all counters look the same.
 */
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
export const PILL_THEMES = {
  dark: { bg: "#151b23", border: "#3d444d", value: "#f0f6fc", label: "#9198a1" },
  light: { bg: "#f6f8fa", border: "#d1d9e0", value: "#1f2328", label: "#59636e" },
};
export const PILL_ICONS = {
  eye: `<path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3.2"/>`,
  star: `<path d="M12 2.8l2.8 5.8 6.4.8-4.7 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/>`,
  commit: `<circle cx="12" cy="12" r="3.6"/><path d="M2 12h6.4M15.6 12H22"/>`,
  fork: `<circle cx="6" cy="5" r="2.4"/><circle cx="18" cy="5" r="2.4"/><circle cx="12" cy="19" r="2.4"/><path d="M6 7.4v1.6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7.4M12 12v4.6"/>`,
  flame: `<path d="M12 2.5c.5 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-2.2 1.2-3.6 2.2-4.6.3 1.6 1 2.6 2 3 0-3.2-.6-5.8.3-8.4z"/>`,
  repo: `<path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v16H7.5A2.5 2.5 0 0 0 5 20.5zM5 20.5A2.5 2.5 0 0 0 7.5 23H19v-5"/>`,
};
// glyph widths in em for the 12.5px semibold digits and the 12px label (Segoe UI / SF are close enough)
const em = (s, k) => [...s].reduce((w, ch) => w + (/[0-9]/.test(ch) ? 0.56 : /[,.]/.test(ch) ? 0.28 : ch === " " ? 0.28 : /[A-Z]/.test(ch) ? 0.64 : /[mw]/.test(ch) ? 0.84 : /[ilt]/.test(ch) ? 0.3 : 0.53), 0) * k;
export function pill(c, { icon, color, value, label }) {
  const vw = em(value, 12.5);
  const lw = em(label, 12);
  const W = Math.round(12 + 14 + 7 + vw + 5 + lw + 13);
  const a11y = `${label}: ${value}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="28" viewBox="0 0 ${W} 28" role="img" aria-label="${a11y}">
<title>${a11y}</title>
<rect x=".5" y=".5" width="${W - 1}" height="27" rx="13.5" fill="${c.bg}" stroke="${c.border}"/>
<svg x="12" y="7" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${PILL_ICONS[icon]}</svg>
<text x="33" y="18.5" textLength="${vw.toFixed(1)}" lengthAdjust="spacing" style="font:600 12.5px ${SANS};fill:${c.value}">${value}</text>
<text x="${(33 + vw + 5).toFixed(1)}" y="18.5" textLength="${lw.toFixed(1)}" lengthAdjust="spacing" style="font:400 12px ${SANS};fill:${c.label}">${label}</text>
</svg>
`;
}
