/* Cedric — portfolio v3 : game console dashboard over a starry sky */
:root {
  color-scheme: dark;
  --sky: linear-gradient(180deg, #05060f 0%, #101938 55%, #2a1b4d 100%);
  --bg: #0b1026; --text: #eef2ff; --dim: #b4bddf; --panel: rgba(255,255,255,.065); --line: rgba(255,255,255,.14);
  --solid: #fff; --on-solid: #0b1026; --accent: #8ab4ff; --star: #ffffff;
}
:root[data-theme="light"] {
  color-scheme: light;
  --sky: linear-gradient(180deg, #dbe7ff 0%, #eef2ff 55%, #f6e9ff 100%);
  --bg: #eef2ff; --text: #111736; --dim: #444d75; --panel: rgba(255,255,255,.7); --line: rgba(17,23,54,.14);
  --solid: #111736; --on-solid: #fff; --accent: #2650c7; --star: #000000;
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; background: var(--bg); }
body { margin: 0; color: var(--text); font: 16px/1.65 'Outfit', system-ui, sans-serif; overflow-x: hidden; }
body::before { content: ""; position: fixed; inset: 0; z-index: -2; background: var(--sky); }
#stars { position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; }
a { color: var(--accent); }
button { font: inherit; color: inherit; cursor: pointer; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.wrap { max-width: 1160px; margin: 0 auto; padding: 0 32px; }
.section { padding-top: 72px; scroll-margin-top: 40px; }
h1, h2, h3 { line-height: 1.15; margin: 0; }
h2 { font-size: 15px; letter-spacing: .18em; text-transform: uppercase; color: var(--dim); margin-bottom: 22px; }
.skip-link { position: absolute; left: -9999px; }
.skip-link:focus { left: 12px; top: 12px; z-index: 50; background: var(--bg); padding: 8px 14px; }

/* top bar */
.topbar { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--bg) 72%, transparent); backdrop-filter: blur(14px); }
.topbar-inner { max-width: 1160px; margin: 0 auto; padding: 0 32px; height: 66px; display: flex; align-items: center; gap: 14px; }
.nav { display: flex; gap: 28px; margin-right: auto; }
.nav a { color: var(--dim); text-decoration: none; font-weight: 500; }
.nav a:hover { color: var(--text); }
.theme-toggle, .cv-btn { border: 0; border-radius: 40px; padding: 8px 16px; background: var(--panel); font-size: 14px; white-space: nowrap; }
.cv-btn { background: var(--solid); color: var(--on-solid); font-weight: 700; }
.theme-toggle { display: inline-flex; gap: 6px; }
.cv-menu { position: relative; }
.cv-list { position: absolute; right: 0; top: calc(100% + 8px); min-width: 100%; margin: 0; padding: 6px; list-style: none; background: var(--bg); border: 1px solid var(--line); border-radius: 14px; }
.cv-list a { display: block; padding: 6px 14px; color: var(--text); text-decoration: none; border-radius: 8px; }
.cv-list a:hover { background: var(--panel); }

/* buttons */
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
.btn { display: inline-block; padding: 12px 28px; border-radius: 40px; background: var(--panel); border: 1px solid var(--line); color: var(--text); text-decoration: none; font-weight: 700; transition: transform .2s; }
.btn:hover { transform: translateY(-2px); }
.btn.primary { background: var(--solid); border-color: var(--solid); color: var(--on-solid); }

/* hero */
.hero { padding-top: 56px; }
.avatar-btn { border: 0; padding: 0; border-radius: 28px; background: var(--panel); line-height: 0; cursor: zoom-in; }
.avatar-btn img { width: 96px; height: 96px; border-radius: 28px; object-fit: cover; object-position: center 25%; }
.status { display: flex; align-items: center; gap: 8px; margin: 22px 0 6px; color: var(--dim); font-weight: 500; }
.status span { width: 9px; height: 9px; border-radius: 50%; background: #34d399; box-shadow: 0 0 10px #34d399; }
h1 { font-size: clamp(2.6rem, 7vw, 4.6rem); font-weight: 800; }
.lead { font-size: 1.2rem; color: var(--dim); max-width: 36em; margin: 14px 0 0; }

/* library */
.section-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }
.section-head h2 { margin: 0; }
.filters { display: flex; flex-wrap: wrap; gap: 6px; }
.filters button { border: 1px solid var(--line); border-radius: 40px; background: transparent; padding: 5px 16px; font-size: 14px; }
.filters [aria-pressed="true"] { background: var(--solid); color: var(--on-solid); }
.game, .card { background: var(--panel); border: 1px solid var(--line); border-radius: 22px; padding: 28px; }
.game { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px; margin-top: 18px; }
.game.no-gallery { grid-template-columns: 1fr; }
.game h3 { font-size: 2rem; margin-bottom: 12px; }
.eyebrow { margin: 0 0 4px; color: var(--accent); font-size: 14px; font-weight: 500; }
.note { color: var(--dim); font-size: 14px; }
.tags, .chips { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 16px 0 0; list-style: none; }
.tags .tag, .chips li { display: inline-flex; align-items: center; gap: 7px; padding: 4px 13px; border-radius: 40px; border: 1px solid var(--line); background: var(--panel); font-size: 14px; }
.tag-logo { width: 14px; height: 14px; }

/* gallery */
.gallery { min-width: 0; }
.pg-stage { position: relative; aspect-ratio: 16 / 10; border-radius: 14px; overflow: hidden; background: rgba(0,0,0,.35); }
.pg-main { width: 100%; height: 100%; object-fit: contain; cursor: zoom-in; color: #fff; }
.pg-nav, .pg-expand, .close { position: absolute; width: 40px; height: 40px; border-radius: 50%; border: 0; background: rgba(5,8,22,.75); color: #fff; font-size: 20px; }
.pg-prev { left: 10px; top: calc(50% - 20px); } .pg-next { right: 10px; top: calc(50% - 20px); }
.pg-expand { right: 10px; bottom: 10px; }
.pg-info { display: flex; justify-content: space-between; gap: 12px; margin: 10px 0; color: var(--dim); font-size: 14px; }
.pg-count { white-space: nowrap; }
.pg-thumbs { position: relative; display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; }
.pg-thumb { flex: 0 0 76px; height: 50px; padding: 0; border: 2px solid transparent; border-radius: 8px; overflow: hidden; background: var(--panel); opacity: .6; }
.pg-thumb.active { border-color: var(--solid); opacity: 1; }
.pg-thumb img { width: 100%; height: 100%; object-fit: cover; font-size: 9px; }

/* profile + messages */
.card h3 { font-size: 1.05rem; }
.big { font-size: 1.5rem; line-height: 1.35; font-weight: 500; margin-top: 0; }
.contact { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.contact-links { display: grid; gap: 10px; align-content: center; min-width: 0; }
.contact-row { display: grid; grid-template-columns: 72px minmax(0,1fr) auto; gap: 10px; padding: 12px 16px; border: 1px solid var(--line); border-radius: 14px; color: var(--text); text-decoration: none; overflow-wrap: anywhere; }
.contact-row:hover { background: var(--panel); }
.contact-key { color: var(--accent); }
.footer { padding-top: 56px; padding-bottom: 32px; color: var(--dim); font-size: 14px; }

/* dialogs */
.modal { width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; border: 0; padding: 0; background: transparent; color: #fff; }
.modal[open] { display: grid; place-items: center; }
.modal::backdrop { background: rgba(3,5,16,.93); }
.modal img { max-width: 90vw; max-height: 80vh; border-radius: 12px; }
.modal figure { margin: 0; text-align: center; }
.close { top: 16px; right: 16px; }
html:has(.modal[open]) { overflow: hidden; }

@media (max-width: 860px) {
  .game, .contact { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 620px) {
  .wrap { padding-left: 18px; padding-right: 18px; }
  .topbar-inner { flex-wrap: wrap; height: auto; padding: 10px 18px; row-gap: 8px; justify-content: flex-end; }
  .nav { order: 3; width: 100%; justify-content: space-between; gap: 8px; font-size: 14px; }
  .tt-label { display: none; }
  .game, .card { padding: 18px; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } * { transition: none !important; } }

/* ============================================================
   Effets et animations
   ============================================================ */
@media (prefers-reduced-motion: no-preference) {
  /* nébuleuses qui dérivent */
  body::after {
    content: ""; position: fixed; inset: -20%; z-index: -2; pointer-events: none;
    background: radial-gradient(35% 30% at 78% 25%, rgba(124,92,255,.28), transparent 70%),
                radial-gradient(30% 28% at 18% 72%, rgba(34,190,255,.22), transparent 70%);
    animation: nebula 18s ease-in-out infinite alternate;
  }
  @keyframes nebula { to { transform: translate(6%, -5%) scale(1.12); } }

  /* entrée en scène de l'accueil */
  .hero > * { animation: rise .8s cubic-bezier(.2,.8,.2,1) backwards; }
  .hero > :nth-child(2) { animation-delay: .1s; }
  .hero > :nth-child(3) { animation-delay: .2s; }
  .hero > :nth-child(4) { animation-delay: .32s; }
  .hero > :nth-child(5) { animation-delay: .44s; }
  @keyframes rise { from { opacity: 0; transform: translateY(28px); } }

  /* nom en dégradé animé */
  .hero h1 {
    width: fit-content; max-width: 100%;
    background: linear-gradient(100deg, var(--text) 35%, #8ab4ff 45%, #d08cff 55%, var(--text) 65%);
    background-size: 280% 100%; -webkit-background-clip: text; background-clip: text; color: transparent;
    animation: rise .8s .2s backwards, shine 6s linear infinite;
  }
  @keyframes shine { from { background-position: 100% 0; } to { background-position: 0 0; } }

  /* photo flottante avec halo, point « open to work » qui pulse */
  .hero .avatar-btn { animation: rise .8s backwards, float 5s 1s ease-in-out infinite, halo 3s ease-in-out infinite; }
  @keyframes float { 50% { translate: 0 -8px; } }
  @keyframes halo { 0%, 100% { box-shadow: 0 0 0 3px rgba(138,180,255,.5), 0 0 16px rgba(138,180,255,.3); } 50% { box-shadow: 0 0 0 4px rgba(208,140,255,.8), 0 0 34px rgba(208,140,255,.6); } }
  .status span { animation: pulse 2s ease-out infinite; }
  @keyframes pulse { from { box-shadow: 0 0 0 0 rgba(52,211,153,.7); } to { box-shadow: 0 0 0 12px rgba(52,211,153,0); } }

  /* reflet sur les boutons */
  .btn { position: relative; overflow: hidden; }
  .btn::after { content: ""; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 30%, rgba(138,180,255,.45) 50%, transparent 70%); transform: translateX(-120%); transition: transform .6s; }
  .btn:hover::after { transform: translateX(120%); }

  /* soulignement de la navigation */
  .nav a { background: linear-gradient(90deg, #8ab4ff, #d08cff) 0 100% / 0 2px no-repeat; transition: background-size .3s, color .3s; }
  .nav a:hover { background-size: 100% 2px; }

  /* apparition au défilement */
  .reveal { opacity: 0; translate: 0 32px; transition: opacity .7s, translate .7s cubic-bezier(.2,.8,.2,1); }
  .reveal.in { opacity: 1; translate: 0 0; }

  /* fiche projet et image qui changent en douceur */
  .pg-main { animation: fade .5s; }
  @keyframes fade { from { opacity: 0; } }
  .tags .tag, .chips li { transition: transform .2s, border-color .2s; }
  .tags .tag:hover, .chips li:hover { transform: translateY(-3px); border-color: var(--accent); }
  .card { transition: opacity .7s, translate .7s, border-color .3s, box-shadow .3s; }
  .card:hover { border-color: var(--accent); box-shadow: 0 16px 44px rgba(124,92,255,.22); }
  .modal[open] img { animation: pop .35s cubic-bezier(.2,.9,.3,1.2); }
  @keyframes pop { from { opacity: 0; transform: scale(.85); } }
}


.progress { position: absolute; left: 0; bottom: 0; width: 100%; height: 3px; transform-origin: 0 50%; transform: scaleX(0); background: linear-gradient(90deg, #8ab4ff, #d08cff); }

/* ---------- bandeau technologies (comme le 1er design) ---------- */
.marquee { overflow: hidden; margin-top: 48px; padding: 18px 0; border-block: 1px solid var(--line); -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.marquee + .section { padding-top: 48px; }
.marquee-track { display: flex; width: max-content; animation: marquee 38s linear infinite; }
.marquee:hover .marquee-track { animation-play-state: paused; }
.marquee-item { display: inline-flex; align-items: center; gap: 10px; margin-right: 14px; padding: 8px 18px 8px 14px; border-radius: 40px; border: 1px solid var(--line); background: var(--panel); color: var(--dim); font-size: 14px; white-space: nowrap; transition: color .2s, border-color .2s; }
.marquee-item:hover { color: var(--text); border-color: var(--accent); }
.mi-logo { width: 18px; height: 18px; flex: none; object-fit: contain; }
.mi-oauth { color: var(--accent); }
.mi-invert { filter: invert(1) brightness(1.6); }
:root[data-theme="light"] .mi-invert { filter: none; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; row-gap: 10px; } }

/* liste des projets */
.game + .game { margin-top: 28px; }