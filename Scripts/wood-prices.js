// Wood price datasets for the Wood calculator, kept separate from math.js so quotes can be
// refreshed without touching formulas. Every row carries its own evidence label and date.
// (f) = page read; (s) = search snippet or third-party listing summary; (est) = derived estimate.
// Dimensions are nominal (rough) inches/feet for board-foot math; actual S4S sizes are smaller.
const HD_URL = "https://constructlytools.com/cost-estimators/lumber-cost-calculator";
const HD_DATE = "2026-10-31", HD_LABEL = "(s)";
const WWS_BASS_PACK = "https://www.woodworkerssource.com/Basswood/Basswood-44-Lumber-Pack.html";
const WWS_BASS_84_PACK = "https://www.woodworkerssource.com/Basswood/Basswood-84-Lumber-Pack.html";

const WOOD_PRICES = {
  "Home Depot (framing / softwood)": {
    vendor: "Home Depot",
    label: HD_LABEL,
    date: HD_DATE,
    url: HD_URL,
    shippingNote: "Store pickup assumed ($0 shipping). Delivery and store prices vary; enter your own quote below.",
    items: [
      { name: "SPF / whitewood 2×4×8 stud", mode: "piece", t_in: 2, w_in: 4, l_ft: 8, price: 4.65, shipping: 0, source: "Home Depot listings summarized by ConstructlyTools", date: HD_DATE, label: HD_LABEL, url: HD_URL },
      { name: "SPF / whitewood 2×4×16", mode: "piece", t_in: 2, w_in: 4, l_ft: 16, price: 6.82, shipping: 0, source: "Home Depot listings summarized by ConstructlyTools", date: HD_DATE, label: HD_LABEL, url: HD_URL },
      { name: "SPF / whitewood 2×8×8", mode: "piece", t_in: 2, w_in: 8, l_ft: 8, price: 10.25, shipping: 0, source: "Home Depot listings summarized by ConstructlyTools", date: HD_DATE, label: HD_LABEL, url: HD_URL },
      { name: "Pressure-treated 2×4×8", mode: "piece", t_in: 2, w_in: 4, l_ft: 8, price: 4.88, shipping: 0, source: "Home Depot listings summarized by ConstructlyTools", date: HD_DATE, label: HD_LABEL, url: HD_URL },
      { name: "Pressure-treated 2×6×8", mode: "piece", t_in: 2, w_in: 6, l_ft: 8, price: 9.68, shipping: 0, source: "Home Depot listings summarized by ConstructlyTools", date: HD_DATE, label: HD_LABEL, url: HD_URL },
      { name: "My own per-board-foot quote", mode: "bf", t_in: 1, w_in: 6, l_ft: 8, price: 1.10, shipping: 0, source: "Rough framing average derived from the Home Depot listings above", date: HD_DATE, label: "(est)", url: HD_URL, note: "Type your own price per board foot above. Untreated framing averaged about $1.10/bf on these listings." },
    ],
  },
  "Woodworkers Source (premium hardwood)": {
    vendor: "Woodworkers Source",
    label: "(f)/(s)",
    date: "2027-01-01",
    url: WWS_BASS_PACK,
    shippingNote: "Lumber packs ship free in the 48 states; per-board-foot orders quote shipping by size and weight. Enter your shipping quote below.",
    items: [
      { name: "4/4 Basswood pack, 2 boards, 4×36 in", mode: "pack", boards: 2, t_in: 1, w_in: 4, l_ft: 3, price: 50, shipping: 0, source: "Woodworkers Source 4/4 Basswood Lumber Pack (also on Wood.md Buying)", date: "2027-01-01", label: "(f)", url: WWS_BASS_PACK, note: "13/16 in actual S2S; $54.41 with 8.81% Denver tax, about $27.20/bf." },
      { name: "4/4 Basswood pack, 10 boards, 4×36 in", mode: "pack", boards: 10, t_in: 1, w_in: 4, l_ft: 3, price: 180, shipping: 0, source: "Wood.md Buying, checked on Woodworkers Source", date: "2027-01-01", label: "(f)", url: WWS_BASS_PACK, note: "$195.86 with 8.81% Denver tax, about $19.59/bf." },
      { name: "8/4 Basswood pack, 2 boards, 4×36 in", mode: "pack", boards: 2, t_in: 2, w_in: 4, l_ft: 3, price: 95, shipping: 0, source: "Woodworkers Source 8/4 Basswood Lumber Pack", date: "2027-01-01", label: "(s)", url: WWS_BASS_84_PACK },
      { name: "Basswood 4/4, per board foot", mode: "bf", t_in: 1, w_in: 6, l_ft: 8, price: 5.99, shipping: 0, source: "Woodworkers Source Basswood 4/4 Lumber", date: "2027-01-01", label: "(s)", url: "https://www.woodworkerssource.com/basswood/basswood-44-lumber.html", note: "Shipping quoted per order, not included." },
      { name: "Cherry 4/4, per board foot", mode: "bf", t_in: 1, w_in: 6, l_ft: 8, price: 8.99, shipping: 0, source: "Woodworkers Source Cherry 4/4 Lumber", date: "2027-01-01", label: "(s)", url: "https://www.woodworkerssource.com/cherry/cherry-44-lumber.html", note: "Shipping quoted per order, not included." },
      { name: "Natural hard maple 4/4, per board foot", mode: "bf", t_in: 1, w_in: 6, l_ft: 8, price: 6.99, shipping: 0, source: "Woodworkers Source Natural Hard Maple 4/4 Lumber", date: "2027-01-01", label: "(s)", url: "https://www.woodworkerssource.com/hard-country-maple/country-hard-maple-44-lumber.html", note: "Shipping quoted per order, not included." },
      { name: "Natural walnut 4/4, per board foot", mode: "bf", t_in: 1, w_in: 6, l_ft: 8, price: 12.99, shipping: 0, source: "Woodworkers Source Natural Walnut 4/4 Lumber", date: "2027-01-01", label: "(s)", url: "https://woodworkerssource.com/walnut/natural-walnut-44-lumber.html", note: "Shipping quoted per order, not included." },
      { name: "Premium black walnut 4/4, per board foot", mode: "bf", t_in: 1, w_in: 6, l_ft: 8, price: 18.99, shipping: 0, source: "Woodworkers Source Premium Black Walnut 4/4 Lumber", date: "2027-01-01", label: "(s)", url: "https://woodworkerssource.com/walnut/premium-black-walnut-44-lumber.html", note: "Shipping quoted per order, not included." },
    ],
  },
};

return { WOOD_PRICES };
