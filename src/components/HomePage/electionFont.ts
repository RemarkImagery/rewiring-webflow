import { useEffect } from "react";

// The election page's headline face, served from pages.rewiring.nz with CORS
// (public/election-assets/fonts/.htaccess). @font-face inside a shadow root is
// ignored, so it's registered once on the document instead.
const FONT_URL = "https://pages.rewiring.nz/election-assets/fonts/RA-Election-Display.woff2";
export const ELECTION_FONT = "'RA Election Display', 'Londrina Solid', 'Rubik', sans-serif";

// Same order and colours as the election page (policies.json): 2023 party vote order.
export const PARTIES: [string, string][] = [
  ["National", "#00529E"],
  ["Labour", "#D82B1F"],
  ["Green", "#088036"],
  ["ACT", "#E7208E"],
  ["NZ First", "#0A1F34"],
  ["Te Pāti Māori", "#D6181F"],
  ["Opportunity", "#00A3AC"],
];

export function useElectionFont() {
  useEffect(() => {
    if (document.getElementById("ra-election-font")) return;
    const s = document.createElement("style");
    s.id = "ra-election-font";
    s.textContent = `@font-face { font-family: 'RA Election Display'; src: url('${FONT_URL}') format('woff2'); font-display: swap; }`;
    document.head.appendChild(s);
  }, []);
}
