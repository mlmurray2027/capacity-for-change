// Original pictures and a path that moves with the visitor.
// The pictures are decoration. The words stay in the page.

export function plate(src, alt, caption) {
  return `<figure class="plate no-print">
    <img src="${src}" alt="${alt}" width="1280" height="720">
    <figcaption>${caption}</figcaption>
  </figure>`;
}

export function livingPath(progress) {
  const t = Math.min(1, Math.max(0, Number(progress) || 0));
  const u = 1 - t;
  const x = Math.round(u * u * 28 + 2 * u * t * 168 + t * t * 332);
  const y = Math.round(u * u * 96 + 2 * u * t * 34 + t * t * 78);
  const walked = Math.round(t * 100);
  return `<svg class="living no-print" viewBox="0 0 360 118" role="img" aria-label="You are ${walked} percent of the way along">
    <rect width="360" height="118" rx="18" fill="#1f3b31"/>
    <circle class="glow" cx="300" cy="28" r="28" fill="#a68456"/>
    <circle cx="300" cy="28" r="11" fill="#f3d7a1"/>
    <path d="M0 98 C80 80 120 90 180 94 C240 98 280 72 360 86 L360 118 L0 118 Z" fill="#163028"/>
    <path d="M28 96 Q168 34 332 78" fill="none" stroke="#d7c4a4" stroke-width="8" stroke-linecap="round" opacity="0.45"/>
    ${walked > 0 ? `<path d="M28 96 Q168 34 332 78" fill="none" stroke="#f7f3eb" stroke-width="4" stroke-linecap="butt" pathLength="100" stroke-dasharray="${walked} 100"/>` : ""}
    <circle class="walker" cx="${x}" cy="${y}" r="8" fill="#f7f3eb" stroke="#a68456" stroke-width="3"/>
  </svg>`;
}

export function sunMark() {
  return `<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><circle cx="16" cy="16" r="5.5" fill="#a68456"/><g fill="none" stroke="#6e3a22" stroke-width="2" stroke-linecap="round"><path d="M16 2.5v4.5M16 25v4.5M2.5 16h4.5M25 16h4.5M6.2 6.2l3.2 3.2M22.6 22.6l3.2 3.2M25.8 6.2l-3.2 3.2M9.4 22.6l-3.2 3.2"/></g></svg>`;
}
