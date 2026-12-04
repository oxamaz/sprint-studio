/* Phones and narrow screens get the desktop features: the full mat (sections, people, day ruler, ring),
   the Desk / Blueprint switch with the bottom nav and Display mode, laid out as one readable column. */
const fs = require('fs');
const [src, out] = process.argv.slice(2);
const j = JSON.parse(fs.readFileSync(src, 'utf8'));
let t = (j.data && j.data.text) || j.text;
if (!t) throw new Error('no text');
const R = (a, b) => { if (!t.includes(a)) throw new Error('missing: ' + a.slice(0, 90)); t = t.split(a).join(b); };

const css = `
/* ---- phone layout: same features as desktop, one column ---- */
@media (max-width: 899px) {
  .tm { border-radius: 14px; overflow: hidden; }
  .tm-scene { box-sizing: border-box; aspect-ratio: auto; container-type: normal; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) 84px; align-items: center; gap: 14px 12px; padding: calc(56.3% + 18px) 16px 92px;
    grid-template-areas: "kick kick" "title title" "dates dates" "days days" "switch switch" "hours ring" "secs secs" "people people" "sheet sheet";
    background:
      linear-gradient(rgba(246, 238, 221, 0.07) 1px, transparent 1px) 0 0 / 100% 48px,
      linear-gradient(90deg, rgba(246, 238, 221, 0.07) 1px, transparent 1px) 0 0 / 48px 100%,
      radial-gradient(120% 80% at 20% 0%, #135a50, #0c3f39 70%); }
  .tm.inv .tm-scene { background:
      linear-gradient(rgba(15, 79, 69, 0.08) 1px, transparent 1px) 0 0 / 100% 48px,
      linear-gradient(90deg, rgba(15, 79, 69, 0.08) 1px, transparent 1px) 0 0 / 48px 100%,
      radial-gradient(120% 80% at 20% 0%, #fbf4e6, #eadcc2 70%); }
  .tm-photo, .tm-photo-inv { inset: 0 0 auto 0 !important; width: 100%; height: auto; aspect-ratio: 1672 / 941; transform: none !important; animation: none !important; }
  .tm-light, .tm-sun, .tm-dust, .tm-lamp, .tm-dim { display: none !important; }
  .tm-scene::after { display: block; top: 0; bottom: auto; height: 0; padding-top: 56.3%; background: linear-gradient(180deg, rgba(12, 63, 57, 0) 55%, #0f4a43 100%); }
  .tm.inv .tm-scene::after { background: linear-gradient(180deg, rgba(251, 244, 230, 0) 55%, #f6ecd9 100%); }
  .tm-scene .tm-o { position: relative; left: auto !important; top: auto !important; width: auto; transform: none; z-index: 4; }
  .tm-spot, .tm-zoomout { display: none !important; }

  .tm-kicker { grid-area: kick; justify-self: center; display: flex !important; flex-wrap: wrap; justify-content: center; text-align: center; gap: 6px; font-size: 10px; letter-spacing: 0.16em; max-width: none !important; }
  .tm-kicker i { width: 7px; height: 7px; box-shadow: 0 0 0 3px rgba(95, 224, 166, 0.22); }
  .tm-frame { grid-area: title; justify-self: center; padding: 8px 20px 10px; }
  .tm-frame b { width: 8px; height: 8px; }
  .tm-frame b:nth-of-type(1) { left: -5px; top: -5px; } .tm-frame b:nth-of-type(2) { right: -5px; top: -5px; }
  .tm-frame b:nth-of-type(3) { left: -5px; bottom: -5px; } .tm-frame b:nth-of-type(4) { right: -5px; bottom: -5px; }
  .tm-title { font-size: 44px !important; }
  .tm-dates { grid-area: dates; justify-self: center; text-align: center; white-space: normal; font-size: 11px !important; }
  .tm-days { grid-area: days; display: block !important; justify-self: center; width: 100% !important; max-width: 280px; }
  .tm-switch { grid-area: switch; justify-self: center; gap: 10px; font-size: 11px !important; }
  .tm-toggle { width: 52px !important; height: 26px !important; --knob: 26px; }
  .tm-toggle::after { top: 3px !important; left: 3px !important; width: 20px !important; height: 20px !important; }
  .tm-toggle[aria-checked="false"] { --knob: 0px; }
  .tm-hours { grid-area: hours; }
  .tm-hours-n { font-size: 48px; }
  .tm-hours-n small { margin-left: 2px; }
  .tm-hours-l { margin-top: 4px; font-size: 11px; }
  .tm-ring { grid-area: ring; display: block !important; width: 84px !important; justify-self: end; }
  .tm-secs { grid-area: secs; display: grid !important; width: auto !important; gap: 10px; padding-top: 8px; }
  .tm-sec { padding: 13px 10px 10px; }
  .tm-sec::before { top: -9px; left: 8px; padding: 1px 6px; font-size: 9.5px; }
  .tm-sec-n { font-size: 24px; }
  .tm-sec-s { margin-top: 4px; font-size: 11px; }
  .tm-sec-bar { margin-top: 6px; height: 4px; }
  .tm-peoplerow { grid-area: people; display: grid !important; width: auto !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .tm-peoplerow .tm-people { display: contents !important; }
  .tm-team { grid-column: 1 / -1; }
  .tm-team button { gap: 10px; padding: 10px 12px; border-radius: 8px; }
  .tm-team button i { width: 26px; height: 26px; font-size: 12px; }
  .tm-team button b { font-size: 14px !important; }
  .tm-team button small { font-size: 11px; }
  .tm-person { padding: 10px 12px; border-radius: 8px; }
  .tm-person:hover { transform: translateY(-2px); }
  .tm-person-top { gap: 2px; }
  .tm-person-n { font-size: 14px !important; }
  .tm-person-h { font-size: 11px !important; }
  .tm-person-bar { margin-top: 6px; height: 5px; border-radius: 4px; }
  .tm-sheet { grid-area: sheet; display: block !important; width: auto !important; aspect-ratio: auto; transform: none !important; padding: 12px 14px; border-radius: 8px; }
  .tm-sheet:hover { transform: none !important; }
  .tm-sheet::before { top: -6px; height: 12px; }
  .tm-sheet b { font-size: 12px; }
  .tm-sheet span { margin-top: 4px; font-size: 11px; }
  .tm-sheet i { right: 12px; bottom: 50%; translate: 0 50%; font-size: 20px; }

  /* desk or blueprint, same switch as desktop */
  .bp { display: none; }
  .tm.bp-open .tm-scene { display: none; }
  .tm.bp-open .bp { display: grid; padding-top: 64px; padding-bottom: 92px; }
  .tm-back { display: inline-flex; position: fixed; top: 12px; left: 12px; }
  .tm-nav { display: flex; position: fixed; bottom: max(14px, env(safe-area-inset-bottom, 0px)); }
}
</style>`;
R('</style>', css);

/* on phones, each switch starts at the top of the view it opens */
R("document.querySelectorAll('#open-bp').forEach((b) => b.addEventListener('click', () => TM.openBp(true)));",
  "TM._openBp = TM.openBp;\nTM.openBp = (on) => { TM._openBp(on); if (window.matchMedia && window.matchMedia('(max-width: 899px)').matches) window.scrollTo(0, 0); };\ndocument.querySelectorAll('#open-bp').forEach((b) => b.addEventListener('click', () => TM.openBp(true)));");

fs.writeFileSync(out, JSON.stringify({ text: t }));
new Function(t.slice(t.indexOf('<script>') + 8, t.lastIndexOf('</script>')));
console.log('ok', t.length);
