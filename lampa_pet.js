/* Lampa Pet plugin v1.12.0 | https://github.com/<your-account>/lampa-pet */
(function () {

  var LAMPA_PET_VERSION = "1.12.0";

  var css = "/* ===== Слой питомца ===== */\n.lpet-layer {\n  position: fixed;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 18; /* над контентом (10) и шапкой (15), под настройками (20), модалками (50), плеером (50) */\n  overflow: hidden;\n}\n.lpet-layer--trailer { z-index: 52; } /* «смотрим трейлер вместе» — над плеером */\n.lpet-fx-layer { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }\n.lpet-actor {\n  position: absolute;\n  left: 0;\n  top: 0;\n  will-change: transform;\n  pointer-events: none;\n}\n.lpet-actor--pointer .lpet-actor__canvas { pointer-events: auto; cursor: pointer; }\n.lpet-actor__inner { transform-origin: 47.9% 100%; -webkit-transform-origin: 47.9% 100%; }\n.lpet-actor__canvas {\n  display: block;\n  image-rendering: pixelated;\n  image-rendering: -moz-crisp-edges;\n  image-rendering: crisp-edges;\n  filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 0.25));\n}\n.lpet-actor--glow .lpet-actor__canvas { animation: lpetGlow 0.35s ease-in-out infinite alternate; -webkit-animation: lpetGlow 0.35s ease-in-out infinite alternate; }\n@keyframes lpetGlow { from { filter: brightness(1) drop-shadow(0 0 2px #fff6b0); } to { filter: brightness(1.6) drop-shadow(0 0 14px #ffe066); } }\n@-webkit-keyframes lpetGlow { from { -webkit-filter: brightness(1); } to { -webkit-filter: brightness(1.6); } }\n\n/* ===== Эффекты ===== */\n.lpet-fx { position: absolute; image-rendering: pixelated; pointer-events: none; }\n.lpet-fx--float { animation: lpetFloat 1.6s ease-out forwards; -webkit-animation: lpetFloat 1.6s ease-out forwards; }\n.lpet-fx--zzz { animation: lpetZzz 2.2s ease-out forwards; -webkit-animation: lpetZzz 2.2s ease-out forwards; }\n.lpet-fx--drop { animation: lpetDrop 0.9s ease-in forwards; -webkit-animation: lpetDrop 0.9s ease-in forwards; }\n.lpet-fx--flash { animation: lpetFlash 0.35s ease-out forwards; -webkit-animation: lpetFlash 0.35s ease-out forwards; }\n.lpet-fx--orbit { animation: lpetOrbit 1.6s linear forwards; -webkit-animation: lpetOrbit 1.6s linear forwards; }\n.lpet-fx--hover { animation: lpetHover 4.2s ease-in-out forwards; -webkit-animation: lpetHover 4.2s ease-in-out forwards; }\n.lpet-fx--prop { animation: lpetPropIn 0.25s ease-out; -webkit-animation: lpetPropIn 0.25s ease-out; }\n.lpet-loot { animation: lpetLoot 2.6s ease-out forwards; -webkit-animation: lpetLoot 2.6s ease-out forwards; }\n.lpet-drop { animation: lpetPropIn 0.3s ease-out, lpetFadeLate 3.5s linear forwards; }\n.lpet-portal { animation: lpetPortal 0.6s linear infinite; -webkit-animation: lpetPortal 0.6s linear infinite; }\n.lpet-laser { animation: lpetBlink 0.3s steps(2) infinite; }\n@keyframes lpetFloat { 0% { transform: translate(0, 0) scale(0.6); opacity: 0; } 15% { opacity: 1; transform: translate(0, -8px) scale(1); } 100% { transform: translate(6px, -70px) scale(1); opacity: 0; } }\n@-webkit-keyframes lpetFloat { 0% { -webkit-transform: translate(0, 0); opacity: 0; } 15% { opacity: 1; } 100% { -webkit-transform: translate(6px, -70px); opacity: 0; } }\n@keyframes lpetZzz { 0% { transform: translate(0, 0) scale(0.5); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(28px, -60px) scale(1.2); opacity: 0; } }\n@-webkit-keyframes lpetZzz { 0% { -webkit-transform: translate(0, 0); opacity: 0; } 20% { opacity: 1; } 100% { -webkit-transform: translate(28px, -60px); opacity: 0; } }\n@keyframes lpetDrop { 0% { transform: translate(0, 0); opacity: 1; } 100% { transform: translate(0, 30px); opacity: 0; } }\n@-webkit-keyframes lpetDrop { 0% { -webkit-transform: translate(0, 0); opacity: 1; } 100% { -webkit-transform: translate(0, 30px); opacity: 0; } }\n@keyframes lpetFlash { 0% { transform: scale(0.4); opacity: 1; } 100% { transform: scale(1.6); opacity: 0; } }\n@-webkit-keyframes lpetFlash { 0% { -webkit-transform: scale(0.4); opacity: 1; } 100% { -webkit-transform: scale(1.6); opacity: 0; } }\n@keyframes lpetOrbit { 0% { transform: rotate(0deg) translate(18px) rotate(0deg); opacity: 1; } 100% { transform: rotate(720deg) translate(18px) rotate(-720deg); opacity: 0; } }\n@-webkit-keyframes lpetOrbit { 0% { -webkit-transform: rotate(0deg) translate(18px); opacity: 1; } 100% { -webkit-transform: rotate(720deg) translate(18px); opacity: 0; } }\n@keyframes lpetHover { 0%, 100% { transform: translate(0, 0); opacity: 0.9; } 50% { transform: translate(6px, -4px); } 95% { opacity: 0.9; } 100% { opacity: 0; } }\n@-webkit-keyframes lpetHover { 0%, 100% { -webkit-transform: translate(0, 0); } 50% { -webkit-transform: translate(6px, -4px); } }\n@keyframes lpetPropIn { 0% { transform: scale(0); } 70% { transform: scale(1.2); } 100% { transform: scale(1); } }\n@-webkit-keyframes lpetPropIn { 0% { -webkit-transform: scale(0); } 100% { -webkit-transform: scale(1); } }\n@keyframes lpetLoot { 0% { transform: translate(0, 20px) scale(0); opacity: 0; } 15% { transform: translate(0, 0) scale(1.2); opacity: 1; } 25% { transform: scale(1); } 85% { opacity: 1; } 100% { transform: translate(0, -20px); opacity: 0; } }\n@-webkit-keyframes lpetLoot { 0% { -webkit-transform: scale(0); opacity: 0; } 15% { -webkit-transform: scale(1.2); opacity: 1; } 100% { -webkit-transform: translate(0, -20px); opacity: 0; } }\n@keyframes lpetFadeLate { 0%, 80% { opacity: 1; } 100% { opacity: 0; } }\n@keyframes lpetPortal { 0% { transform: rotate(0deg) scale(1, 1.25); } 100% { transform: rotate(360deg) scale(1, 1.25); } }\n@-webkit-keyframes lpetPortal { 0% { -webkit-transform: rotate(0deg); } 100% { -webkit-transform: rotate(360deg); } }\n@keyframes lpetBlink { 0% { opacity: 1; } 100% { opacity: 0.4; } }\n\n.lpet-bubble {\n  position: absolute;\n  transform: translate(-50%, -100%);\n  -webkit-transform: translate(-50%, -100%);\n  background: #fffdf6;\n  border: 3px solid #1d1a26;\n  padding: 4px 6px;\n  box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.35);\n  animation: lpetPropIn 0.2s ease-out;\n  image-rendering: pixelated;\n  line-height: 0;\n}\n.lpet-bubble:after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  bottom: -9px;\n  margin-left: -4px;\n  border: 4px solid transparent;\n  border-top-color: #1d1a26;\n  border-width: 6px 4px 0 4px;\n}\n.lpet-bubble img { image-rendering: pixelated; }\n.lpet-label {\n  position: absolute;\n  transform: translate(-50%, -100%);\n  -webkit-transform: translate(-50%, -100%);\n  white-space: nowrap;\n  font: bold 1.05em/1.2 sans-serif;\n  color: #fff;\n  background: rgba(29, 26, 38, 0.88);\n  border: 2px solid #ffd23d;\n  border-radius: 0.4em;\n  padding: 0.2em 0.6em;\n  text-shadow: 0 2px 0 #000;\n  animation: lpetLabel 2.6s ease-out forwards;\n  -webkit-animation: lpetLabel 2.6s ease-out forwards;\n}\n.lpet-label--big { font-size: 1.4em; border-color: #ff6fae; }\n.lpet-label--food { border-color: #ff9f43; }\n.lpet-label--loot { font-size: 0.9em; border-color: #4fa3ff; }\n@keyframes lpetLabel { 0% { opacity: 0; margin-top: 10px; } 10% { opacity: 1; margin-top: 0; } 85% { opacity: 1; } 100% { opacity: 0; margin-top: -16px; } }\n@-webkit-keyframes lpetLabel { 0% { opacity: 0; } 10% { opacity: 1; } 85% { opacity: 1; } 100% { opacity: 0; } }\n\n/* Взаимодействие с интерфейсом Lampa — только кратковременные визуальные эффекты */\n.lpet-scratch {\n  position: absolute;\n  z-index: 3;\n  width: 26%;\n  height: auto;\n  pointer-events: none;\n  image-rendering: pixelated;\n  opacity: 0.85;\n  transition: opacity 3s;\n}\n.lpet-scratch--fade { opacity: 0; }\n.lpet-wobble { animation: lpetWobble 0.7s ease-in-out; -webkit-animation: lpetWobble 0.7s ease-in-out; display: inline-block; }\n@keyframes lpetWobble { 0%, 100% { transform: rotate(0deg); } 20% { transform: rotate(-3deg) translateY(-3px); } 40% { transform: rotate(3deg); } 60% { transform: rotate(-2deg) translateY(-2px); } 80% { transform: rotate(1deg); } }\n@-webkit-keyframes lpetWobble { 0%, 100% { -webkit-transform: rotate(0deg); } 30% { -webkit-transform: rotate(-3deg); } 60% { -webkit-transform: rotate(3deg); } }\n.lpet-nudge-r { animation: lpetNudgeR 0.7s ease-out; -webkit-animation: lpetNudgeR 0.7s ease-out; }\n.lpet-nudge-l { animation: lpetNudgeL 0.7s ease-out; -webkit-animation: lpetNudgeL 0.7s ease-out; }\n@keyframes lpetNudgeR { 0%, 100% { margin-left: 0; } 30% { margin-left: 14px; } 60% { margin-left: 6px; } }\n@keyframes lpetNudgeL { 0%, 100% { margin-left: 0; } 30% { margin-left: -14px; } 60% { margin-left: -6px; } }\n@-webkit-keyframes lpetNudgeR { 0%, 100% { margin-left: 0; } 30% { margin-left: 14px; } }\n@-webkit-keyframes lpetNudgeL { 0%, 100% { margin-left: 0; } 30% { margin-left: -14px; } }\n.lpet-hit { animation: lpetHit 0.3s ease-out; -webkit-animation: lpetHit 0.3s ease-out; }\n@keyframes lpetHit { 0%, 100% { filter: none; } 30% { filter: brightness(1.8) saturate(0.4); } }\n@-webkit-keyframes lpetHit { 0%, 100% { -webkit-filter: none; } 30% { -webkit-filter: brightness(1.8); } }\n.lpet-zap { animation: lpetZap 0.5s ease-out; -webkit-animation: lpetZap 0.5s ease-out; }\n@keyframes lpetZap { 0%, 100% { filter: none; } 30% { filter: hue-rotate(120deg) brightness(1.5); } }\n@-webkit-keyframes lpetZap { 0%, 100% { -webkit-filter: none; } 30% { -webkit-filter: hue-rotate(120deg); } }\n\n/* ===== Меню Lampa Pet ===== */\n.lpet-menu { display: flex; display: -webkit-box; display: -webkit-flex; height: 100%; color: #fff; font-family: inherit; }\n.lpet-menu__tabs {\n  width: 17em;\n  flex-shrink: 0;\n  -webkit-flex-shrink: 0;\n  padding: 1em 1em 1em 1.5em;\n  box-sizing: border-box;\n}\n.lpet-menu__content { flex: 1; -webkit-box-flex: 1; -webkit-flex: 1; min-width: 0; position: relative; }\n.lpet-menu__body { padding: 1em 2em 4em 1em; }\n.lpet-menu__logo { display: flex; display: -webkit-flex; align-items: center; -webkit-align-items: center; font-size: 1.5em; font-weight: bold; margin-bottom: 0.8em; }\n.lpet-menu__logo img { margin-right: 0.4em; }\n.lpet-tab {\n  display: flex;\n  display: -webkit-flex;\n  align-items: center;\n  -webkit-align-items: center;\n  padding: 0.7em 0.9em;\n  margin-bottom: 0.35em;\n  border-radius: 0.6em;\n  border: 2px solid transparent;\n  background: rgba(255, 255, 255, 0.04);\n  font-size: 1.1em;\n}\n.lpet-tab img { margin-right: 0.7em; image-rendering: pixelated; }\n.lpet-tab--active { background: rgba(255, 210, 61, 0.14); border-color: rgba(255, 210, 61, 0.45); }\n.lpet-tab.focus, .lpet-btn.focus, .lpet-tile.focus, .lpet-set.focus, .lpet-ach.focus, .lpet-list__item.focus {\n  background: #ffd23d !important;\n  color: #1d1a26 !important;\n  border-color: #fff !important;\n  box-shadow: 0 0 0 3px rgba(255, 210, 61, 0.35), 4px 4px 0 rgba(0, 0, 0, 0.4);\n}\n.lpet-section { margin: 1.4em 0 0.6em; }\n.lpet-section__title {\n  font-size: 1.3em;\n  font-weight: bold;\n  display: inline-block;\n  background: #ffd23d;\n  color: #1d1a26;\n  padding: 0.15em 0.7em;\n  border-radius: 0.4em;\n  box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.4);\n  margin-bottom: 0.7em;\n}\n.lpet-hero { display: flex; display: -webkit-flex; align-items: flex-start; -webkit-align-items: flex-start; background: rgba(255, 255, 255, 0.05); border: 2px solid rgba(155, 107, 255, 0.5); border-radius: 1em; padding: 1em; box-shadow: 0 0 24px rgba(155, 107, 255, 0.2) inset; }\n.lpet-hero__pic { flex-shrink: 0; -webkit-flex-shrink: 0; background: radial-gradient(circle at 50% 70%, rgba(255, 210, 61, 0.18), transparent 70%); border-radius: 1em; margin-right: 1.4em; }\n.lpet-portrait canvas, .lpet-thumb canvas, .lpet-tile__pic canvas, .lpet-modal__pic canvas { image-rendering: pixelated; display: block; }\n.lpet-hero__info { flex: 1; -webkit-flex: 1; min-width: 0; }\n.lpet-hero__name { font-size: 2em; font-weight: bold; margin-bottom: 0.15em; }\n.lpet-hero__sub { opacity: 0.75; margin-bottom: 0.8em; font-size: 1.05em; }\n.lpet-sex { color: #6aa8ff; }\n.lpet-sex--m { color: #4aa8ff; }\n.lpet-sex--f { color: #ff6fae; }\n.lpet-menu__ver { margin: -0.6em 0 0.6em; opacity: 0.55; font-size: 0.85em; }\n.lpet-rarity { font-size: 0.45em; vertical-align: middle; border: 2px solid; border-radius: 0.4em; padding: 0.1em 0.5em; text-transform: uppercase; letter-spacing: 0.05em; }\n.lpet-kv { display: grid; grid-template-columns: auto 1fr; grid-gap: 0.25em 1em; margin-bottom: 0.8em; font-size: 1.02em; }\n.lpet-kv__k { opacity: 0.6; }\n.lpet-kv__v { font-weight: 500; }\n.lpet-dim { opacity: 0.55; font-weight: normal; }\n.lpet-bars { display: grid; grid-template-columns: 1fr 1fr; grid-gap: 0.6em 1.6em; }\n.lpet-bars--3 { grid-template-columns: 1fr 1fr 1fr; }\n.lpet-bar { margin-bottom: 0.3em; }\n.lpet-bar__head { display: flex; display: -webkit-flex; justify-content: space-between; -webkit-justify-content: space-between; font-size: 0.95em; margin-bottom: 0.25em; }\n.lpet-bar__track { height: 0.75em; background: rgba(0, 0, 0, 0.45); border: 2px solid rgba(255, 255, 255, 0.25); border-radius: 0.2em; overflow: hidden; }\n.lpet-bar__fill { height: 100%; background-image: linear-gradient(90deg, rgba(255, 255, 255, 0.25) 50%, transparent 50%); background-size: 8px 8px; }\n.lpet-row { display: flex; display: -webkit-flex; flex-wrap: wrap; -webkit-flex-wrap: wrap; margin: 0 -0.3em; }\n.lpet-btn {\n  display: flex;\n  display: -webkit-flex;\n  align-items: center;\n  -webkit-align-items: center;\n  margin: 0.3em;\n  padding: 0.65em 1.1em;\n  border-radius: 0.6em;\n  background: rgba(255, 255, 255, 0.08);\n  border: 2px solid rgba(255, 255, 255, 0.15);\n  font-size: 1.05em;\n}\n.lpet-btn img { margin-right: 0.5em; image-rendering: pixelated; }\n.lpet-btn--accent { background: rgba(255, 159, 67, 0.22); border-color: rgba(255, 159, 67, 0.6); }\n.lpet-btn--active { background: rgba(155, 107, 255, 0.35); border-color: #9b6bff; }\n.lpet-note { opacity: 0.8; margin: 0.4em 0; line-height: 1.45; font-size: 1em; }\n.lpet-note--grid { display: grid; grid-template-columns: 1fr 1fr 1fr; grid-gap: 0.2em 1em; }\n.lpet-list__item { padding: 0.45em 0.7em; border-radius: 0.4em; border: 2px solid transparent; margin-bottom: 0.15em; background: rgba(255, 255, 255, 0.03); }\n.lpet-grid { display: flex; display: -webkit-flex; flex-wrap: wrap; -webkit-flex-wrap: wrap; margin: 0.6em -0.35em; }\n.lpet-tile {\n  position: relative;\n  width: 10.5em;\n  margin: 0.35em;\n  padding: 0.5em;\n  box-sizing: border-box;\n  border-radius: 0.7em;\n  border: 3px solid;\n  background: rgba(255, 255, 255, 0.05);\n  text-align: center;\n}\n.lpet-tile--small { width: 9em; }\n.lpet-tile--pet { width: 12.5em; }\n.lpet-tile--on { background: rgba(95, 211, 138, 0.16); }\n.lpet-tile--locked { opacity: 0.55; }\n.lpet-tile__pic { min-height: 5.5em; display: flex; display: -webkit-flex; align-items: center; -webkit-align-items: center; justify-content: center; -webkit-justify-content: center; }\n.lpet-tile__pic img { image-rendering: pixelated; }\n.lpet-tile__name { font-weight: bold; font-size: 0.95em; margin-top: 0.3em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lpet-tile__rar { font-size: 0.78em; opacity: 0.85; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lpet-tile__badge { position: absolute; right: 0.4em; top: 0.3em; background: #5fd38a; color: #1d1a26; font-weight: bold; border-radius: 50%; width: 1.4em; height: 1.4em; line-height: 1.4em; }\n.lpet-wardrobe { display: flex; display: -webkit-flex; align-items: flex-start; -webkit-align-items: flex-start; }\n.lpet-wardrobe__preview { flex-shrink: 0; -webkit-flex-shrink: 0; margin-right: 1.5em; text-align: center; background: rgba(255, 255, 255, 0.05); border: 2px solid rgba(155, 107, 255, 0.45); border-radius: 1em; padding: 0.5em; width: 18em; box-sizing: border-box; }\n.lpet-wardrobe__preview canvas { margin: 0 auto; }\n.lpet-wardrobe__name { font-size: 0.95em; min-height: 2.6em; opacity: 0.9; }\n.lpet-wardrobe__right { flex: 1; -webkit-flex: 1; }\n.lpet-chip { display: inline-flex; display: -webkit-inline-flex; align-items: center; -webkit-align-items: center; background: rgba(255, 255, 255, 0.07); border-radius: 0.5em; padding: 0.3em 0.7em; margin: 0.25em; }\n.lpet-chip img { margin-right: 0.4em; image-rendering: pixelated; }\n.lpet-row--wrap { flex-wrap: wrap; }\n.lpet-ach { display: flex; display: -webkit-flex; align-items: center; -webkit-align-items: center; padding: 0.7em 1em; margin-bottom: 0.5em; border-radius: 0.7em; background: rgba(255, 255, 255, 0.05); border: 2px solid rgba(255, 255, 255, 0.1); }\n.lpet-ach--done { border-color: rgba(95, 211, 138, 0.55); background: rgba(95, 211, 138, 0.08); }\n.lpet-ach__icon { margin-right: 1em; }\n.lpet-ach__icon img { image-rendering: pixelated; }\n.lpet-ach__mid { flex: 1; -webkit-flex: 1; min-width: 0; }\n.lpet-ach__name { font-weight: bold; font-size: 1.1em; }\n.lpet-ach__desc { opacity: 0.7; font-size: 0.92em; margin-bottom: 0.2em; }\n.lpet-ach__reward { width: 11em; text-align: right; font-size: 0.9em; opacity: 0.85; margin-left: 1em; }\n.lpet-settings { max-width: 52em; }\n.lpet-set { display: flex; display: -webkit-flex; align-items: center; -webkit-align-items: center; justify-content: space-between; -webkit-justify-content: space-between; padding: 0.75em 1em; margin-bottom: 0.35em; border-radius: 0.6em; background: rgba(255, 255, 255, 0.05); border: 2px solid transparent; }\n.lpet-set__name { font-size: 1.1em; }\n.lpet-set__descr { font-size: 0.85em; opacity: 0.6; margin-top: 0.15em; }\n.lpet-set__v { font-weight: bold; margin-left: 1em; white-space: nowrap; max-width: 18em; overflow: hidden; text-overflow: ellipsis; }\n.lpet-empty { padding: 2em; opacity: 0.7; }\n.lpet-modal { text-align: center; }\n.lpet-modal__pic { display: inline-block; margin-bottom: 1em; }\n.lpet-modal .lpet-kv { text-align: left; }\n.lpet-code { font-family: monospace; font-size: 1.1em; word-break: break-all; background: rgba(0, 0, 0, 0.35); border: 2px dashed #ffd23d; padding: 0.8em; border-radius: 0.5em; margin-bottom: 0.8em; user-select: text; -webkit-user-select: text; }\n.lpet-code--short { font-size: 3em; letter-spacing: 0.25em; font-weight: bold; }\n.lpet-export { width: 100%; height: 12em; background: rgba(0, 0, 0, 0.4); color: #fff; border: 1px solid rgba(255, 255, 255, 0.2); font-family: monospace; font-size: 0.8em; }\n.lpet-menu-icon img, .lpet-head-icon img { image-rendering: pixelated; }\n.lpet-head-icon { display: flex; display: -webkit-flex; align-items: center; -webkit-align-items: center; justify-content: center; -webkit-justify-content: center; }\n\n@media screen and (max-width: 767px) {\n  .lpet-menu { display: block; }\n  .lpet-menu__tabs { width: auto; display: flex; display: -webkit-flex; flex-wrap: wrap; -webkit-flex-wrap: wrap; padding: 0.5em; }\n  .lpet-menu__logo { width: 100%; }\n  .lpet-tab { margin-right: 0.3em; }\n  .lpet-hero, .lpet-wardrobe { display: block; }\n  .lpet-hero__pic { margin: 0 0 1em; }\n  .lpet-bars, .lpet-bars--3, .lpet-note--grid { grid-template-columns: 1fr; }\n  .lpet-wardrobe__preview { width: auto; margin: 0 0 1em; }\n  .lpet-hero__pic canvas, .lpet-wardrobe__preview canvas { max-width: 100%; height: auto; }\n}\n\n/* «В зубах»: визуальная копия элемента; сам элемент Lampa остаётся на месте полупрозрачным */\n.lpet-ghost, .lpet-stolen { visibility: hidden !important; }\n.lpet-carry {\n  position: absolute;\n  left: 0;\n  top: 0;\n  pointer-events: none;\n  transform-origin: 50% 50%;\n  -webkit-transform-origin: 50% 50%;\n  overflow: visible;\n  filter: drop-shadow(0 2px 0 rgba(0, 0, 0, 0.45));\n}\n.lpet-carry > * { width: 100% !important; height: 100% !important; box-sizing: border-box; pointer-events: none; }\n.lpet-carry svg { width: 100%; height: 100%; }\n.lpet-carry--return { transition: transform 0.42s ease-in-out, -webkit-transform 0.42s ease-in-out; }\n.lpet-carry--drop { transition: transform 0.65s ease-in, opacity 0.65s ease-in, -webkit-transform 0.65s ease-in; opacity: 0; }\n\n/* ===== Домик питомца, лазер, буквы, клочки ===== */\n.lpet-layer--over { z-index: 21; } /* над экраном «Расширения» (20), под модалками (50) */\n.lpet-house { position: absolute; right: 1.2em; bottom: 0.3em; width: 54px; height: 54px; image-rendering: pixelated; filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 0.45)); }\n.lpet-house svg { display: block; }\n.lpet-house__badge { position: absolute; right: -0.5em; top: -0.4em; min-width: 1.3em; padding: 0 0.3em; height: 1.3em; line-height: 1.3em; border-radius: 0.7em; background: #ff5a4f; color: #fff; font: bold 0.85em/1.3em sans-serif; text-align: center; box-shadow: 0 2px 0 #000; }\n.lpet-letter { position: absolute; font: bold 1.6em/1 sans-serif; color: #ffd23d; text-shadow: 0 2px 0 #000; transform: translate(0, 0); -webkit-transform: translate(0, 0); pointer-events: none; }\n.lpet-letter--eat { color: #ff6f6f; }\n.lpet-laser { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; border-radius: 50%; background: radial-gradient(circle, #fff 0 25%, #ff2a2a 45%, rgba(255, 0, 0, 0.35) 70%, transparent 72%); box-shadow: 0 0 18px 8px rgba(255, 30, 30, 0.7); transition: transform 0.18s ease-out, -webkit-transform 0.18s ease-out; }\n.lpet-shred { position: absolute; width: 7px; height: 9px; box-shadow: 0 1px 0 rgba(0, 0, 0, 0.4); animation: lpetShred 1.5s ease-in forwards; -webkit-animation: lpetShred 1.5s ease-in forwards; }\n@keyframes lpetShred { 0% { transform: translate(0, 0) rotate(0deg); opacity: 1; } 100% { transform: translate(18px, 90px) rotate(260deg); opacity: 0; } }\n@-webkit-keyframes lpetShred { 0% { -webkit-transform: translate(0, 0) rotate(0deg); opacity: 1; } 100% { -webkit-transform: translate(18px, 90px) rotate(260deg); opacity: 0; } }\n\n/* ===== Питомец в меню плагина ===== */\n.lpet-buddy { position: relative; margin: 0.4em 0 1em; display: flex; display: -webkit-flex; justify-content: center; -webkit-justify-content: center; }\n.lpet-buddy canvas { image-rendering: pixelated; display: block; }\n.lpet-say { position: absolute; left: 50%; bottom: 100%; transform: translate(-50%, 0); -webkit-transform: translate(-50%, 0); max-width: 14em; white-space: normal; text-align: center; font: bold 0.95em/1.25 sans-serif; color: #fff; background: rgba(29, 26, 38, 0.95); border: 2px solid #ffd23d; border-radius: 0.5em; padding: 0.3em 0.6em; z-index: 5; pointer-events: none; animation: lpetLabel 3.2s ease-out forwards; -webkit-animation: lpetLabel 3.2s ease-out forwards; }\n.lpet-say--angry { border-color: #ff5a4f; }\n.lpet-hero__pic { position: relative; }\n.lpet-shake { animation: lpetShake 0.3s linear; -webkit-animation: lpetShake 0.3s linear; }\n@keyframes lpetShake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-2px) rotate(-1deg); } 75% { transform: translateX(2px) rotate(1deg); } }\n@-webkit-keyframes lpetShake { 0%, 100% { -webkit-transform: translateX(0); } 25% { -webkit-transform: translateX(-2px); } 75% { -webkit-transform: translateX(2px); } }\n.lpet-head-icon { position: relative; }\n.lpet-head-badge { position: absolute; right: -0.2em; top: -0.2em; min-width: 1.2em; height: 1.2em; padding: 0 0.25em; border-radius: 0.6em; background: #ff5a4f; color: #fff; font: bold 0.7em/1.2em sans-serif; text-align: center; box-shadow: 0 1px 0 #000; pointer-events: none; }\n\n/* Домик в меню */\n.lpet-hut { position: relative; margin: 0.4em 0 0.8em; }\n.lpet-hut__roof { width: 70%; height: 3.2em; margin: 0 auto; background: #c0473f; clip-path: polygon(50% 0, 100% 100%, 0 100%); -webkit-clip-path: polygon(50% 0, 100% 100%, 0 100%); }\n.lpet-hut__wall { display: flex; gap: 1em; align-items: flex-end; padding: 1em; border-radius: 0 0 0.8em 0.8em; background: repeating-linear-gradient(0deg, rgba(255,214,150,0.10) 0 1.4em, rgba(255,214,150,0.05) 1.4em 2.8em); border: 2px solid rgba(255, 214, 150, 0.25); border-top: 0; min-height: 9em; }\n.lpet-hut__host { flex: 0 0 auto; }\n.lpet-shelf { flex: 1 1 auto; display: flex; flex-wrap: wrap; gap: 0.7em; align-items: flex-end; border-bottom: 0.4em solid #8a5a33; padding-bottom: 0.3em; min-height: 6em; }\n.lpet-shelf__empty { opacity: 0.7; padding: 1em 0; }\n.lpet-shelf__item { width: 8.5em; padding: 0.4em; border-radius: 0.5em; border: 2px solid transparent; background: rgba(0, 0, 0, 0.25); text-align: center; transition: transform 0.25s, opacity 0.25s; animation: lpet-shelf-in 0.5s ease-out both; }\n.lpet-shelf__item.focus { border-color: #fff; background: rgba(255, 255, 255, 0.12); transform: translateY(-0.2em) rotate(-2deg); }\n.lpet-shelf__item--out { transform: translateY(-1.5em) scale(0.3) !important; opacity: 0; }\n.lpet-shelf__pic { height: 5em; display: flex; align-items: center; justify-content: center; overflow: hidden; pointer-events: none; }\n.lpet-shelf__pic > * { max-width: 100%; max-height: 100%; transform: scale(0.85); visibility: visible !important; }\n.lpet-shelf__img { max-height: 5em; border-radius: 0.3em; }\n.lpet-shelf__name { font-size: 0.8em; margin-top: 0.3em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lpet-shelf__act { font-size: 0.7em; opacity: 0.6; }\n@keyframes lpet-shelf-in { from { transform: translateY(-1em) scale(0.6); opacity: 0; } to { transform: none; opacity: 1; } }\n\n/* Взаимодействия: временная подсветка объекта Lampa (без сдвига разметки) */\n.lpet-hl--flash { animation: lpetHlFlash 0.3s ease-out; -webkit-animation: lpetHlFlash 0.3s ease-out; }\n.lpet-hl--glow { animation: lpetHlGlow 1s ease-in-out; -webkit-animation: lpetHlGlow 1s ease-in-out; }\n.lpet-hl--pink { animation: lpetHlPink 1.4s ease-in-out; -webkit-animation: lpetHlPink 1.4s ease-in-out; }\n.lpet-hl--wet { animation: lpetHlWet 1.6s ease-in-out; -webkit-animation: lpetHlWet 1.6s ease-in-out; }\n@keyframes lpetHlFlash { 0% { filter: brightness(1.8); } 100% { filter: none; } }\n@-webkit-keyframes lpetHlFlash { 0% { -webkit-filter: brightness(1.8); } 100% { -webkit-filter: none; } }\n@keyframes lpetHlGlow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 1.2em 0.2em rgba(255, 230, 120, 0.85); } }\n@-webkit-keyframes lpetHlGlow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 1.2em 0.2em rgba(255, 230, 120, 0.85); } }\n@keyframes lpetHlPink { 0%, 100% { box-shadow: none; filter: none; } 50% { box-shadow: 0 0 1.2em 0.2em rgba(255, 110, 175, 0.85); filter: saturate(1.4); } }\n@-webkit-keyframes lpetHlPink { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 1.2em 0.2em rgba(255, 110, 175, 0.85); } }\n@keyframes lpetHlWet { 0%, 100% { filter: none; } 40% { filter: saturate(1.6) brightness(1.25) hue-rotate(-12deg); } }\n@-webkit-keyframes lpetHlWet { 0%, 100% { -webkit-filter: none; } 40% { -webkit-filter: saturate(1.6) brightness(1.25); } }\n\n.lpet-actor--held .lpet-actor__canvas { cursor: grabbing; }\n.lpet-actor--pointer .lpet-actor__canvas { cursor: grab; touch-action: none; }\n\n/* Секретное меню */\n.lpet-secgrid { display: flex; flex-wrap: wrap; gap: 0.4em; margin: 0.3em 0 0.8em; max-width: 100%; }\n.lpet-secgrid .lpet-btn { margin: 0; white-space: normal; flex: 0 1 auto; max-width: 100%; }\n.lpet-btn--sec { font-size: 0.85em; padding: 0.4em 0.7em; }\n\n/* Тест-панель поверх главного экрана */\n.lpet-tp { position: fixed; right: 0.8em; top: 4.5em; width: 20em; max-width: 46vw; max-height: 78vh; z-index: 60; display: flex; flex-direction: column; background: rgba(22, 20, 30, 0.93); color: #fff; border: 2px solid #ffd23d; border-radius: 0.8em; box-shadow: 0 0.4em 2em rgba(0, 0, 0, 0.6); font-size: 0.9em; overflow: hidden; }\n.lpet-tp--min { max-height: none; width: auto; }\n.lpet-tp--min .lpet-tp__tabs, .lpet-tp--min .lpet-tp__body, .lpet-tp--min .lpet-tp__now { display: none; }\n.lpet-tp__head { display: flex; align-items: center; gap: 0.3em; padding: 0.4em 0.5em; background: #ffd23d; color: #1d1a26; font-weight: 700; }\n.lpet-tp__title { flex: 1 1 auto; cursor: pointer; white-space: nowrap; }\n.lpet-tp__tabs { display: flex; flex-wrap: wrap; gap: 0.3em; padding: 0.4em; border-bottom: 1px solid rgba(255, 255, 255, 0.12); }\n.lpet-tp__body { flex: 1 1 auto; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; padding: 0.4em; touch-action: pan-y; }\n.lpet-tp__sub { font-weight: 700; color: #ffd23d; margin: 0.4em 0 0.3em; }\n.lpet-tp__list { display: flex; flex-wrap: wrap; gap: 0.3em; }\n.lpet-tp__btn { padding: 0.35em 0.6em; border-radius: 0.5em; background: rgba(255, 255, 255, 0.1); cursor: pointer; user-select: none; -webkit-user-select: none; line-height: 1.2; }\n.lpet-tp__btn:active { background: #ffd23d; color: #1d1a26; }\n.lpet-tp__btn--on { background: #ffd23d; color: #1d1a26; }\n.lpet-tp__btn--off { opacity: 0.4; }\n.lpet-tp__icon { background: rgba(0, 0, 0, 0.15); color: #1d1a26; font-weight: 700; padding: 0.1em 0.55em; }\n.lpet-tp__now { padding: 0.4em 0.6em; border-top: 1px solid rgba(255, 255, 255, 0.12); font-size: 0.85em; opacity: 0.85; }\n\n/* Образы фильмов: паутина, трос */\n.lpet-line { position: absolute; height: 2px; background: #ffffff; transform-origin: 0 50%; -webkit-transform-origin: 0 50%; pointer-events: none; box-shadow: 0 0 2px rgba(0, 0, 0, 0.7); }\n.lpet-line--web { height: 2px; background: repeating-linear-gradient(90deg, #ffffff 0, #ffffff 7px, #cfd6e4 7px, #cfd6e4 9px); }\n.lpet-line--rope { height: 3px; background: #c98a52; }\n.lpet-label--small { font-size: 0.75em; padding: 0.15em 0.45em; }\n\n/* Принесённое питомцем */\n.lpet-carry--fetched { border-radius: 0.4em; overflow: hidden; box-shadow: 0 0.2em 0.8em rgba(0, 0, 0, 0.5); }\n.lpet-gift { pointer-events: auto; cursor: pointer; transform-origin: 50% 50%; transition: opacity 0.4s ease-out, transform 0.35s ease-out; -webkit-transition: opacity 0.4s ease-out, -webkit-transform 0.35s ease-out; animation: lpetGiftGlow 1.2s ease-in-out infinite alternate; -webkit-animation: lpetGiftGlow 1.2s ease-in-out infinite alternate; overflow: visible; }\n.lpet-gift__hint { position: absolute; left: 50%; top: 100%; transform: translateX(-50%); margin-top: 0.3em; padding: 0.15em 0.6em; border-radius: 1em; background: #ffd23d; color: #1d1a26; font: 700 1.1em sans-serif; white-space: nowrap; }\n.lpet-gift--used { opacity: 0; }\n.lpet-gift--fade { opacity: 0; }\n@keyframes lpetGiftGlow { from { box-shadow: 0 0 0.2em 0.1em rgba(255, 210, 61, 0.5); } to { box-shadow: 0 0 1.2em 0.4em rgba(255, 210, 61, 0.95); } }\n@-webkit-keyframes lpetGiftGlow { from { box-shadow: 0 0 0.2em 0.1em rgba(255, 210, 61, 0.5); } to { box-shadow: 0 0 1.2em 0.4em rgba(255, 210, 61, 0.95); } }\n.lpet-gift { z-index: 6; }\n\n/* ---------- Погода (1.12) ---------- */\n.lpet-wx { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: hidden; pointer-events: none; z-index: 0; }\n.lpet-wx__drop { position: absolute; top: -12%; width: 2px; height: 5vh; background: linear-gradient(to bottom, rgba(170, 205, 255, 0), rgba(170, 205, 255, 0.55)); animation: lpet-wx-rain 0.7s linear infinite; }\n.lpet-wx--drizzle .lpet-wx__drop { height: 2.5vh; opacity: 0.6; }\n.lpet-wx--storm .lpet-wx__drop { transform: rotate(12deg); }\n@keyframes lpet-wx-rain { from { transform: translateY(0); } to { transform: translateY(120vh); } }\n.lpet-wx__flake { position: absolute; top: -5%; border-radius: 50%; background: rgba(255, 255, 255, 0.85); animation: lpet-wx-snow 8s linear infinite; }\n@keyframes lpet-wx-snow { 0% { transform: translate(0, 0); } 50% { transform: translate(3vw, 55vh); } 100% { transform: translate(-1vw, 110vh); } }\n.lpet-wx__fog { position: absolute; left: -50%; bottom: -5%; width: 200%; height: 45%; background: radial-gradient(ellipse at center, rgba(220, 225, 235, 0.22), rgba(220, 225, 235, 0) 65%); animation: lpet-wx-fog 26s ease-in-out infinite alternate; }\n.lpet-wx__fog--2 { bottom: 25%; height: 35%; opacity: 0.7; animation-duration: 34s; animation-direction: alternate-reverse; }\n@keyframes lpet-wx-fog { from { transform: translateX(-12%); } to { transform: translateX(12%); } }\n.lpet-wx__gust { position: absolute; left: -30%; height: 2px; width: 22%; border-radius: 2px; background: linear-gradient(to right, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0)); animation: lpet-wx-gust 1.6s linear infinite; }\n@keyframes lpet-wx-gust { from { transform: translateX(0); } to { transform: translateX(170vw); } }\n.lpet-wx__flash { position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: rgba(255, 255, 255, 0); transition: background 0.08s; }\n.lpet-wx__flash--on { background: rgba(255, 255, 255, 0.28); }\n.lpet-snowman { position: absolute; width: 28px; display: flex; flex-direction: column; align-items: center; pointer-events: none; transition: transform 1.4s, opacity 1.4s; transform-origin: 50% 100%; }\n.lpet-snowman i { display: block; border-radius: 50%; background: #fff; box-shadow: inset -3px -3px 0 rgba(150, 170, 200, 0.5); margin-top: -3px; }\n.lpet-snowman i:nth-child(1) { width: 12px; height: 12px; margin-top: 0; }\n.lpet-snowman i:nth-child(2) { width: 18px; height: 18px; }\n.lpet-snowman i:nth-child(3) { width: 26px; height: 22px; }\n.lpet-snowman--melt { transform: scaleY(0.2); opacity: 0; }\n/* ---------- Тренировки ---------- */\n.lpet-bag { position: absolute; width: 24px; pointer-events: none; transform-origin: 50% 0; }\n.lpet-bag::before { content: ''; position: absolute; left: 11px; top: 0; width: 2px; height: 30px; background: #888; }\n.lpet-bag::after { content: ''; position: absolute; left: 0; top: 30px; bottom: 0; width: 24px; border-radius: 8px; background: linear-gradient(to right, #b3261e, #e8302f 40%, #8f1d17); box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.25); }\n.lpet-bag--hit { animation: lpet-bag-hit 0.4s ease-out; }\n@keyframes lpet-bag-hit { 0% { transform: rotate(0); } 30% { transform: rotate(14deg); } 70% { transform: rotate(-5deg); } 100% { transform: rotate(0); } }\n.lpet-big-text { font-size: 1.6em; font-weight: 700; margin: 0.2em 0 0.6em; }\n/* ---------- Качалка в меню ---------- */\n.lpet-gym { position: relative; height: 18em; margin: 0.6em 0 1em; border-radius: 1em; overflow: hidden; background: linear-gradient(to bottom, #2a2438, #1d1a26 70%); border: 0.15em solid transparent; cursor: pointer; user-select: none; -webkit-user-select: none; }\n.lpet-gym.focus, .lpet-gym:hover { border-color: #ffd23d; box-shadow: 0 0 0 0.2em rgba(255, 210, 61, 0.25); }\n.lpet-gym__floor { position: absolute; left: 0; right: 0; bottom: 0; height: 2.2em; background: repeating-linear-gradient(90deg, #3a3348 0 18px, #332d40 18px 37px); transition: background-position 0.2s; }\n.lpet-gym__pet { position: absolute; left: 50%; bottom: 1.2em; transform-origin: 50% 100%; transition: transform 0.4s; }\n.lpet-gym__pet canvas { image-rendering: pixelated; display: block; }\n.lpet-gym__pet--jump { animation: lpet-gym-jump 0.3s ease-out; }\n@keyframes lpet-gym-jump { 0%, 100% { margin-bottom: 0; } 45% { margin-bottom: 1.6em; } }\n.lpet-gym__bag { display: none; position: absolute; left: 50%; top: 2.2em; margin-left: 4.2em; width: 2.6em; height: 10.5em; transform-origin: 50% 0; }\n.lpet-gym--box .lpet-gym__bag { display: block; }\n.lpet-gym__bag::before { content: ''; position: absolute; left: 1.2em; top: 0; width: 0.2em; height: 3em; background: #888; }\n.lpet-gym__bag::after { content: ''; position: absolute; left: 0; top: 3em; bottom: 0; width: 2.6em; border-radius: 0.8em; background: linear-gradient(to right, #b3261e, #e8302f 40%, #8f1d17); box-shadow: inset 0 0.3em 0 rgba(255, 255, 255, 0.25); }\n.lpet-gym__bag--hit { animation: lpet-bag-hit 0.4s ease-out; }\n.lpet-gym__count { position: absolute; right: 0.8em; top: 0.5em; font: 700 1.3em sans-serif; color: #ccc; }\n.lpet-gym__count b { color: #ffd23d; font-size: 1.6em; }\n.lpet-gym__hint { position: absolute; left: 0.8em; top: 0.6em; right: 6em; font-size: 0.95em; color: rgba(255, 255, 255, 0.55); }\n.lpet-gym__pop { position: absolute; top: 40%; font: 700 1.6em sans-serif; color: #fff; pointer-events: none; white-space: nowrap; transform: translateX(-50%); animation: lpet-gym-pop 1.1s ease-out forwards; text-shadow: 0 0.1em 0.2em #000; }\n.lpet-gym__pop--big { color: #ffd23d; font-size: 1.5em; left: 50% !important; }\n.lpet-gym__pop--bad { color: #ff8a80; font-size: 1.2em; left: 50% !important; }\n@keyframes lpet-gym-pop { from { opacity: 1; margin-top: 0; } to { opacity: 0; margin-top: -3em; } }\n";

  // Общие утилиты. Без полифилов: только API, доступные в Chrome 38 / Safari 9.

  function now() {
    return new Date().getTime();
  }
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function rand(a, b) {
    return a + Math.random() * (b - a);
  }
  function randInt(a, b) {
    return Math.floor(a + Math.random() * (b - a + 1));
  }
  function chance(p) {
    return Math.random() < p;
  }
  function pick(arr, rng) {
    if (!arr || !arr.length) return undefined;
    var r = rng ? rng() : Math.random();
    return arr[Math.floor(r * arr.length) % arr.length];
  }

  // Выбор по весам: items = [{..., weight}] или weightFn(item)
  function weighted(items, weightFn, rng) {
    var total = 0;
    var i;
    for (i = 0; i < items.length; i++) total += Math.max(0, weightFn(items[i]));
    if (total <= 0) return items[0];
    var r = (rng ? rng() : Math.random()) * total;
    for (i = 0; i < items.length; i++) {
      r -= Math.max(0, weightFn(items[i]));
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  // Детерминированный ГПСЧ (mulberry32) — внешность питомца выводится из seed
  function rng32(seed) {
    var a = seed >>> 0;
    return function () {
      a = a + 0x6d2b79f5 >>> 0;
      var t = a;
      t = Math.imul ? Math.imul(t ^ t >>> 15, t | 1) : mul32(t ^ t >>> 15, t | 1);
      t ^= t + (Math.imul ? Math.imul(t ^ t >>> 7, t | 61) : mul32(t ^ t >>> 7, t | 61));
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function mul32(a, b) {
    var ah = a >>> 16 & 0xffff;
    var al = a & 0xffff;
    var bh = b >>> 16 & 0xffff;
    var bl = b & 0xffff;
    return al * bl + (ah * bl + al * bh << 16 >>> 0) | 0;
  }

  // 32-битный хеш строки (FNV-1a)
  function hash32(str) {
    var h = 0x811c9dc5;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
    }
    return h >>> 0;
  }
  function randomSeed() {
    var s = Math.floor(Math.random() * 4294967295) >>> 0;
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var a = new Uint32Array(1);
        window.crypto.getRandomValues(a);
        s = a[0] >>> 0;
      }
    } catch (e) {}
    return s;
  }
  var ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';
  function uid(prefix) {
    var s = '';
    for (var i = 0; i < 10; i++) s += ALPHABET.charAt(Math.floor(Math.random() * 36));
    return (prefix || '') + now().toString(36) + s;
  }
  function extend(target) {
    for (var i = 1; i < arguments.length; i++) {
      var src = arguments[i];
      if (!src) continue;
      for (var k in src) if (Object.prototype.hasOwnProperty.call(src, k)) target[k] = src[k];
    }
    return target;
  }
  function find(arr, fn) {
    if (!arr) return undefined;
    for (var i = 0; i < arr.length; i++) if (fn(arr[i], i)) return arr[i];
    return undefined;
  }
  function findIndex(arr, fn) {
    if (!arr) return -1;
    for (var i = 0; i < arr.length; i++) if (fn(arr[i], i)) return i;
    return -1;
  }
  function escape$1(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function debounce(fn, ms) {
    var t = null;
    return function () {
      var args = arguments;
      var self = this;
      if (t) clearTimeout(t);
      t = setTimeout(function () {
        t = null;
        fn.apply(self, args);
      }, ms);
    };
  }

  // Цвета: hex <-> rgb, осветление/затемнение (для пиксельного шейдинга)
  function hexToRgb(hex) {
    hex = String(hex).replace('#', '');
    if (hex.length === 3) hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
    var n = parseInt(hex, 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgbToHex(c) {
    return '#' + ((1 << 24) + (Math.round(c[0]) << 16) + (Math.round(c[1]) << 8) + Math.round(c[2])).toString(16).slice(1);
  }
  function shade(hex, amt) {
    // amt > 0 — светлее, < 0 — темнее; с лёгким сдвигом оттенка, как в пиксель-арте
    var c = hexToRgb(hex);
    var r, g, b;
    if (amt >= 0) {
      r = c[0] + (255 - c[0]) * amt;
      g = c[1] + (255 - c[1]) * amt;
      b = c[2] + (255 - c[2]) * amt * 0.85;
    } else {
      var k = 1 + amt;
      r = c[0] * k;
      g = c[1] * k;
      b = c[2] * k + -amt * 28; // тени уходят в холодный тон
    }
    return rgbToHex([clamp(r, 0, 255), clamp(g, 0, 255), clamp(b, 0, 255)]);
  }
  function mix(h1, h2, t) {
    var a = hexToRgb(h1);
    var b = hexToRgb(h2);
    return rgbToHex([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]);
  }
  function hsl(h, s, l) {
    h = (h % 360 + 360) % 360;
    s /= 100;
    l /= 100;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs(h / 60 % 2 - 1));
    var m = l - c / 2;
    var r = 0,
      g = 0,
      b = 0;
    if (h < 60) {
      r = c;
      g = x;
    } else if (h < 120) {
      r = x;
      g = c;
    } else if (h < 180) {
      g = c;
      b = x;
    } else if (h < 240) {
      g = x;
      b = c;
    } else if (h < 300) {
      r = x;
      b = c;
    } else {
      r = c;
      b = x;
    }
    return rgbToHex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
  }
  function formatDuration(ms, t) {
    var min = Math.floor(ms / 60000);
    var d = Math.floor(min / 1440);
    var h = Math.floor(min % 1440 / 60);
    var m = min % 60;
    var parts = [];
    if (d) parts.push(d + ' ' + t('pet_unit_d'));
    if (h) parts.push(h + ' ' + t('pet_unit_h'));
    if (!d) parts.push(m + ' ' + t('pet_unit_m'));
    return parts.join(' ');
  }
  function formatDate(ts) {
    var d = new Date(ts);
    function p(n) {
      return n < 10 ? '0' + n : '' + n;
    }
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  // Крошечная шина событий
  function Emitter() {
    var map = {};
    return {
      on: function on(name, fn) {
        (map[name] = map[name] || []).push(fn);
        return fn;
      },
      off: function off(name, fn) {
        var l = map[name];
        if (!l) return;
        var i = l.indexOf(fn);
        if (i !== -1) l.splice(i, 1);
      },
      emit: function emit(name, data) {
        var l = map[name];
        if (!l) return;
        l = l.slice();
        for (var i = 0; i < l.length; i++) {
          try {
            l[i](data);
          } catch (e) {
            log('listener error', name, e);
          }
        }
      }
    };
  }
  function log() {
    try {
      var args = Array.prototype.slice.call(arguments);
      args.unshift('[LampaPet]');
      console.log.apply(console, args);
    } catch (e) {}
  }

  // Сохранение состояния. Пишем через Lampa.Storage (это localStorage + кэш Lampa),
  // при его отсутствии — напрямую в localStorage. Две копии: основная и резервная
  // (резервная обновляется не чаще раза в 10 минут и только валидным состоянием).
  // При повреждённой основной копии восстанавливаемся из резервной.

  var KEY = 'lampa_pet_state';
  var BACKUP_KEY = 'lampa_pet_state_backup';
  var SCHEMA = 1;
  var lastBackupAt = 0;
  var saveTimer = null;
  var pendingState = null;
  var lastError = null;
  function rawGet(key) {
    var v = null;
    try {
      if (window.Lampa && Lampa.Storage && Lampa.Storage.get) v = Lampa.Storage.get(key, '');else v = window.localStorage.getItem(key);
    } catch (e) {
      lastError = e;
      try {
        v = window.localStorage.getItem(key);
      } catch (e2) {}
    }
    if (typeof v === 'string') {
      if (!v) return null;
      try {
        return JSON.parse(v);
      } catch (e) {
        log('storage: broken JSON in', key);
        return null;
      }
    }
    return v && typeof v === 'object' ? v : null;
  }
  function rawSet(key, value) {
    var json;
    try {
      json = JSON.stringify(value);
    } catch (e) {
      lastError = e;
      return false;
    }
    var ok = true;
    try {
      if (window.Lampa && Lampa.Storage && Lampa.Storage.set) {
        // Сохраняем строкой: Lampa.Storage кэширует объекты по ссылке, а нам нужен «снимок»
        Lampa.Storage.set(key, json, true, function (e) {
          ok = false;
          lastError = e;
        });
      } else window.localStorage.setItem(key, json);
    } catch (e) {
      ok = false;
      lastError = e;
    }
    if (!ok) {
      // Последняя попытка — напрямую
      try {
        window.localStorage.setItem(key, json);
        ok = true;
      } catch (e) {
        lastError = e;
      }
    }
    return ok;
  }
  function validate(s) {
    if (!s || typeof s !== 'object') return false;
    if (typeof s.v !== 'number') return false;
    if (!s.pets || typeof s.pets.length !== 'number') return false;
    for (var i = 0; i < s.pets.length; i++) {
      var p = s.pets[i];
      if (!p || !p.id || typeof p.seed !== 'number' || !p.breed) return false;
    }
    if (!s.inventory || typeof s.inventory !== 'object') return false;
    return true;
  }

  // Возвращает { state, source: 'main'|'backup'|null, error }
  function load$1() {
    var main = rawGet(KEY);
    if (validate(main)) return {
      state: main,
      source: 'main'
    };
    var bak = rawGet(BACKUP_KEY);
    if (validate(bak)) {
      log('storage: main copy is broken, restored from backup');
      return {
        state: bak,
        source: 'backup',
        error: main ? 'broken' : 'missing'
      };
    }
    return {
      state: null,
      source: null,
      error: main ? 'broken' : null
    };
  }
  function saveNow(state) {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    pendingState = null;
    if (!validate(state)) {
      log('storage: refusing to save invalid state');
      return false;
    }
    state.savedAt = now();
    var ok = rawSet(KEY, state);
    if (ok && now() - lastBackupAt > 10 * 60 * 1000) {
      if (rawSet(BACKUP_KEY, state)) lastBackupAt = now();
    }
    if (!ok) log('storage: save failed', lastError);
    return ok;
  }

  // Отложенное сохранение: частые изменения (эмоции, шкалы) не пишутся каждую секунду
  function save$1(state, delay) {
    pendingState = state;
    if (saveTimer) return;
    saveTimer = setTimeout(function () {
      saveTimer = null;
      if (pendingState) saveNow(pendingState);
    }, 2000);
  }
  function flush$1() {
    if (pendingState) saveNow(pendingState);
  }
  function wipe() {
    try {
      if (window.Lampa && Lampa.Storage) {
        Lampa.Storage.set(KEY, '');
        Lampa.Storage.set(BACKUP_KEY, '');
      }
      window.localStorage.removeItem(KEY);
      window.localStorage.removeItem(BACKUP_KEY);
    } catch (e) {}
  }

  // Экспорт/импорт полного состояния (резервная копия пользователем)
  function exportString(state) {
    return JSON.stringify(state);
  }

  // Каталог: редкость, породы, окрасы, глаза, предметы гардероба, скины, игрушки, угощения.
  // Все названия — ключи локализации (lang.js). Отрисовка предметов — render/gear.js.

  var RARITIES = [{
    id: 'common',
    weight: 600,
    color: '#b8c0cc'
  }, {
    id: 'uncommon',
    weight: 250,
    color: '#5fd38a'
  }, {
    id: 'rare',
    weight: 100,
    color: '#4fa3ff'
  }, {
    id: 'epic',
    weight: 40,
    color: '#b56cff'
  }, {
    id: 'legendary',
    weight: 10,
    color: '#ffb52e'
  }];
  function rarity(id) {
    for (var i = 0; i < RARITIES.length; i++) if (RARITIES[i].id === id) return RARITIES[i];
    return RARITIES[0];
  }
  function rarityIndex(id) {
    for (var i = 0; i < RARITIES.length; i++) if (RARITIES[i].id === id) return i;
    return 0;
  }

  // ---------- Окрасы шерсти ----------
  // base — основной, second — второй цвет (полосы, пятна, «маска»), light — светлые участки, nose
  var COATS = {
    grey: {
      base: '#9aa0ab',
      second: '#5d636e',
      light: '#eceef2'
    },
    silver: {
      base: '#c4c9d1',
      second: '#6e7480',
      light: '#f6f7f9'
    },
    orange: {
      base: '#f0a04b',
      second: '#c96a24',
      light: '#fbe7cc'
    },
    cream: {
      base: '#ecd3a8',
      second: '#c9a26f',
      light: '#fbf3e4'
    },
    brown: {
      base: '#9b6a43',
      second: '#5b3a22',
      light: '#e8d2b8'
    },
    black: {
      base: '#3a3b44',
      second: '#23242b',
      light: '#e9e9ef'
    },
    white: {
      base: '#f4f4f6',
      second: '#c9cbd4',
      light: '#ffffff'
    },
    bluegrey: {
      base: '#8794a8',
      second: '#5f6b80',
      light: '#dfe4ec'
    },
    lilac: {
      base: '#bcaebc',
      second: '#8d7f90',
      light: '#efe8ef'
    },
    chocolate: {
      base: '#6e4630',
      second: '#45291b',
      light: '#d9c0a8'
    },
    golden: {
      base: '#e6b85c',
      second: '#b9853a',
      light: '#fbefd2'
    },
    red: {
      base: '#d0743a',
      second: '#9c4c1f',
      light: '#f8dcc0'
    },
    fawn: {
      base: '#dcb07a',
      second: '#2f2a2c',
      light: '#f3e2c8'
    },
    tan: {
      base: '#c98d4f',
      second: '#2e2a2e',
      light: '#f2e3cf'
    },
    pink: {
      base: '#f2b9b4',
      second: '#d98f8a',
      light: '#fde6e3'
    },
    // особый окрас Миши: коричнево-серый табби с чёрными полосами, светло-бежевая грудка и мордочка
    misha: {
      base: '#a08e78',
      second: '#463a31',
      light: '#f1e6d0',
      nose: '#c4847a'
    }
  };
  var EYES = {
    green: '#58c46a',
    yellow: '#f2c23a',
    amber: '#e8962e',
    blue: '#4aa8ff',
    copper: '#d9772b',
    brown: '#7a4a26',
    hazel: '#a98a3c',
    ice: '#9fe6ff',
    chartreuse: '#bccf3c'
  };

  // ---------- Породы ----------
  // ears: тип ушей; tail: тип хвоста; snout: длина морды (0 — кошачья); body/leg/head — множители пропорций
  var BREEDS = [
  // Кошки
  {
    id: 'cat_tabby',
    species: 'cat',
    ears: 'cat',
    tail: 'cat',
    snout: 0,
    body: 1,
    leg: 1,
    head: 1,
    fluff: 0,
    coats: ['grey', 'orange', 'brown', 'silver', 'cream'],
    patterns: ['stripes', 'stripes', 'stripes_socks'],
    eyes: ['green', 'yellow', 'amber'],
    rarity: 'common'
  }, {
    id: 'cat_tuxedo',
    species: 'cat',
    ears: 'cat',
    tail: 'cat',
    snout: 0,
    body: 1,
    leg: 1,
    head: 1,
    fluff: 0,
    coats: ['black', 'grey'],
    patterns: ['tuxedo'],
    eyes: ['yellow', 'green', 'amber'],
    rarity: 'common'
  }, {
    id: 'cat_black',
    species: 'cat',
    ears: 'cat',
    tail: 'cat',
    snout: 0,
    body: 1,
    leg: 1.05,
    head: 1,
    fluff: 0,
    coats: ['black'],
    patterns: ['solid'],
    eyes: ['yellow', 'amber', 'green'],
    rarity: 'common'
  }, {
    id: 'cat_british',
    species: 'cat',
    ears: 'cat_small',
    tail: 'cat_thick',
    snout: 0,
    body: 1.05,
    leg: 0.9,
    head: 1.12,
    fluff: 1,
    coats: ['bluegrey', 'cream', 'lilac', 'grey'],
    patterns: ['solid'],
    eyes: ['copper', 'amber'],
    rarity: 'uncommon'
  }, {
    id: 'cat_calico',
    species: 'cat',
    ears: 'cat',
    tail: 'cat',
    snout: 0,
    body: 1,
    leg: 1,
    head: 1,
    fluff: 0,
    coats: ['orange'],
    patterns: ['calico'],
    eyes: ['green', 'yellow', 'amber'],
    rarity: 'uncommon'
  }, {
    id: 'cat_siamese',
    species: 'cat',
    ears: 'cat_big',
    tail: 'cat',
    snout: 0,
    body: 0.95,
    leg: 1.1,
    head: 0.95,
    fluff: 0,
    coats: ['cream'],
    patterns: ['points'],
    eyes: ['blue'],
    rarity: 'uncommon'
  }, {
    id: 'cat_fold',
    species: 'cat',
    ears: 'fold',
    tail: 'cat_thick',
    snout: 0,
    body: 1,
    leg: 0.95,
    head: 1.1,
    fluff: 0,
    coats: ['silver', 'cream', 'bluegrey'],
    patterns: ['solid', 'stripes'],
    eyes: ['copper', 'yellow'],
    rarity: 'rare'
  }, {
    id: 'cat_maine',
    species: 'cat',
    ears: 'cat_tufts',
    tail: 'fluffy',
    snout: 0,
    body: 1.15,
    leg: 1.05,
    head: 1.05,
    fluff: 1,
    coats: ['brown', 'grey', 'red'],
    patterns: ['stripes'],
    eyes: ['green', 'amber'],
    rarity: 'rare'
  }, {
    id: 'cat_bengal',
    species: 'cat',
    ears: 'cat',
    tail: 'cat',
    snout: 0,
    body: 1.05,
    leg: 1.1,
    head: 0.95,
    fluff: 0,
    coats: ['golden', 'silver'],
    patterns: ['spots'],
    eyes: ['green', 'hazel'],
    rarity: 'rare'
  }, {
    id: 'cat_persian',
    species: 'cat',
    ears: 'cat_small',
    tail: 'fluffy',
    snout: 0,
    body: 1.05,
    leg: 0.85,
    head: 1.15,
    fluff: 2,
    coats: ['white', 'cream', 'silver'],
    patterns: ['solid'],
    eyes: ['copper', 'blue'],
    rarity: 'epic'
  }, {
    id: 'cat_sphynx',
    species: 'cat',
    ears: 'cat_huge',
    tail: 'cat_thin',
    snout: 0,
    body: 0.95,
    leg: 1.1,
    head: 1,
    fluff: -1,
    coats: ['pink'],
    patterns: ['wrinkles'],
    eyes: ['green', 'blue'],
    rarity: 'epic'
  },
  // Особые породы (special) не выпадают случайно — только по подарочному коду
  {
    id: 'cat_euro',
    species: 'cat',
    ears: 'cat',
    tail: 'cat',
    snout: 0,
    body: 1.06,
    leg: 1.05,
    head: 1.02,
    fluff: 0,
    coats: ['misha'],
    patterns: ['stripes'],
    eyes: ['chartreuse'],
    rarity: 'epic',
    special: true
  }, {
    id: 'cat_ragdoll',
    species: 'cat',
    ears: 'cat',
    tail: 'fluffy',
    snout: 0,
    body: 1.1,
    leg: 1,
    head: 1.05,
    fluff: 1,
    coats: ['cream'],
    patterns: ['points_mitten'],
    eyes: ['blue'],
    rarity: 'legendary'
  },
  // Собаки
  {
    id: 'dog_mongrel',
    species: 'dog',
    ears: 'floppy',
    tail: 'straight',
    snout: 2,
    body: 1,
    leg: 1,
    head: 1,
    fluff: 0,
    coats: ['brown', 'tan', 'cream', 'black', 'red'],
    patterns: ['solid', 'socks', 'patch'],
    eyes: ['brown', 'hazel'],
    rarity: 'common'
  }, {
    id: 'dog_corgi',
    species: 'dog',
    ears: 'big_pointy',
    tail: 'stub',
    snout: 2,
    body: 1.15,
    leg: 0.6,
    head: 1.05,
    fluff: 0,
    coats: ['orange', 'red'],
    patterns: ['corgi'],
    eyes: ['brown'],
    rarity: 'common'
  }, {
    id: 'dog_beagle',
    species: 'dog',
    ears: 'long_floppy',
    tail: 'straight_tip',
    snout: 2,
    body: 1,
    leg: 0.95,
    head: 1,
    fluff: 0,
    coats: ['tan'],
    patterns: ['saddle'],
    eyes: ['brown'],
    rarity: 'common'
  }, {
    id: 'dog_lab',
    species: 'dog',
    ears: 'floppy',
    tail: 'otter',
    snout: 2,
    body: 1.1,
    leg: 1.05,
    head: 1.05,
    fluff: 0,
    coats: ['golden', 'chocolate', 'black'],
    patterns: ['solid'],
    eyes: ['brown', 'hazel'],
    rarity: 'common'
  }, {
    id: 'dog_shiba',
    species: 'dog',
    ears: 'pointy',
    tail: 'curl',
    snout: 2,
    body: 1,
    leg: 1,
    head: 1,
    fluff: 0,
    coats: ['red', 'black', 'cream'],
    patterns: ['urajiro'],
    eyes: ['brown'],
    rarity: 'uncommon'
  }, {
    id: 'dog_dachshund',
    species: 'dog',
    ears: 'long_floppy',
    tail: 'straight',
    snout: 3,
    body: 1.3,
    leg: 0.5,
    head: 0.95,
    fluff: 0,
    coats: ['red', 'chocolate', 'black'],
    patterns: ['solid', 'tan_points'],
    eyes: ['brown'],
    rarity: 'uncommon'
  }, {
    id: 'dog_pug',
    species: 'dog',
    ears: 'button',
    tail: 'curl',
    snout: 1,
    body: 0.95,
    leg: 0.8,
    head: 1.12,
    fluff: 0,
    coats: ['fawn'],
    patterns: ['mask'],
    eyes: ['brown'],
    rarity: 'uncommon'
  }, {
    id: 'dog_dalmatian',
    species: 'dog',
    ears: 'floppy',
    tail: 'straight',
    snout: 2,
    body: 1.05,
    leg: 1.15,
    head: 0.95,
    fluff: 0,
    coats: ['white'],
    patterns: ['dalmatian'],
    eyes: ['brown', 'blue'],
    rarity: 'rare'
  }, {
    id: 'dog_husky',
    species: 'dog',
    ears: 'pointy',
    tail: 'curl_fluffy',
    snout: 2,
    body: 1.1,
    leg: 1.05,
    head: 1,
    fluff: 1,
    coats: ['grey', 'black', 'red'],
    patterns: ['husky'],
    eyes: ['ice', 'blue', 'brown'],
    rarity: 'rare'
  }, {
    id: 'dog_shepherd',
    species: 'dog',
    ears: 'big_pointy',
    tail: 'fluffy_down',
    snout: 3,
    body: 1.15,
    leg: 1.1,
    head: 1,
    fluff: 0,
    coats: ['tan'],
    patterns: ['saddle_black'],
    eyes: ['brown'],
    rarity: 'rare'
  }, {
    id: 'dog_poodle',
    species: 'dog',
    ears: 'poodle',
    tail: 'pom',
    snout: 2,
    body: 0.95,
    leg: 1.1,
    head: 1,
    fluff: 2,
    coats: ['white', 'cream', 'black', 'chocolate'],
    patterns: ['curly'],
    eyes: ['brown'],
    rarity: 'epic'
  }, {
    id: 'dog_samoyed',
    species: 'dog',
    ears: 'pointy',
    tail: 'curl_fluffy',
    snout: 2,
    body: 1.1,
    leg: 1,
    head: 1.05,
    fluff: 2,
    coats: ['white'],
    patterns: ['solid'],
    eyes: ['brown'],
    rarity: 'legendary'
  }];
  function breed(id) {
    for (var i = 0; i < BREEDS.length; i++) if (BREEDS[i].id === id) return BREEDS[i];
    return BREEDS[0];
  }

  // Особенности внешности (выпадают независимо)
  var FEATURES = [{
    id: 'heterochromia',
    chance: 0.05
  }, {
    id: 'white_socks',
    chance: 0.18
  }, {
    id: 'white_chest',
    chance: 0.2
  }, {
    id: 'tail_tip',
    chance: 0.15
  }, {
    id: 'eye_patch',
    chance: 0.08,
    species: 'dog'
  }, {
    id: 'freckles',
    chance: 0.1
  }, {
    id: 'crooked_ear',
    chance: 0.06
  }, {
    id: 'tiny_fang',
    chance: 0.1
  }, {
    id: 'blush',
    chance: 0.25
  }, {
    id: 'star_mark',
    chance: 0.02
  }];

  // Черты характера (0..1). Влияют на выбор поведения.
  var TRAITS = ['playful', 'lazy', 'curious', 'mischief', 'affection', 'brave', 'glutton', 'social'];

  // ---------- Гардероб ----------
  // slot: hat | glasses | clothes | accessory | skin
  var ITEMS = [
  // Шапки
  {
    id: 'hat_cap',
    slot: 'hat',
    rarity: 'common'
  }, {
    id: 'hat_beanie',
    slot: 'hat',
    rarity: 'common'
  }, {
    id: 'hat_bow',
    slot: 'hat',
    rarity: 'common'
  }, {
    id: 'hat_flower',
    slot: 'hat',
    rarity: 'common'
  }, {
    id: 'hat_party',
    slot: 'hat',
    rarity: 'uncommon',
    genre: 'comedy'
  }, {
    id: 'hat_chef',
    slot: 'hat',
    rarity: 'uncommon'
  }, {
    id: 'hat_santa',
    slot: 'hat',
    rarity: 'uncommon'
  }, {
    id: 'hat_cowboy',
    slot: 'hat',
    rarity: 'uncommon',
    genre: 'action'
  }, {
    id: 'hat_top',
    slot: 'hat',
    rarity: 'rare'
  }, {
    id: 'hat_wizard',
    slot: 'hat',
    rarity: 'rare'
  }, {
    id: 'hat_viking',
    slot: 'hat',
    rarity: 'rare'
  }, {
    id: 'hat_headband',
    slot: 'hat',
    rarity: 'rare',
    genre: 'action'
  }, {
    id: 'hat_space',
    slot: 'hat',
    rarity: 'epic',
    genre: 'scifi'
  }, {
    id: 'hat_horns',
    slot: 'hat',
    rarity: 'epic',
    genre: 'horror'
  }, {
    id: 'hat_crown',
    slot: 'hat',
    rarity: 'legendary'
  }, {
    id: 'hat_halo',
    slot: 'hat',
    rarity: 'legendary'
  },
  // Очки
  {
    id: 'gl_round',
    slot: 'glasses',
    rarity: 'common'
  }, {
    id: 'gl_sun',
    slot: 'glasses',
    rarity: 'common'
  }, {
    id: 'gl_heart',
    slot: 'glasses',
    rarity: 'uncommon',
    genre: 'romance'
  }, {
    id: 'gl_3d',
    slot: 'glasses',
    rarity: 'uncommon'
  }, {
    id: 'gl_ski',
    slot: 'glasses',
    rarity: 'rare'
  }, {
    id: 'gl_monocle',
    slot: 'glasses',
    rarity: 'rare'
  }, {
    id: 'gl_visor',
    slot: 'glasses',
    rarity: 'epic',
    genre: 'scifi'
  }, {
    id: 'gl_pixel',
    slot: 'glasses',
    rarity: 'legendary'
  },
  // Одежда
  {
    id: 'cl_scarf',
    slot: 'clothes',
    rarity: 'common'
  }, {
    id: 'cl_bandana',
    slot: 'clothes',
    rarity: 'common'
  }, {
    id: 'cl_sweater',
    slot: 'clothes',
    rarity: 'uncommon'
  }, {
    id: 'cl_hoodie',
    slot: 'clothes',
    rarity: 'uncommon'
  }, {
    id: 'cl_tie',
    slot: 'clothes',
    rarity: 'uncommon'
  }, {
    id: 'cl_raincoat',
    slot: 'clothes',
    rarity: 'rare'
  }, {
    id: 'cl_cape',
    slot: 'clothes',
    rarity: 'rare',
    genre: 'action'
  }, {
    id: 'cl_tuxedo',
    slot: 'clothes',
    rarity: 'epic',
    genre: 'romance'
  }, {
    id: 'cl_spacesuit',
    slot: 'clothes',
    rarity: 'epic',
    genre: 'scifi'
  }, {
    id: 'cl_ghost',
    slot: 'clothes',
    rarity: 'epic',
    genre: 'horror'
  }, {
    id: 'cl_armor',
    slot: 'clothes',
    rarity: 'legendary'
  },
  // Аксессуары
  {
    id: 'ac_bell',
    slot: 'accessory',
    rarity: 'common'
  }, {
    id: 'ac_bowtie',
    slot: 'accessory',
    rarity: 'common'
  }, {
    id: 'ac_headphones',
    slot: 'accessory',
    rarity: 'uncommon'
  }, {
    id: 'ac_backpack',
    slot: 'accessory',
    rarity: 'uncommon'
  }, {
    id: 'ac_rose',
    slot: 'accessory',
    rarity: 'uncommon',
    genre: 'romance'
  }, {
    id: 'ac_medal',
    slot: 'accessory',
    rarity: 'rare'
  }, {
    id: 'ac_blaster',
    slot: 'accessory',
    rarity: 'rare',
    genre: 'action'
  }, {
    id: 'ac_raygun',
    slot: 'accessory',
    rarity: 'epic',
    genre: 'scifi'
  }, {
    id: 'ac_bat_wings',
    slot: 'accessory',
    rarity: 'epic',
    genre: 'horror'
  }, {
    id: 'ac_angel_wings',
    slot: 'accessory',
    rarity: 'legendary'
  },
  // Скины (перекраска)
  {
    id: 'sk_ash',
    slot: 'skin',
    rarity: 'common'
  }, {
    id: 'sk_ginger',
    slot: 'skin',
    rarity: 'common'
  }, {
    id: 'sk_snow',
    slot: 'skin',
    rarity: 'common'
  }, {
    id: 'sk_cocoa',
    slot: 'skin',
    rarity: 'common'
  }, {
    id: 'sk_candy',
    slot: 'skin',
    rarity: 'uncommon'
  }, {
    id: 'sk_ice',
    slot: 'skin',
    rarity: 'uncommon'
  }, {
    id: 'sk_neon',
    slot: 'skin',
    rarity: 'rare'
  }, {
    id: 'sk_retro',
    slot: 'skin',
    rarity: 'rare'
  }, {
    id: 'sk_shadow',
    slot: 'skin',
    rarity: 'rare'
  }, {
    id: 'sk_golden',
    slot: 'skin',
    rarity: 'epic'
  }, {
    id: 'sk_ghost',
    slot: 'skin',
    rarity: 'epic'
  }, {
    id: 'sk_lava',
    slot: 'skin',
    rarity: 'epic'
  }, {
    id: 'sk_galaxy',
    slot: 'skin',
    rarity: 'legendary'
  }, {
    id: 'sk_rainbow',
    slot: 'skin',
    rarity: 'legendary'
  }];
  var SLOTS = ['skin', 'hat', 'glasses', 'clothes', 'accessory'];
  function item(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }

  // Палитры скинов: функция (coat) -> coat. fx — особый эффект при отрисовке.
  var SKINS = {
    sk_ash: {
      base: '#7d828c',
      second: '#4b4f58',
      light: '#d5d8de'
    },
    sk_ginger: {
      base: '#e8893a',
      second: '#b45a1c',
      light: '#fde2c4'
    },
    sk_snow: {
      base: '#f7f8fb',
      second: '#d6dae3',
      light: '#ffffff'
    },
    sk_cocoa: {
      base: '#7b5238',
      second: '#4e3122',
      light: '#e3cbb2'
    },
    sk_candy: {
      base: '#ffb3d1',
      second: '#9fe7d7',
      light: '#fff0f7'
    },
    sk_ice: {
      base: '#bfe9ff',
      second: '#79c3ec',
      light: '#f2fbff',
      eye: '#3f8fff'
    },
    sk_neon: {
      base: '#24203a',
      second: '#ff3ec8',
      light: '#3bf3ff',
      eye: '#3bf3ff',
      fx: 'neon'
    },
    sk_retro: {
      base: '#8bac0f',
      second: '#306230',
      light: '#cadc9f',
      eye: '#0f380f',
      fx: 'retro'
    },
    sk_shadow: {
      base: '#1d1c26',
      second: '#0f0e15',
      light: '#3a3850',
      eye: '#ff4d6d',
      fx: 'shadow'
    },
    sk_golden: {
      base: '#f5c542',
      second: '#c68b17',
      light: '#fff2b0',
      eye: '#7a3e00',
      fx: 'gold'
    },
    sk_ghost: {
      base: '#dfe8ff',
      second: '#aebbe0',
      light: '#ffffff',
      eye: '#6a7cff',
      fx: 'ghost'
    },
    sk_lava: {
      base: '#3a1f1a',
      second: '#ff6a1a',
      light: '#ffb23d',
      eye: '#ffd23d',
      fx: 'lava'
    },
    sk_galaxy: {
      base: '#2b1f5c',
      second: '#7b4dff',
      light: '#ff9bf0',
      eye: '#9ff3ff',
      fx: 'galaxy'
    },
    sk_rainbow: {
      base: '#ff6b6b',
      second: '#6bc5ff',
      light: '#ffffff',
      eye: '#3a2a6b',
      fx: 'rainbow'
    }
  };

  // ---------- Игрушки ----------
  // play: тип мини-игры в мире; species: кому особенно нравится
  var TOYS = [{
    id: 'toy_ball',
    rarity: 'common',
    play: 'chase'
  }, {
    id: 'toy_yarn',
    rarity: 'common',
    play: 'bat',
    species: 'cat'
  }, {
    id: 'toy_bone',
    rarity: 'common',
    play: 'fetch',
    species: 'dog'
  }, {
    id: 'toy_mouse',
    rarity: 'uncommon',
    play: 'chase',
    species: 'cat'
  }, {
    id: 'toy_frisbee',
    rarity: 'uncommon',
    play: 'fetch',
    species: 'dog'
  }, {
    id: 'toy_feather',
    rarity: 'uncommon',
    play: 'bat',
    species: 'cat'
  }, {
    id: 'toy_duck',
    rarity: 'rare',
    play: 'chase'
  }, {
    id: 'toy_laser',
    rarity: 'rare',
    play: 'laser'
  }, {
    id: 'toy_robot',
    rarity: 'epic',
    play: 'chase'
  }, {
    id: 'toy_golden_ball',
    rarity: 'legendary',
    play: 'chase'
  }];
  function toy(id) {
    for (var i = 0; i < TOYS.length; i++) if (TOYS[i].id === id) return TOYS[i];
    return TOYS[0];
  }

  // ---------- Угощения ----------
  // food — сытость, mood — настроение, xp — опыт
  var TREATS = [{
    id: 'tr_kibble',
    rarity: 'common',
    food: 8,
    mood: 2,
    xp: 1
  }, {
    id: 'tr_fish',
    rarity: 'common',
    food: 15,
    mood: 6,
    xp: 3
  }, {
    id: 'tr_bone',
    rarity: 'common',
    food: 15,
    mood: 6,
    xp: 3
  }, {
    id: 'tr_milk',
    rarity: 'uncommon',
    food: 12,
    mood: 10,
    xp: 4
  }, {
    id: 'tr_cookie',
    rarity: 'uncommon',
    food: 10,
    mood: 14,
    xp: 5
  }, {
    id: 'tr_sushi',
    rarity: 'rare',
    food: 25,
    mood: 18,
    xp: 8
  }, {
    id: 'tr_steak',
    rarity: 'rare',
    food: 35,
    mood: 15,
    xp: 8
  }, {
    id: 'tr_cake',
    rarity: 'epic',
    food: 30,
    mood: 30,
    xp: 15
  }, {
    id: 'tr_golden_fish',
    rarity: 'legendary',
    food: 60,
    mood: 40,
    xp: 40
  }];
  function treat(id) {
    for (var i = 0; i < TREATS.length; i++) if (TREATS[i].id === id) return TREATS[i];
    return null;
  }

  // Найденные «предметы» случайных событий (приносит пользователю)
  var TRINKETS = ['trinket_sock', 'trinket_leaf', 'trinket_coin', 'trinket_button', 'trinket_popcorn', 'trinket_remote', 'trinket_ticket', 'trinket_star'];

  // Генерация питомца. Вся внешность выводится из seed детерминированно (поэтому подарочный код
  // короткий: достаточно передать seed). Комбинаций: 25 пород × окрасы × узоры × глаза ×
  // 10 особенностей (2^10) × 8 черт характера — практически неповторимо.

  var NAMES = {
    cat: ['Сніжок', 'Мурчик', 'Пухнастик', 'Барсик', 'Луна', 'Мася', 'Пиксель', 'Тоша', 'Сімба', 'Ряжанка', 'Зефір', 'Кекс', 'Ватсон', 'Ночка', 'Персик', 'Бусинка'],
    dog: ['Бублик', 'Рекс', 'Бім', 'Лайка', 'Чапа', 'Тузик', 'Пончик', 'Джек', 'Хатіко', 'Ласка', 'Кокос', 'Арчі', 'Бадді', 'Жужа', 'Граф', 'Коржик']
  };

  // Вероятность породы: по редкости
  function breedWeight(b) {
    return RARITIES[rarityIndex(b.rarity)].weight;
  }
  function genesFromSeed(seed, forceSpecies) {
    var r = rng32(seed);
    var species = forceSpecies || (r() < 0.5 ? 'cat' : 'dog');
    var pool = [];
    for (var i = 0; i < BREEDS.length; i++) if (BREEDS[i].species === species && !BREEDS[i].special) pool.push(BREEDS[i]);
    var b = weighted(pool, breedWeight, r);
    var coat = pick(b.coats, r);
    var pattern = pick(b.patterns, r);
    var eye = pick(b.eyes, r);
    var features = [];
    for (i = 0; i < FEATURES.length; i++) {
      var f = FEATURES[i];
      if (f.species && f.species !== species) {
        r();
        continue;
      }
      if (r() < f.chance) features.push(f.id);
    }
    var eyes = [eye, eye];
    if (features.indexOf('heterochromia') !== -1) {
      var other = pick(['blue', 'green', 'amber', 'ice', 'yellow'], r);
      if (other === eye) other = eye === 'blue' ? 'amber' : 'blue';
      eyes = [eye, other];
    }
    var traits = {};
    for (i = 0; i < TRAITS.length; i++) traits[TRAITS[i]] = Math.round(r() * 100) / 100;
    // Видовые склонности: кошки любопытнее и вреднее, собаки общительнее и преданнее
    if (species === 'cat') {
      traits.curious = Math.min(1, traits.curious + 0.2);
      traits.mischief = Math.min(1, traits.mischief + 0.15);
      traits.lazy = Math.min(1, traits.lazy + 0.1);
    } else {
      traits.social = Math.min(1, traits.social + 0.2);
      traits.affection = Math.min(1, traits.affection + 0.2);
      traits.playful = Math.min(1, traits.playful + 0.1);
    }
    var sex = r() < 0.5 ? 'm' : 'f';
    var names = NAMES[species];
    var name = names[Math.floor(r() * names.length)];
    // Небольшой разброс пропорций — даже одна порода выглядит по-разному
    var size = 0.92 + r() * 0.16;

    // Редкость питомца: порода + редкие особенности
    var ri = rarityIndex(b.rarity);
    if (features.indexOf('heterochromia') !== -1) ri++;
    if (features.indexOf('star_mark') !== -1) ri += 2;
    if (ri > 4) ri = 4;
    return {
      seed: seed >>> 0,
      species: species,
      breed: b.id,
      coat: coat,
      pattern: pattern,
      eyes: eyes,
      features: features,
      traits: traits,
      sex: sex,
      name: name,
      size: Math.round(size * 100) / 100,
      rarity: RARITIES[ri].id
    };
  }
  function createPet(opts) {
    opts = opts || {};
    var seed = typeof opts.seed === 'number' ? opts.seed >>> 0 : randomSeed();
    var g = genesFromSeed(seed, opts.species);
    var t = now();
    return {
      id: uid('p'),
      seed: g.seed,
      species: g.species,
      breed: g.breed,
      coat: g.coat,
      pattern: g.pattern,
      eyes: g.eyes,
      features: g.features,
      traits: g.traits,
      sex: g.sex,
      size: g.size,
      rarity: g.rarity,
      name: opts.name || g.name,
      origin: opts.origin || 'start',
      bornAt: t,
      views: 0,
      xp: 0,
      level: 1,
      stage: 0,
      stageAt: [t],
      fullness: 70,
      mood: 70,
      energy: 80,
      affection: 40,
      emotions: {
        joy: 30,
        sadness: 0,
        anger: 0,
        curiosity: 40,
        playful: 40,
        resentment: 0,
        surprise: 0,
        fear: 0,
        love: 0,
        brave: 0
      },
      genreMood: null,
      genreViews: {},
      equipped: {
        skin: null,
        hat: null,
        glasses: null,
        clothes: null,
        accessory: null
      },
      history: [{
        ts: t,
        type: 'born',
        origin: opts.origin || 'start'
      }],
      lastInteraction: t,
      lastKibble: 0,
      petsToday: 0,
      petsDay: '',
      xpToday: 0
    };
  }

  // Описание характера: две сильнейшие черты
  function topTraits(pet) {
    var list = [];
    for (var k in pet.traits) list.push([k, pet.traits[k]]);
    list.sort(function (a, b) {
      return b[1] - a[1];
    });
    return [list[0][0], list[1][0]];
  }

  // ---------- Особые питомцы (подарочные коды) ----------
  // Внешность и характер заданы вручную, а не из seed.
  var SPECIALS = {
    misha: {
      species: 'cat',
      breed: 'cat_euro',
      coat: 'misha',
      pattern: 'stripes',
      eyes: ['chartreuse', 'chartreuse'],
      features: ['white_chest', 'tiny_fang'],
      sex: 'm',
      size: 1.04,
      rarity: 'epic',
      name: 'Міша',
      names: ['Міша', 'Миша', 'Misha'],
      // очень вредный, злюка, иногда добрый, очень активный
      traits: {
        playful: 0.95,
        lazy: 0.08,
        curious: 0.9,
        mischief: 1,
        affection: 0.22,
        brave: 0.95,
        glutton: 0.7,
        social: 0.35
      },
      grumpy: true
    }
  };
  function createSpecial(id, name) {
    var sp = SPECIALS[id];
    if (!sp) return null;
    var p = createPet({
      species: sp.species,
      origin: 'gift',
      name: name || sp.name
    });
    p.special = id;
    p.breed = sp.breed;
    p.coat = sp.coat;
    p.pattern = sp.pattern;
    p.eyes = sp.eyes.slice();
    p.features = sp.features.slice();
    p.sex = sp.sex;
    p.size = sp.size;
    p.rarity = sp.rarity;
    for (var k in sp.traits) p.traits[k] = sp.traits[k];
    p.energy = 95;
    p.emotions.playful = 70;
    p.emotions.anger = 20;
    return p;
  }

  // Вредина: особый Миша или кот с очень высокой вредностью и низкой лаской
  function isGrumpy(p) {
    if (!p) return false;
    if (p.special && SPECIALS[p.special] && SPECIALS[p.special].grumpy) return true;
    return p.traits && p.traits.mischief > 0.9 && p.traits.affection < 0.2;
  }

  // Достижения. value(s) — текущее значение из общей статистики s (state.stats + вычисляемые поля),
  // goal — цель, reward — награда: { item } | { treat, count } | { capsule: 1 } | { toy }.

  var ACHIEVEMENTS = [{
    id: 'ach_first_view',
    goal: 1,
    value: function value(s) {
      return s.views;
    },
    reward: {
      treat: 'tr_fish',
      count: 2
    }
  }, {
    id: 'ach_views_10',
    goal: 10,
    value: function value(s) {
      return s.views;
    },
    reward: {
      item: 'ac_medal'
    }
  }, {
    id: 'ach_views_50',
    goal: 50,
    value: function value(s) {
      return s.views;
    },
    reward: {
      capsule: 1
    }
  }, {
    id: 'ach_views_100',
    goal: 100,
    value: function value(s) {
      return s.views;
    },
    reward: {
      item: 'hat_crown'
    }
  }, {
    id: 'ach_movie_night',
    goal: 1,
    value: function value(s) {
      return s.movies;
    },
    reward: {
      treat: 'tr_steak',
      count: 1
    }
  }, {
    id: 'ach_binge',
    goal: 3,
    value: function value(s) {
      return s.bestDayViews;
    },
    reward: {
      treat: 'tr_cake',
      count: 1
    }
  }, {
    id: 'ach_night_owl',
    goal: 1,
    value: function value(s) {
      return s.nightViews;
    },
    reward: {
      item: 'hat_wizard'
    }
  }, {
    id: 'ach_teen',
    goal: 1,
    value: function value(s) {
      return s.teens;
    },
    reward: {
      item: 'ac_bowtie'
    }
  }, {
    id: 'ach_adult',
    goal: 1,
    value: function value(s) {
      return s.adults;
    },
    reward: {
      capsule: 1
    }
  }, {
    id: 'ach_level_10',
    goal: 10,
    value: function value(s) {
      return s.maxLevel;
    },
    reward: {
      item: 'gl_monocle'
    }
  }, {
    id: 'ach_pets_100',
    goal: 100,
    value: function value(s) {
      return s.pets;
    },
    reward: {
      item: 'hat_halo'
    }
  }, {
    id: 'ach_pets_10',
    goal: 10,
    value: function value(s) {
      return s.pets;
    },
    reward: {
      treat: 'tr_milk',
      count: 2
    }
  }, {
    id: 'ach_play_20',
    goal: 20,
    value: function value(s) {
      return s.games;
    },
    reward: {
      toy: 'toy_laser'
    }
  }, {
    id: 'ach_feed_10',
    goal: 10,
    value: function value(s) {
      return s.treatsFed;
    },
    reward: {
      treat: 'tr_sushi',
      count: 2
    }
  }, {
    id: 'ach_wardrobe_10',
    goal: 10,
    value: function value(s) {
      return s.itemsOwned;
    },
    reward: {
      item: 'gl_ski'
    }
  }, {
    id: 'ach_legendary',
    goal: 1,
    value: function value(s) {
      return s.legendaries;
    },
    reward: {
      treat: 'tr_golden_fish',
      count: 1
    }
  }, {
    id: 'ach_collector_3',
    goal: 3,
    value: function value(s) {
      return s.petCount;
    },
    reward: {
      toy: 'toy_robot'
    }
  }, {
    id: 'ach_genre_action',
    goal: 5,
    value: function value(s) {
      return s.genre_action || 0;
    },
    reward: {
      item: 'ac_blaster'
    }
  }, {
    id: 'ach_genre_comedy',
    goal: 5,
    value: function value(s) {
      return s.genre_comedy || 0;
    },
    reward: {
      item: 'hat_party'
    }
  }, {
    id: 'ach_genre_horror',
    goal: 5,
    value: function value(s) {
      return s.genre_horror || 0;
    },
    reward: {
      item: 'cl_ghost'
    }
  }, {
    id: 'ach_genre_scifi',
    goal: 5,
    value: function value(s) {
      return s.genre_scifi || 0;
    },
    reward: {
      item: 'hat_space'
    }
  }, {
    id: 'ach_genre_romance',
    goal: 5,
    value: function value(s) {
      return s.genre_romance || 0;
    },
    reward: {
      item: 'gl_heart'
    }
  }, {
    id: 'ach_trinkets',
    goal: 10,
    value: function value(s) {
      return s.trinkets;
    },
    reward: {
      toy: 'toy_golden_ball'
    }
  }, {
    id: 'ach_trailers',
    goal: 5,
    value: function value(s) {
      return s.trailers;
    },
    reward: {
      item: 'gl_3d'
    }
  }, {
    id: 'ach_friends',
    goal: 50,
    value: function value(s) {
      return s.bestFriendship;
    },
    reward: {
      item: 'ac_angel_wings'
    }
  }, {
    id: 'ach_gift',
    goal: 1,
    value: function value(s) {
      return s.giftsSent + s.giftsReceived;
    },
    reward: {
      item: 'hat_santa'
    }
  }];

  // Реестр жанров. Определение жанра — по TMDB genre id (карточки Lampa приходят из TMDB:
  // movie.genres = [{id, name}] в полной карточке, genre_ids = [..] в списках) и, запасным путём,
  // по названию жанра. Новый жанр добавляется вызовом registerGenre() (в т.ч. из других плагинов:
  // window.LampaPet.registerGenre({...})).
  //
  // behaviors — имена поведений из world/behaviors.js, которые жанр «включает».
  // emotion — эмоции, которые получает питомец; items — предметы, которые может дать просмотр этого жанра.

  var GENRES = [];
  function registerGenre(def) {
    if (!def || !def.id) return;
    for (var i = 0; i < GENRES.length; i++) {
      if (GENRES[i].id === def.id) {
        GENRES[i] = def;
        return;
      }
    }
    GENRES.push(def);
  }
  function genres() {
    return GENRES;
  }
  function genre(id) {
    for (var i = 0; i < GENRES.length; i++) if (GENRES[i].id === id) return GENRES[i];
    return null;
  }
  registerGenre({
    id: 'action',
    tmdb: [28, 10752, 10759, 37],
    names: ['боевик', 'бойовик', 'action', 'военный', 'вестерн', 'western', 'war'],
    emotion: {
      brave: 30,
      playful: 10,
      anger: 5
    },
    behaviors: ['shootout', 'combat_roll', 'karate'],
    items: ['hat_headband', 'ac_blaster', 'cl_cape', 'hat_cowboy'],
    color: '#ff5a4f'
  });
  registerGenre({
    id: 'comedy',
    tmdb: [35],
    names: ['комедия', 'комедія', 'comedy'],
    emotion: {
      joy: 30,
      playful: 20
    },
    behaviors: ['dance', 'pratfall', 'silly_jump'],
    items: ['hat_party', 'gl_3d', 'tr_cookie'],
    color: '#ffd23d'
  });
  registerGenre({
    id: 'horror',
    tmdb: [27, 53, 9648],
    names: ['ужасы', 'жахи', 'horror', 'триллер', 'трилер', 'thriller', 'детектив', 'mystery'],
    emotion: {
      fear: 45,
      surprise: 15
    },
    behaviors: ['hide_scared', 'tremble', 'startle'],
    items: ['hat_horns', 'cl_ghost', 'ac_bat_wings'],
    color: '#8a7bff'
  });
  registerGenre({
    id: 'scifi',
    tmdb: [878, 10765, 14],
    names: ['фантастика', 'science fiction', 'sci-fi', 'фэнтези', 'фентезі', 'fantasy', 'sci-fi & fantasy'],
    emotion: {
      curiosity: 35,
      playful: 10
    },
    behaviors: ['portal', 'jetpack', 'raygun'],
    items: ['hat_space', 'gl_visor', 'cl_spacesuit', 'ac_raygun'],
    color: '#3bd5ff'
  });
  registerGenre({
    id: 'romance',
    tmdb: [10749, 18],
    names: ['мелодрама', 'romance', 'драма', 'drama'],
    emotion: {
      love: 35,
      sadness: 12
    },
    behaviors: ['romantic', 'sad_sigh', 'hug_poster'],
    items: ['gl_heart', 'ac_rose', 'cl_tuxedo'],
    color: '#ff6fae'
  });
  registerGenre({
    id: 'family',
    tmdb: [16, 10751, 10762],
    names: ['мультфильм', 'мультфільм', 'animation', 'семейный', 'сімейний', 'family', 'kids', 'детский'],
    emotion: {
      joy: 20,
      playful: 25
    },
    behaviors: ['dance', 'silly_jump'],
    items: ['hat_flower', 'toy_duck'],
    color: '#6be38f'
  });

  // Определяет жанры карточки TMDB. Возвращает массив id из реестра (по убыванию приоритета).
  function detectGenres(card) {
    var out = [];
    if (!card) return out;
    var ids = [];
    var names = [];
    var i, j;
    if (card.genres && card.genres.length) {
      for (i = 0; i < card.genres.length; i++) {
        var g = card.genres[i];
        if (typeof g === 'number') ids.push(g);else if (g) {
          if (g.id) ids.push(+g.id);
          if (g.name) names.push(String(g.name).toLowerCase());
        }
      }
    }
    if (card.genre_ids && card.genre_ids.length) for (i = 0; i < card.genre_ids.length; i++) ids.push(+card.genre_ids[i]);
    for (i = 0; i < GENRES.length; i++) {
      var def = GENRES[i];
      var hit = false;
      for (j = 0; j < ids.length && !hit; j++) if (def.tmdb && def.tmdb.indexOf(ids[j]) !== -1) hit = true;
      for (j = 0; j < names.length && !hit; j++) {
        for (var k = 0; k < (def.names || []).length; k++) {
          if (names[j].indexOf(def.names[k]) !== -1) {
            hit = true;
            break;
          }
        }
      }
      if (hit) out.push(def.id);
    }
    // Порядок: сначала жанр из первого TMDB-жанра карточки (обычно основной)
    if (ids.length && out.length > 1) {
      var first = null;
      for (i = 0; i < GENRES.length && !first; i++) if (out.indexOf(GENRES[i].id) !== -1 && GENRES[i].tmdb.indexOf(ids[0]) !== -1) first = GENRES[i].id;
      if (first) {
        out.splice(out.indexOf(first), 1);
        out.unshift(first);
      }
    }
    return out;
  }

  // Модель игры: питомцы, инвентарь, кормление просмотрами, рост, уровни, эмоции, лут, достижения.
  // Всё, что меняет состояние, проходит через этот модуль и сохраняется (storage.js).

  var bus = Emitter();
  var MAX_PETS = 12;
  var STAGE_VIEWS = 3; // каждые 3 засчитанных просмотра — следующий этап
  var KIBBLE_COOLDOWN = 3 * 3600 * 1000;
  var MIN = 60000;
  var S$2 = null; // текущее состояние

  // id питомцев, которые сейчас гуляют в интерфейсе (заполняет world.js; не сохраняется)
  var shownIds = {};
  var DEFAULT_SETTINGS = {
    enabled: true,
    size: 'auto',
    // small | normal | large | auto
    fps: 'auto',
    // auto | 30 | 20 | 12
    sounds: true,
    volume: 40,
    mischief: 'normal',
    // off | rare | normal | often
    home: 'banners',
    // banners — живёт на постерах и кнопках | floor — внизу экрана
    companions: 0,
    // сколько дополнительных питомцев гуляет вместе с активным (0..2)
    trailerBuddy: true,
    // смотреть трейлеры вместе
    voice: false,
    // реакция на голос через микрофон (только по согласию)
    pointer: true,
    // клик/тап по питомцу (на ТВ не используется)
    allowScratch: true,
    allowNudge: true,
    allowTitles: true,
    allowClimb: true,
    allowGenre: true,
    allowRoam: true,
    giftServer: '',
    weather: true,
    // настоящая погода (Open-Meteo) и её эффекты на экране
    weatherCity: 'kyiv'
  };
  function freshState() {
    var t = now();
    var p = createPet({
      origin: 'start'
    });
    return {
      v: SCHEMA,
      deviceId: uid('d'),
      createdAt: t,
      activeId: p.id,
      pets: [p],
      inventory: {
        items: {},
        toys: {
          toy_ball: 1
        },
        treats: {
          tr_fish: 2
        },
        trinkets: {},
        capsules: 0
      },
      selectedToy: 'toy_ball',
      stats: {
        views: 0,
        movies: 0,
        episodes: 0,
        shorts: 0,
        trailers: 0,
        nightViews: 0,
        dayKey: '',
        dayViews: 0,
        bestDayViews: 0,
        pets: 0,
        games: 0,
        treatsFed: 0,
        trinkets: 0,
        giftsSent: 0,
        giftsReceived: 0,
        teens: 0,
        adults: 0,
        legendaries: 0,
        watchMinutes: 0
      },
      counted: {},
      memory: {
        watched: {},
        opened: {},
        genres: {}
      },
      achievements: {},
      feedLog: [],
      settings: extend({}, DEFAULT_SETTINGS),
      sleepUntil: 0,
      hiddenUntil: 0,
      lastSeen: t,
      lastTick: t,
      friendships: {},
      gifts: {
        sent: [],
        received: []
      },
      notices: []
    };
  }

  // Догоняем недостающие поля (миграции между версиями)
  function repair(s) {
    var f = freshState();
    for (var k in f) if (!(k in s)) s[k] = f[k];
    s.settings = extend({}, DEFAULT_SETTINGS, s.settings || {});
    // v4: компаньоны по умолчанию выключены — на экране один питомец (кто хочет, включит в настройках)
    if (!s.mig4) {
      s.mig4 = true;
      if (+s.settings.companions === 1) s.settings.companions = 0;
    }
    s.stats = extend({}, f.stats, s.stats || {});
    s.memory = extend({
      watched: {},
      opened: {},
      genres: {}
    }, s.memory || {});
    s.inventory = extend({
      items: {},
      toys: {},
      treats: {},
      trinkets: {},
      capsules: 0
    }, s.inventory || {});
    var tmpl = createPet({
      seed: 1
    });
    for (var i = 0; i < s.pets.length; i++) {
      var p = s.pets[i];
      for (k in tmpl) if (!(k in p)) p[k] = JSON.parse(JSON.stringify(tmpl[k]));
      p.emotions = extend({}, tmpl.emotions, p.emotions || {});
      p.equipped = extend({}, tmpl.equipped, p.equipped || {});
      p.stage = Math.max(Math.min(2, p.stage | 0), stageFor(p.views | 0));
    }
    if (!s.pets.length) s.pets.push(createPet({
      origin: 'start'
    }));
    if (!find(s.pets, function (p) {
      return p.id === s.activeId;
    })) s.activeId = s.pets[0].id;
    s.v = SCHEMA;
    return s;
  }
  function init$5() {
    var res = load$1();
    var recovered = res.source === 'backup';
    if (res.state) S$2 = repair(res.state);else {
      S$2 = freshState();
      S$2.firstRun = true;
    }
    catchUp(true);
    saveNow(S$2);
    if (recovered) bus.emit('recovered', {});
    return S$2;
  }
  function get() {
    return S$2;
  }
  function settings() {
    return S$2.settings;
  }
  function setSetting(name, value) {
    S$2.settings[name] = value;
    save();
    bus.emit('settings', {
      name: name,
      value: value
    });
  }
  function save(immediate) {
    if (!S$2) return;
    if (immediate) saveNow(S$2);else save$1(S$2);
  }
  function flush() {
    flush$1();
  }

  // ---------- Питомцы ----------

  function pets() {
    return S$2.pets;
  }
  function active() {
    return find(S$2.pets, function (p) {
      return p.id === S$2.activeId;
    }) || S$2.pets[0];
  }
  function pet(id) {
    return find(S$2.pets, function (p) {
      return p.id === id;
    });
  }
  function setActive(id) {
    if (!pet(id) || S$2.activeId === id) return;
    S$2.activeId = id;
    save(true);
    bus.emit('active', {
      id: id
    });
    bus.emit('change', {});
  }
  function rename(id, name) {
    var p = pet(id);
    name = String(name || '').replace(/[<>]/g, '').trim().slice(0, 18);
    if (!p || !name) return false;
    p.name = name;
    history(p, 'rename', {
      name: name
    });
    save(true);
    bus.emit('change', {});
    return true;
  }
  function history(p, type, data) {
    p.history.push(extend({
      ts: now(),
      type: type
    }, data || {}));
    if (p.history.length > 80) p.history.splice(0, p.history.length - 80);
  }
  function addPet(p) {
    if (S$2.pets.length >= MAX_PETS) return false;
    S$2.pets.push(p);
    bus.emit('pet-added', {
      pet: p
    });
    bus.emit('change', {});
    checkAchievements();
    save(true);
    return true;
  }
  function removePet(id) {
    var i = findIndex(S$2.pets, function (p) {
      return p.id === id;
    });
    if (i === -1 || S$2.pets.length <= 1) return null;
    var p = S$2.pets.splice(i, 1)[0];
    if (S$2.activeId === id) S$2.activeId = S$2.pets[0].id;
    for (var k in S$2.friendships) if (k.indexOf(id) !== -1) delete S$2.friendships[k];
    save(true);
    bus.emit('active', {
      id: S$2.activeId
    });
    bus.emit('change', {});
    return p;
  }

  // Открыть капсулу питомца — новый питомец в коллекцию
  function openCapsule() {
    if (S$2.inventory.capsules <= 0) return null;
    if (S$2.pets.length >= MAX_PETS) return null;
    S$2.inventory.capsules--;
    var p = createPet({
      origin: 'capsule'
    });
    addPet(p);
    return p;
  }

  // ---------- Уровни и стадии ----------

  function xpForNext(level) {
    return 20 + 10 * (level - 1);
  }
  function stageFor(views) {
    if (views >= STAGE_VIEWS * 2) return 2;
    if (views >= STAGE_VIEWS) return 1;
    return 0;
  }
  function addXp(p, amount, capped) {
    if (capped) {
      var day = dayKey();
      if (p.xpDay !== day) {
        p.xpDay = day;
        p.xpToday = 0;
      }
      // Ограничение «бытового» опыта (поглаживания, игры), чтобы основой оставались просмотры
      var left = Math.max(0, 40 - p.xpToday);
      amount = Math.min(amount, left);
      p.xpToday += amount;
    }
    if (amount <= 0) return;
    p.xp += amount;
    var up = false;
    while (p.xp >= xpForNext(p.level)) {
      p.xp -= xpForNext(p.level);
      p.level++;
      up = true;
      history(p, 'level', {
        level: p.level
      });
    }
    if (up) {
      bus.emit('levelup', {
        pet: p,
        level: p.level
      });
      checkAchievements();
    }
  }
  function updateStage(p) {
    var st = stageFor(p.views);
    if (st > p.stage) {
      var from = p.stage;
      p.stage = st;
      p.stageAt[st] = now();
      history(p, 'stage', {
        stage: st
      });
      if (st === 1) S$2.stats.teens++;
      if (st === 2) S$2.stats.adults++;
      bus.emit('grow', {
        pet: p,
        from: from,
        to: st
      });
    }
  }

  // ---------- Эмоции ----------
  // Переходные эмоции затухают со временем; базовые шкалы (сытость, энергия, привязанность) меняются медленно.

  function emote(p, deltas) {
    for (var k in deltas) {
      if (k === 'mood') p.mood = clamp(p.mood + deltas[k], 0, 100);else if (k === 'affection') p.affection = clamp(p.affection + deltas[k], 0, 100);else if (k === 'energy') p.energy = clamp(p.energy + deltas[k], 0, 100);else if (k === 'fullness') p.fullness = clamp(p.fullness + deltas[k], 0, 100);else p.emotions[k] = clamp((p.emotions[k] || 0) + deltas[k], 0, 100);
    }
    bus.emit('emotion', {
      pet: p
    });
  }

  // Отображаемые эмоции (9 из ТЗ + страх и влюблённость)
  function emotionMap(p) {
    var e = p.emotions;
    var night = isNight();
    return {
      joy: e.joy,
      sadness: Math.max(e.sadness, p.mood < 30 ? 60 - p.mood : 0),
      anger: e.anger,
      sleepy: clamp(100 - p.energy + (night ? 15 : 0), 0, 100),
      curiosity: e.curiosity,
      playful: e.playful,
      hunger: clamp(100 - p.fullness, 0, 100),
      resentment: e.resentment,
      surprise: e.surprise,
      fear: e.fear,
      love: e.love
    };
  }
  function dominantEmotion(p) {
    var m = emotionMap(p);
    // голод и сон «включаются» только при выраженной потребности
    if (m.hunger < 65) m.hunger *= 0.5;
    if (m.sleepy < 60) m.sleepy *= 0.5;
    var best = 'joy';
    var bv = -1;
    for (var k in m) {
      if (m[k] > bv) {
        bv = m[k];
        best = k;
      }
    }
    if (bv < 25) return p.mood > 55 ? 'joy' : 'calm';
    return best;
  }
  function isNight() {
    var h = new Date().getHours();
    return h >= 23 || h < 6;
  }

  // Тик модели. Вызывается раз в минуту (и при загрузке — «догоняющий» тик за время отсутствия).
  function catchUp(onLoad) {
    var t = now();
    var mins = (t - (S$2.lastTick || t)) / MIN;
    if (mins < 0) mins = 0;
    if (mins > 60 * 24 * 14) mins = 60 * 24 * 14;
    S$2.lastTick = t;
    var away = onLoad ? (t - (S$2.lastSeen || t)) / MIN : 0;
    var asleep = S$2.sleepUntil > t;
    for (var i = 0; i < S$2.pets.length; i++) {
      var p = S$2.pets[i];
      var isActive = p.id === S$2.activeId;
      var k = isActive ? 1 : 0.35;
      var e = p.emotions;
      // Голод: ~50 сытости в сутки. За время отсутствия не опускается ниже 12 — питомец не «умирает».
      var floor = onLoad ? 12 : 0;
      if (p.fullness > floor) p.fullness = Math.max(floor, p.fullness - 0.035 * mins * k);
      // Энергия: днём тратится, во сне и офлайн восстанавливается
      if (asleep || onLoad) p.energy = clamp(p.energy + 0.5 * mins, 0, 100);else p.energy = clamp(p.energy - 0.06 * mins * k, 0, 100);
      p.affection = clamp(p.affection - 0.01 * mins, 5, 100);
      // Затухание переходных эмоций (период полураспада ~12 минут)
      var decay = Math.pow(0.5, mins / 12);
      e.joy *= decay;
      e.surprise *= Math.pow(0.5, mins / 3);
      e.anger *= decay;
      e.fear *= decay;
      e.love *= Math.pow(0.5, mins / 30);
      e.sadness *= Math.pow(0.5, mins / 30);
      e.brave *= Math.pow(0.5, mins / 30);
      // Любопытство и игривость стремятся к уровню характера
      var cur = 25 + p.traits.curious * 50;
      var pl = 20 + p.traits.playful * 55 * (p.energy / 100);
      e.curiosity += (cur - e.curiosity) * (1 - Math.pow(0.5, mins / 20));
      e.playful += (pl - e.playful) * (1 - Math.pow(0.5, mins / 20));
      // Обида: копится без внимания больше 12 часов (с учётом отсутствия пользователя)
      var noAttention = (t - (p.lastInteraction || t)) / 3600000;
      if (noAttention > 12 && isActive) e.resentment = clamp(e.resentment + 0.05 * mins * k, 0, 85);else e.resentment *= Math.pow(0.5, mins / 240);
      // Общая шкала настроения стремится к «целевому» значению
      var target = 25 + p.fullness * 0.3 + p.affection * 0.3 + p.energy * 0.1 + e.joy * 0.2 - e.resentment * 0.5 - e.sadness * 0.2;
      target = clamp(target, 0, 100);
      p.mood += (target - p.mood) * (1 - Math.pow(0.5, mins / 15));
      p.mood = clamp(p.mood, 0, 100);
      if (p.genreMood && p.genreMood.until < t) p.genreMood = null;
    }
    if (S$2.sleepUntil && S$2.sleepUntil < t) S$2.sleepUntil = 0;
    if (S$2.hiddenUntil && S$2.hiddenUntil < t) S$2.hiddenUntil = 0;
    if (onLoad && away > 60 * 12) {
      var ap = active();
      if (ap) {
        emote(ap, {
          resentment: Math.min(60, (away / 60 - 12) * 2.5),
          sadness: 15
        });
        bus.emit('long-absence', {
          hours: Math.round(away / 60)
        });
      }
    }
    S$2.lastSeen = t;
  }

  // ---------- Взаимодействие ----------

  function touch(p) {
    p.lastInteraction = now();
  }
  function dayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  // ---------- Тренировки ----------
  var FIT_GAIN = {
    lift: {
      str: 3,
      sta: 1
    },
    run: {
      sta: 3,
      agi: 1
    },
    rope: {
      agi: 2,
      sta: 2
    },
    box: {
      str: 2,
      agi: 2
    },
    pushups: {
      str: 2,
      sta: 1
    },
    stretch: {
      agi: 2,
      sta: 0
    }
  };
  function fitness(p) {
    p = p || active();
    if (!p.fit) p.fit = {
      str: 0,
      sta: 0,
      agi: 0,
      sessions: 0,
      day: '',
      today: 0,
      last: 0
    };
    var f = p.fit;
    // без тренировок дольше 3 дней форма понемногу уходит (раз в день)
    var days = f.last ? Math.floor((now() - f.last) / 86400000) : 0;
    if (days > 3 && f.decayDay !== dayKey()) {
      f.decayDay = dayKey();
      f.str = Math.max(0, f.str - 1);
      f.sta = Math.max(0, f.sta - 1);
      f.agi = Math.max(0, f.agi - 1);
    }
    f.level = Math.min(5, Math.floor(f.str / 20));
    return f;
  }
  function canTrain(p) {
    p = p || active();
    if (isSleeping()) return {
      ok: false,
      why: 'sleep'
    };
    if (p.energy < 15) return {
      ok: false,
      why: 'tired'
    };
    if (p.fullness < 12) return {
      ok: false,
      why: 'hungry'
    };
    return {
      ok: true
    };
  }
  function train(kind, p, auto) {
    p = p || active();
    var g = FIT_GAIN[kind];
    if (!g || !canTrain(p).ok) return null;
    var f = fitness(p);
    var day = dayKey();
    if (f.day !== day) {
      f.day = day;
      f.today = 0;
    }
    var before = f.level;
    var mult = (f.today >= 6 ? 0.34 : 1) * (auto ? 0.5 : 1);
    var gain = {};
    for (var k in g) {
      if (!g[k]) continue;
      var v = Math.max(1, Math.round(g[k] * mult));
      gain[k] = Math.min(100, f[k] + v) - f[k];
      f[k] += gain[k];
    }
    f.today++;
    f.sessions++;
    f.last = now();
    f.level = Math.min(5, Math.floor(f.str / 20));
    emote(p, {
      energy: auto ? -5 : -10,
      fullness: auto ? -3 : -6,
      mood: 3,
      joy: 8
    });
    addXp(p, 2, true);
    save();
    return {
      gain: gain,
      level: f.level,
      levelUp: f.level > before
    };
  }
  function petPet(p) {
    p = p || active();
    touch(p);
    var day = dayKey();
    if (p.petsDay !== day) {
      p.petsDay = day;
      p.petsToday = 0;
    }
    p.petsToday++;
    S$2.stats.pets++;
    var wasOffended = p.emotions.resentment > 30;
    var tooMuch = p.petsToday > 25 && p.species === 'cat' && p.traits.affection < 0.5;
    if (tooMuch) emote(p, {
      anger: 15,
      mood: -2
    });else emote(p, {
      joy: 18,
      love: 6,
      affection: 5,
      mood: 4,
      resentment: -22,
      sadness: -10
    });
    addXp(p, 1, true);
    checkAchievements();
    save();
    var res = {
      pet: p,
      forgiven: wasOffended && p.emotions.resentment <= 30,
      annoyed: tooMuch
    };
    bus.emit('petted', res);
    return res;
  }

  // Бесплатная миска корма (не чаще раза в 3 часа) — дополнительное кормление пользователем
  function kibbleReadyIn(p) {
    p = p || active();
    return Math.max(0, (p.lastKibble || 0) + KIBBLE_COOLDOWN - now());
  }
  function feedKibble(p) {
    p = p || active();
    if (kibbleReadyIn(p) > 0) return null;
    p.lastKibble = now();
    return applyFood(p, {
      id: 'tr_kibble',
      kind: 'kibble',
      food: 10,
      mood: 3,
      xp: 1
    });
  }
  function feedTreat(id, p) {
    p = p || active();
    var tr = treat(id);
    if (!tr || !S$2.inventory.treats[id]) return null;
    S$2.inventory.treats[id]--;
    if (S$2.inventory.treats[id] <= 0) delete S$2.inventory.treats[id];
    S$2.stats.treatsFed++;
    return applyFood(p, {
      id: id,
      kind: 'treat',
      food: tr.food,
      mood: tr.mood,
      xp: tr.xp
    });
  }
  function applyFood(p, f) {
    touch(p);
    var wasHungry = p.fullness < 35;
    p.fullness = clamp(p.fullness + f.food, 0, 100);
    emote(p, {
      joy: 15 + f.mood,
      mood: f.mood,
      affection: 3,
      resentment: -10
    });
    addXp(p, f.xp, f.kind !== 'view');
    logFood({
      ts: now(),
      petId: p.id,
      kind: f.kind,
      id: f.id,
      title: f.title || '',
      food: f.food,
      xp: f.xp,
      genre: f.genre || null,
      loot: f.loot || []
    });
    checkAchievements();
    save(true);
    var res = {
      pet: p,
      food: f.food,
      kind: f.kind,
      id: f.id,
      wasHungry: wasHungry,
      loot: f.loot || []
    };
    bus.emit('fed', res);
    return res;
  }
  function logFood(entry) {
    S$2.feedLog.unshift(entry);
    if (S$2.feedLog.length > 60) S$2.feedLog.length = 60;
  }
  function played(p, toyId) {
    p = p || active();
    touch(p);
    S$2.stats.games++;
    emote(p, {
      joy: 20,
      playful: -25,
      energy: -6,
      affection: 4,
      mood: 6,
      resentment: -12
    });
    addXp(p, 3, true);
    checkAchievements();
    save();
  }
  function putToSleep(minutes) {
    S$2.sleepUntil = now() + (minutes || 60) * MIN;
    save(true);
    bus.emit('sleep', {
      until: S$2.sleepUntil
    });
  }
  function wakeUp$1() {
    S$2.sleepUntil = 0;
    save(true);
    bus.emit('wake', {});
  }
  function isSleeping() {
    return S$2.sleepUntil > now();
  }
  function hideFor(minutes) {
    S$2.hiddenUntil = minutes ? now() + minutes * MIN : 0;
    save(true);
    bus.emit('visibility', {});
  }
  function isHidden() {
    return !S$2.settings.enabled || S$2.hiddenUntil > now();
  }

  // ---------- Просмотры: главное питание ----------
  // info: { key, title, kind: 'movie'|'episode'|'short', minutes, genres: [], card }

  var VIEW_FOOD = {
    movie: 45,
    episode: 25,
    short: 10
  };
  var VIEW_XP = {
    movie: 30,
    episode: 18,
    short: 6
  };
  function isCounted(key) {
    return !!S$2.counted[key];
  }
  function countView(info) {
    if (!info || !info.key) return null;
    if (S$2.counted[info.key]) return null; // защита от повторного начисления
    var t = now();
    S$2.counted[info.key] = t;
    pruneCounted();
    // память питомца: что смотрели и какие жанры
    var mem = S$2.memory;
    if (info.cardId) mem.watched[info.cardId] = t;
    for (var gi = 0; info.genres && gi < info.genres.length; gi++) mem.genres[info.genres[gi]] = (mem.genres[info.genres[gi]] || 0) + 1;
    pruneMap(mem.watched, 400);
    var p = active();
    var st = S$2.stats;
    st.views++;
    st.watchMinutes += Math.round(info.minutes || 0);
    if (info.kind === 'movie') st.movies++;else if (info.kind === 'episode') st.episodes++;else st.shorts++;
    var day = dayKey();
    if (st.dayKey !== day) {
      st.dayKey = day;
      st.dayViews = 0;
    }
    st.dayViews++;
    if (st.dayViews > st.bestDayViews) st.bestDayViews = st.dayViews;
    if (isNight()) st.nightViews++;
    var g = info.genres && info.genres.length ? info.genres[0] : null;
    if (g) {
      st['genre_' + g] = (st['genre_' + g] || 0) + 1;
      p.genreViews[g] = (p.genreViews[g] || 0) + 1;
      var def = genre(g);
      if (def && S$2.settings.allowGenre) {
        p.genreMood = {
          id: g,
          until: t + 3 * 3600000,
          strength: info.kind === 'movie' ? 1 : 0.7
        };
        if (def.emotion) emote(p, def.emotion);
      }
    }
    p.views++;
    history(p, 'view', {
      title: info.title || '',
      kind: info.kind,
      genre: g
    });
    var loot = rollViewLoot(info, g);
    var res = applyFood(p, {
      id: 'view',
      kind: 'view',
      title: info.title,
      food: VIEW_FOOD[info.kind] || 10,
      mood: 8,
      xp: VIEW_XP[info.kind] || 5,
      genre: g,
      loot: loot
    });

    // Компаньоны тоже немного подкрепляются
    for (var i = 0; i < S$2.pets.length; i++) {
      if (S$2.pets[i] !== p && shownIds[S$2.pets[i].id]) S$2.pets[i].fullness = clamp(S$2.pets[i].fullness + (VIEW_FOOD[info.kind] || 10) * 0.4, 0, 100);
    }
    updateStage(p);
    checkAchievements();
    save(true);
    bus.emit('view', {
      pet: p,
      info: info,
      loot: loot,
      result: res
    });
    return res;
  }
  function pruneCounted() {
    var list = [];
    for (var k in S$2.counted) list.push([k, S$2.counted[k]]);
    if (list.length <= 500) return;
    list.sort(function (a, b) {
      return a[1] - b[1];
    });
    for (var i = 0; i < list.length - 500; i++) delete S$2.counted[list[i][0]];
  }
  function trailerWatched() {
    S$2.stats.trailers++;
    var p = active();
    emote(p, {
      joy: 8,
      curiosity: 10
    });
    checkAchievements();
    save();
  }

  // ---------- Лут ----------

  function rarityRoll(bonus) {
    return weighted(RARITIES, function (r) {
      var w = r.weight;
      if (bonus && rarityIndex(r.id) >= 2) w *= 1 + bonus;
      return w;
    }).id;
  }
  function poolByRarity(list, rar, filter) {
    var out = [];
    for (var i = 0; i < list.length; i++) if (list[i].rarity === rar && (!filter || filter(list[i]))) out.push(list[i]);
    return out;
  }

  // Выдать предмет: шмот/игрушка/угощение. Возвращает запись лута.
  function grant(id, count) {
    count = count || 1;
    var inv = S$2.inventory;
    var entry = {
      id: id,
      count: count,
      dup: false
    };
    if (item(id)) {
      if (inv.items[id]) {
        // Дубликат шмотки превращается в угощение по редкости
        entry.dup = true;
        var it = item(id);
        var tr = poolByRarity(TREATS, it.rarity, function (x) {
          return x.id !== 'tr_kibble';
        });
        var t = tr.length ? tr[0].id : 'tr_fish';
        inv.treats[t] = (inv.treats[t] || 0) + 1;
        entry.converted = t;
      } else {
        inv.items[id] = now();
        if (item(id).rarity === 'legendary') S$2.stats.legendaries++;
      }
      entry.type = 'item';
    } else if (id.indexOf('toy_') === 0) {
      inv.toys[id] = (inv.toys[id] || 0) + count;
      entry.type = 'toy';
    } else if (id.indexOf('tr_') === 0) {
      inv.treats[id] = (inv.treats[id] || 0) + count;
      entry.type = 'treat';
    } else if (id.indexOf('trinket_') === 0) {
      inv.trinkets[id] = (inv.trinkets[id] || 0) + count;
      S$2.stats.trinkets += count;
      entry.type = 'trinket';
    } else if (id === 'capsule') {
      inv.capsules += count;
      entry.type = 'capsule';
    }
    return entry;
  }
  function randomLootId(bonus, genreId) {
    // Жанровый предмет
    if (genreId && chance(0.35)) {
      var def = genre(genreId);
      if (def && def.items && def.items.length) {
        var gid = pick(def.items);
        if (!item(gid) || !S$2.inventory.items[gid] || chance(0.3)) return gid;
      }
    }
    var rar = rarityRoll(bonus);
    var r = Math.random();
    var pool;
    if (r < 0.5) pool = poolByRarity(TREATS, rar, function (x) {
      return x.id !== 'tr_kibble';
    });else if (r < 0.85) pool = poolByRarity(ITEMS, rar);else pool = poolByRarity(TOYS, rar);
    if (!pool.length) pool = poolByRarity(TREATS, 'common', function (x) {
      return x.id !== 'tr_kibble';
    });
    return pick(pool).id;
  }
  function rollViewLoot(info, g) {
    var loot = [];
    var rolls = 0;
    if (info.kind === 'movie') rolls = 1 + (chance(0.4) ? 1 : 0);else if (info.kind === 'episode') rolls = chance(0.7) ? 1 : 0;else rolls = chance(0.25) ? 1 : 0;
    if (S$2.stats.views % 3 === 0 && rolls === 0) rolls = 1; // каждый 3-й просмотр — гарантированный подарок
    var bonus = info.kind === 'movie' ? 0.5 : 0;
    for (var i = 0; i < rolls; i++) loot.push(grant(randomLootId(bonus, g)));
    // Капсула с новым питомцем: на 5-м просмотре и далее каждые 10
    if (S$2.stats.views === 5 || S$2.stats.views > 5 && (S$2.stats.views - 5) % 10 === 0) loot.push(grant('capsule'));
    for (i = 0; i < loot.length; i++) bus.emit('loot', loot[i]);
    return loot;
  }

  // Случайная находка питомца (событие мира)
  function findTrinket() {
    var p = active();
    var id;
    if (chance(0.12)) id = randomLootId(0, null);else if (chance(0.006)) id = 'capsule';else id = pick(TRINKETS);
    var entry = grant(id);
    emote(p, {
      joy: 10,
      curiosity: -10
    });
    history(p, 'found', {
      item: id
    });
    checkAchievements();
    save();
    bus.emit('loot', entry);
    return entry;
  }

  // ---------- Гардероб ----------

  function owns(id) {
    return !!S$2.inventory.items[id];
  }
  function equip(petId, id) {
    var p = pet(petId);
    var it = item(id);
    if (!p || !it || !owns(id)) return false;
    p.equipped[it.slot] = p.equipped[it.slot] === id ? null : id;
    touch(p);
    if (p.equipped[it.slot]) emote(p, {
      joy: 8
    });
    save(true);
    bus.emit('equip', {
      pet: p
    });
    return true;
  }
  function unequip(petId, slot) {
    var p = pet(petId);
    if (!p) return;
    p.equipped[slot] = null;
    save(true);
    bus.emit('equip', {
      pet: p
    });
  }
  function selectToy(id) {
    if (!S$2.inventory.toys[id]) return;
    S$2.selectedToy = id;
    save();
  }

  // ---------- Дружба питомцев ----------

  function pairKey(a, b) {
    return a < b ? a + '|' + b : b + '|' + a;
  }
  function friendship(a, b) {
    return S$2.friendships[pairKey(a, b)] || 0;
  }
  function addFriendship(a, b, d) {
    var k = pairKey(a, b);
    S$2.friendships[k] = clamp((S$2.friendships[k] || 0) + d, -50, 100);
    checkAchievements();
    save();
  }

  // ---------- Достижения ----------

  function statsSnapshot() {
    var s = extend({}, S$2.stats);
    s.maxLevel = 1;
    for (var i = 0; i < S$2.pets.length; i++) if (S$2.pets[i].level > s.maxLevel) s.maxLevel = S$2.pets[i].level;
    s.petCount = S$2.pets.length;
    var n = 0;
    for (var k in S$2.inventory.items) n++;
    s.itemsOwned = n;
    var best = 0;
    for (k in S$2.friendships) if (S$2.friendships[k] > best) best = S$2.friendships[k];
    s.bestFriendship = best;
    return s;
  }
  function achievementProgress(a, snap) {
    snap = snap || statsSnapshot();
    var v = 0;
    try {
      v = a.value(snap) || 0;
    } catch (e) {}
    return {
      value: Math.min(v, a.goal),
      goal: a.goal,
      done: !!S$2.achievements[a.id]
    };
  }
  function checkAchievements() {
    if (!S$2) return;
    var snap = statsSnapshot();
    for (var i = 0; i < ACHIEVEMENTS.length; i++) {
      var a = ACHIEVEMENTS[i];
      if (S$2.achievements[a.id]) continue;
      var v = 0;
      try {
        v = a.value(snap) || 0;
      } catch (e) {}
      if (v >= a.goal) {
        S$2.achievements[a.id] = now();
        var rewards = [];
        var r = a.reward || {};
        if (r.item) rewards.push(grant(r.item));
        if (r.toy) rewards.push(grant(r.toy));
        if (r.treat) rewards.push(grant(r.treat, r.count || 1));
        if (r.capsule) rewards.push(grant('capsule', r.capsule));
        bus.emit('achievement', {
          id: a.id,
          rewards: rewards
        });
        snap = statsSnapshot();
      }
    }
  }

  // ---------- Импорт/сброс ----------

  function replaceState(newState) {
    if (!validate(newState)) return false;
    S$2 = repair(newState);
    saveNow(S$2);
    bus.emit('active', {
      id: S$2.activeId
    });
    bus.emit('change', {});
    return true;
  }
  function resetAll() {
    wipe();
    S$2 = freshState();
    S$2.firstRun = true;
    saveNow(S$2);
    bus.emit('active', {
      id: S$2.activeId
    });
    bus.emit('change', {});
  }
  function debugLog() {
    log('state', S$2);
  }

  // ---------- Память питомца ----------

  function pruneMap(m, max) {
    var keys = Object.keys(m);
    if (keys.length <= max) return;
    keys.sort(function (a, b) {
      return (m[a].t || m[a]) - (m[b].t || m[b]);
    });
    for (var i = 0; i < keys.length - max; i++) delete m[keys[i]];
  }
  function memory() {
    return S$2.memory;
  }

  // Открыли карточку фильма: возвращает прошлую запись (или null) и запоминает новую
  function rememberOpen(card) {
    if (!card || card.id == null) return null;
    var m = S$2.memory.opened;
    var prev = m[card.id] ? {
      n: m[card.id].n,
      t: m[card.id].t
    } : null;
    m[card.id] = {
      n: (prev ? prev.n : 0) + 1,
      t: now()
    };
    pruneMap(m, 300);
    save();
    return prev;
  }
  function wasWatched(id) {
    return id != null && !!S$2.memory.watched[id];
  }

  // Любимый жанр — тот, что смотрели чаще всего (минимум 2 раза)
  function favoriteGenre() {
    var g = S$2.memory.genres;
    var best = null;
    var bn = 1;
    for (var k in g) if (g[k] > bn) {
      bn = g[k];
      best = k;
    }
    return best;
  }

  var state = /*#__PURE__*/Object.freeze({
    __proto__: null,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    KIBBLE_COOLDOWN: KIBBLE_COOLDOWN,
    MAX_PETS: MAX_PETS,
    STAGE_VIEWS: STAGE_VIEWS,
    VIEW_FOOD: VIEW_FOOD,
    VIEW_XP: VIEW_XP,
    achievementProgress: achievementProgress,
    active: active,
    addFriendship: addFriendship,
    addPet: addPet,
    addXp: addXp,
    bus: bus,
    canTrain: canTrain,
    catchUp: catchUp,
    checkAchievements: checkAchievements,
    countView: countView,
    debugLog: debugLog,
    dominantEmotion: dominantEmotion,
    emote: emote,
    emotionMap: emotionMap,
    equip: equip,
    favoriteGenre: favoriteGenre,
    feedKibble: feedKibble,
    feedTreat: feedTreat,
    findTrinket: findTrinket,
    fitness: fitness,
    flush: flush,
    friendship: friendship,
    get: get,
    grant: grant,
    hideFor: hideFor,
    history: history,
    init: init$5,
    isCounted: isCounted,
    isHidden: isHidden,
    isSleeping: isSleeping,
    kibbleReadyIn: kibbleReadyIn,
    memory: memory,
    openCapsule: openCapsule,
    owns: owns,
    pet: pet,
    petPet: petPet,
    pets: pets,
    played: played,
    putToSleep: putToSleep,
    rememberOpen: rememberOpen,
    removePet: removePet,
    rename: rename,
    replaceState: replaceState,
    resetAll: resetAll,
    save: save,
    selectToy: selectToy,
    setActive: setActive,
    setSetting: setSetting,
    settings: settings,
    shownIds: shownIds,
    stageFor: stageFor,
    statsSnapshot: statsSnapshot,
    trailerWatched: trailerWatched,
    train: train,
    unequip: unequip,
    wakeUp: wakeUp$1,
    wasWatched: wasWatched,
    xpForNext: xpForNext
  });

  // Звуки питомца: синтез через Web Audio API (без аудиофайлов — плагин остаётся одним .js).
  // Громкость и включение — в настройках. Звук не играет во время воспроизведения видео.
  // Реакция на голос: по согласию пользователя (настройка выключена по умолчанию) анализируется
  // только громкость сигнала микрофона, ничего не записывается и никуда не отправляется.

  var ctx = null;
  var settingsRef = null;
  var muted = false;
  var lastPlay = {};
  function ac() {
    if (ctx) return ctx;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }
  function init$4(settings) {
    settingsRef = settings;
    // Контекст разрешено «будить» только после действия пользователя (пульт тоже считается)
    var wake = function wake() {
      var c = ac();
      if (c && c.state === 'suspended' && c.resume) {
        try {
          c.resume();
        } catch (e) {}
      }
    };
    window.addEventListener('keydown', wake, true);
    window.addEventListener('click', wake, true);
  }
  function vol() {
    if (!settingsRef || !settingsRef().sounds || muted) return 0;
    return Math.max(0, Math.min(1, (settingsRef().volume || 0) / 100)) * 0.35;
  }
  function env(g, t, a, d, peak) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function tone(type, f0, f1, dur, peak, delay) {
    var c = ac();
    if (!c) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, Math.min(0.03, dur / 4), dur, peak);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  function noise$1(dur, peak, filterF, delay) {
    var c = ac();
    if (!c) return;
    var t = c.currentTime + (delay || 0);
    var len = Math.floor(c.sampleRate * dur);
    var buf = c.createBuffer(1, len, c.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource();
    src.buffer = buf;
    var f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = filterF || 1200;
    var g = c.createGain();
    env(g, t, 0.01, dur, peak);
    src.connect(f);
    f.connect(g);
    g.connect(c.destination);
    src.start(t);
  }

  // Мяу: «вой» с вибрато и спадом частоты
  function meow(v, pitch) {
    var c = ac();
    if (!c) return;
    var t = c.currentTime;
    var o = c.createOscillator();
    var lfo = c.createOscillator();
    var lg = c.createGain();
    var g = c.createGain();
    var f = c.createBiquadFilter();
    o.type = 'sawtooth';
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1800 * pitch, t);
    o.frequency.setValueAtTime(520 * pitch, t);
    o.frequency.linearRampToValueAtTime(820 * pitch, t + 0.12);
    o.frequency.exponentialRampToValueAtTime(420 * pitch, t + 0.42);
    lfo.frequency.value = 7;
    lg.gain.value = 18;
    lfo.connect(lg);
    lg.connect(o.frequency);
    env(g, t, 0.04, 0.45, v * 0.6);
    o.connect(f);
    f.connect(g);
    g.connect(c.destination);
    o.start(t);
    lfo.start(t);
    o.stop(t + 0.55);
    lfo.stop(t + 0.55);
  }
  function bark(v, pitch) {
    tone('square', 380 * pitch, 180 * pitch, 0.12, v * 0.5);
    noise$1(0.1, v * 0.5, 900 * pitch);
  }

  // pet: { species, stage } — малыши звучат выше
  function play(name, pet) {
    var v = vol();
    if (!v) return;
    var now = Date.now();
    if (lastPlay[name] && now - lastPlay[name] < 250) return;
    lastPlay[name] = now;
    var pitch = pet ? pet.stage === 0 ? 1.35 : pet.stage === 1 ? 1.15 : 1 : 1;
    var cat = !pet || pet.species === 'cat';
    try {
      switch (name) {
        case 'ask':
        case 'hello':
          if (cat) meow(v, pitch);else bark(v, pitch);
          break;
        case 'happy':
          if (cat) meow(v * 0.8, pitch * 1.2);else {
            bark(v * 0.7, pitch * 1.2);
            setTimeout(function () {
              bark(v * 0.6, pitch * 1.25);
            }, 160);
          }
          break;
        case 'purr':
          for (var i = 0; i < 6; i++) tone('triangle', 38, 0, 0.09, v * 0.5, i * 0.11);
          break;
        case 'eat':
          for (var j = 0; j < 4; j++) noise$1(0.05, v * 0.6, 2500, j * 0.13);
          break;
        case 'hiss':
          noise$1(0.5, v * 0.5, 4000);
          break;
        case 'bark':
          bark(v, pitch);
          break;
        case 'yelp':
          tone('square', 900 * pitch, 1500 * pitch, 0.12, v * 0.35);
          break;
        case 'jump':
          tone('square', 300, 700, 0.08, v * 0.18);
          break;
        case 'land':
          tone('triangle', 160, 80, 0.06, v * 0.2);
          break;
        case 'scratch':
          noise$1(0.25, v * 0.4, 3000);
          noise$1(0.2, v * 0.4, 2800, 0.3);
          break;
        case 'pew':
          tone('square', 1400, 300, 0.09, v * 0.2);
          break;
        case 'zap':
          tone('sawtooth', 200, 1800, 0.18, v * 0.25);
          break;
        case 'warp':
          tone('sine', 200, 1200, 0.5, v * 0.3);
          break;
        case 'bonk':
          tone('triangle', 500, 120, 0.2, v * 0.4);
          break;
        case 'pop':
          tone('sine', 600, 1200, 0.07, v * 0.3);
          break;
        case 'grow':
          tone('square', 523, 0, 0.12, v * 0.25);
          tone('square', 659, 0, 0.12, v * 0.25, 0.12);
          tone('square', 784, 0, 0.12, v * 0.25, 0.24);
          tone('square', 1046, 0, 0.3, v * 0.25, 0.36);
          break;
        case 'loot':
          tone('triangle', 880, 0, 0.08, v * 0.3);
          tone('triangle', 1320, 0, 0.12, v * 0.3, 0.08);
          break;
      }
    } catch (e) {}
  }

  // ---------- Голос (опционально) ----------

  var mic = null;
  function voiceStart(onLoud) {
    voiceStop();
    var md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) return false;
    var c = ac();
    if (!c || !c.createAnalyser) return false;
    try {
      md.getUserMedia({
        audio: true
      }).then(function (stream) {
        var src = c.createMediaStreamSource(stream);
        var an = c.createAnalyser();
        an.fftSize = 512;
        src.connect(an);
        var data = new Uint8Array(an.fftSize);
        var last = 0;
        var timer = setInterval(function () {
          an.getByteTimeDomainData(data);
          var sum = 0;
          for (var i = 0; i < data.length; i++) {
            var x = (data[i] - 128) / 128;
            sum += x * x;
          }
          var rms = Math.sqrt(sum / data.length);
          var t = Date.now();
          if (rms > 0.12 && t - last > 4000) {
            last = t;
            onLoud(rms);
          }
        }, 200);
        mic = {
          stream: stream,
          timer: timer
        };
      }).catch(function () {});
    } catch (e) {
      return false;
    }
    return true;
  }
  function voiceStop() {
    if (!mic) return;
    clearInterval(mic.timer);
    try {
      var tracks = mic.stream.getTracks();
      for (var i = 0; i < tracks.length; i++) tracks[i].stop();
    } catch (e) {}
    mic = null;
  }
  function voiceSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  }

  // Учёт просмотров — главный источник питания питомца.
  //
  // Источники (проверены по исходникам Lampa):
  //  - Lampa.Player.listener: 'start' (data: {url, title, card, timeline, youtube, ...}), 'destroy', 'external'
  //  - Lampa.PlayerVideo.listener: 'timeupdate' ({duration, current}), 'ended'
  //  - Lampa.Listener 'full' (type 'complite', data.movie — карточка TMDB) — последняя открытая карточка
  //
  // Просмотр засчитывается только по реально проигранному времени: суммируются приращения
  // currentTime между событиями timeupdate, если они меньше 3 с (перемотка не считается).
  // Пороги: фильм (≥ 60 мин) — 40 мин или 60%; эпизод (20–60 мин) — 60%; короткое видео (5–20 мин) — 70%.
  // Видео короче 5 минут (трейлеры, клипы) не кормят. Внешний плеер не засчитывается: Lampa не
  // получает от него прогресс воспроизведения, а имитировать просмотр мы не будем.
  // Повторное начисление исключено: ключ просмотра (timeline.hash / id карточки + сезон/серия)
  // запоминается в state.counted.

  var session = null;
  var lastCard = null;
  var handlers = {
    onReturn: null,
    onTrailer: null,
    onStart: null,
    onCount: null
  };
  function on(name, fn) {
    handlers[name] = fn;
  }
  function setLastCard(card) {
    if (card && typeof card === 'object') lastCard = card;
  }
  function isTrailer(data) {
    if (!data) return false;
    if (data.youtube === true) return true;
    var u = String(data.url || '');
    if (/youtube\.com|youtu\.be|youtube-nocookie/i.test(u)) return true;
    var tt = String(data.title || '').toLowerCase();
    return /трейлер|trailer|тизер|teaser/.test(tt);
  }
  function keyFor(data, card) {
    if (data.timeline && data.timeline.hash) return 'tl:' + data.timeline.hash;
    var id = card && card.id ? card.id : '';
    var se = (data.season != null ? 's' + data.season : '') + (data.episode != null ? 'e' + data.episode : '');
    if (id) return 'c:' + id + ':' + se + ':' + hash32(data.title || '');
    return 'u:' + hash32(String(data.url || '') + '|' + (data.title || ''));
  }
  function kindFor(durationSec) {
    var m = durationSec / 60;
    if (m >= 60) return 'movie';
    if (m >= 20) return 'episode';
    if (m >= 5) return 'short';
    return null;
  }
  function qualifies(s) {
    var d = s.duration;
    if (!d || !isFinite(d) || d <= 0) return false;
    var k = kindFor(d);
    if (!k) return false;
    var w = s.watched;
    if (k === 'movie') return w >= Math.min(40 * 60, d * 0.6);
    if (k === 'episode') return w >= d * 0.6;
    return w >= d * 0.7;
  }
  function startSession(data) {
    if (session) finishSession(false);
    var card = data && data.card && typeof data.card === 'object' ? data.card : null;
    if (!card && lastCard) card = lastCard;
    session = {
      startedAt: now(),
      data: data || {},
      card: card,
      trailer: isTrailer(data),
      watched: 0,
      lastCur: null,
      duration: 0,
      counted: false,
      result: null,
      key: keyFor(data || {}, card)
    };
    if (session.trailer) {
      if (handlers.onTrailer) handlers.onTrailer(true, session);
    } else if (handlers.onStart) handlers.onStart(session);
  }
  function onTime(e) {
    if (!session || !e) return;
    var cur = +e.current;
    var dur = +e.duration;
    if (dur && isFinite(dur)) session.duration = dur;
    if (!isFinite(cur)) return;
    if (session.lastCur != null) {
      var d = cur - session.lastCur;
      if (d > 0 && d < 3) session.watched += d;
    }
    session.lastCur = cur;
    tryCount();
  }
  function tryCount() {
    var s = session;
    if (!s || s.counted || s.trailer) return;
    if (!qualifies(s)) return;
    if (isCounted(s.key)) {
      s.counted = true;
      s.duplicate = true;
      return;
    }
    var card = s.card;
    var genres = detectGenres(card);
    var title = card && (card.title || card.name) || s.data.title || '';
    var info = {
      key: s.key,
      title: title,
      kind: kindFor(s.duration),
      minutes: s.watched / 60,
      genres: genres,
      cardId: card && card.id
    };
    s.counted = true;
    s.result = countView(info);
    s.info = info;
    log('view counted', info.kind, info.title);
    if (handlers.onCount) handlers.onCount(s);
  }
  function finishSession(returning) {
    var s = session;
    session = null;
    if (!s) return;
    tryCount();
    if (s.trailer) {
      if (s.watched > 20) trailerWatched();
      if (handlers.onTrailer) handlers.onTrailer(false, s);
    }
    if (returning && handlers.onReturn) handlers.onReturn(s);
  }
  function init$3() {
    var L = window.Lampa;
    if (!L) return;
    try {
      if (L.Listener && L.Listener.follow) {
        L.Listener.follow('full', function (e) {
          if (e && e.type === 'complite' && e.data && e.data.movie) lastCard = e.data.movie;
        });
      }
      if (L.Player && L.Player.listener) {
        L.Player.listener.follow('start', function (data) {
          startSession(data);
        });
        L.Player.listener.follow('destroy', function () {
          finishSession(true);
        });
        L.Player.listener.follow('external', function () {
          // Внешний плеер: прогресс недоступен — просмотр не засчитывается
          if (session) session.external = true;
        });
      }
      if (L.PlayerVideo && L.PlayerVideo.listener) {
        L.PlayerVideo.listener.follow('timeupdate', onTime);
        L.PlayerVideo.listener.follow('ended', function () {
          if (session && session.duration) {
            tryCount();
          }
        });
      }
    } catch (e) {
      log('viewing init error', e);
    }
  }

  // Пиксельная «холст-сетка» с семантическими слоями. Каждый пиксель хранит:
  //  tok — токен ('fur' — шерсть, окрашивается узором позже; иначе готовый цвет '#rrggbb'),
  //  part — часть тела (для узоров), lu/lv — локальные координаты части (-1..1).
  // После рисования: окраска шерсти → объёмный шейдинг → контур → ImageData.

  function Grid(w, h) {
    this.w = w;
    this.h = h;
    var n = w * h;
    this.tok = new Array(n);
    this.part = new Array(n);
    this.lu = new Float32Array(n);
    this.lv = new Float32Array(n);
    this.col = new Array(n);
    this.alpha = new Float32Array(n);
    this.noOutline = new Uint8Array(n);
    for (var i = 0; i < n; i++) this.alpha[i] = 1;
  }
  Grid.prototype.inside = function (x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h;
  };
  Grid.prototype.set = function (x, y, tok, part, lu, lv) {
    x = Math.round(x);
    y = Math.round(y);
    if (!this.inside(x, y)) return;
    var i = y * this.w + x;
    this.tok[i] = tok;
    this.part[i] = part || null;
    this.lu[i] = lu || 0;
    this.lv[i] = lv || 0;
    this.alpha[i] = 1;
  };
  Grid.prototype.get = function (x, y) {
    if (!this.inside(x, y)) return null;
    return this.tok[y * this.w + x] || null;
  };
  Grid.prototype.clear = function (x, y) {
    x = Math.round(x);
    y = Math.round(y);
    if (!this.inside(x, y)) return;
    var i = y * this.w + x;
    this.tok[i] = null;
    this.part[i] = null;
  };

  // Эллипс с поворотом (angle в радианах). Записывает локальные координаты (u вдоль оси, v поперёк).
  Grid.prototype.ellipse = function (cx, cy, rx, ry, tok, part, angle) {
    angle = angle || 0;
    var ca = Math.cos(angle);
    var sa = Math.sin(angle);
    var R = Math.ceil(Math.max(rx, ry)) + 1;
    for (var y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) {
      for (var x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) {
        var dx = x + 0.5 - cx - 0.5;
        var dy = y + 0.5 - cy - 0.5;
        var u = (dx * ca + dy * sa) / rx;
        var v = (-dx * sa + dy * ca) / ry;
        if (u * u + v * v <= 1.02) this.set(x, y, tok, part, u, v);
      }
    }
  };
  Grid.prototype.rect = function (x, y, w, h, tok, part) {
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) this.set(x + i, y + j, tok, part, w > 1 ? i / (w - 1) * 2 - 1 : 0, h > 1 ? j / (h - 1) * 2 - 1 : 0);
  };

  // Толстая линия (для лап, хвоста). v — доля длины (0..1) пишется в lu.
  Grid.prototype.line = function (x0, y0, x1, y1, thick, tok, part) {
    var dx = x1 - x0;
    var dy = y1 - y0;
    var len = Math.max(Math.abs(dx), Math.abs(dy), 1);
    var r = thick / 2;
    for (var s = 0; s <= len; s++) {
      var t = s / len;
      var x = x0 + dx * t;
      var y = y0 + dy * t;
      if (thick <= 1) this.set(x, y, tok, part, t * 2 - 1, 0);else {
        for (var oy = -r; oy < r; oy++) for (var ox = -r; ox < r; ox++) if (ox * ox + oy * oy <= r * r + 0.25) this.set(x + ox + 0.5, y + oy + 0.5, tok, part, t * 2 - 1, 0);
      }
    }
  };
  Grid.prototype.tri = function (ax, ay, bx, by, cx, cy, tok, part) {
    var minx = Math.floor(Math.min(ax, bx, cx));
    var maxx = Math.ceil(Math.max(ax, bx, cx));
    var miny = Math.floor(Math.min(ay, by, cy));
    var maxy = Math.ceil(Math.max(ay, by, cy));
    function sgn(px, py, x1, y1, x2, y2) {
      return (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);
    }
    for (var y = miny; y <= maxy; y++) {
      for (var x = minx; x <= maxx; x++) {
        var px = x + 0.5;
        var py = y + 0.5;
        var d1 = sgn(px, py, ax, ay, bx, by);
        var d2 = sgn(px, py, bx, by, cx, cy);
        var d3 = sgn(px, py, cx, cy, ax, ay);
        var neg = d1 < 0 || d2 < 0 || d3 < 0;
        var pos = d1 > 0 || d2 > 0 || d3 > 0;
        if (!(neg && pos)) this.set(x, y, tok, part, 0, (y - miny) / Math.max(1, maxy - miny) * 2 - 1);
      }
    }
  };

  // Окраска шерсти: colorFn(part, u, v, x, y) -> '#hex'
  Grid.prototype.colorize = function (colorFn) {
    for (var y = 0; y < this.h; y++) {
      for (var x = 0; x < this.w; x++) {
        var i = y * this.w + x;
        var t = this.tok[i];
        if (!t) continue;
        if (t === 'fur') this.col[i] = colorFn(this.part[i], this.lu[i], this.lv[i], x, y);else this.col[i] = t;
      }
    }
  };

  // Объёмный шейдинг: верхние кромки светлее, нижние темнее (только для шерсти и одежды)
  Grid.prototype.shadeVolume = function (k) {
    // k > 1 — светлый окрас: тени глубже, иначе белая шерсть сливается в пятно
    k = k || 1;
    var w = this.w;
    var out = this.col.slice();
    for (var y = 0; y < this.h; y++) {
      for (var x = 0; x < w; x++) {
        var i = y * w + x;
        if (!this.tok[i] || this.tok[i] !== 'fur') continue;
        var up = y > 0 ? this.tok[i - w] : null;
        var up2 = y > 1 ? this.tok[i - 2 * w] : null;
        var down = y < this.h - 1 ? this.tok[i + w] : null;
        var down2 = y < this.h - 2 ? this.tok[i + 2 * w] : null;
        var down3 = y < this.h - 3 ? this.tok[i + 3 * w] : null;
        var left = x > 0 ? this.tok[i - 1] : null;
        var c = this.col[i];
        var part = this.part[i];
        if (!up) out[i] = shade(c, k > 1 ? 0.12 : 0.22);else if (!up2 && k > 1) out[i] = c;else if (!down) out[i] = shade(c, -0.24 * k);else if (!down2 && part !== 'leg') out[i] = shade(c, -0.13 * k);else if (!down3 && part !== 'leg' && k > 1) out[i] = shade(c, -0.07 * k);else if (!left && part !== 'leg' && part !== 'head') out[i] = shade(c, -0.06 * k);else if ((part === 'body' || part === 'haunch' || part === 'tail' || part === 'head') && (x * 3 + y * 5) % 9 === 0 && k > 1) {
          // штрихи шерсти
          out[i] = shade(c, -0.07 * k);
        }
      }
    }
    this.col = out;
  };

  // Контур: пустой пиксель рядом с заполненным получает тёмный оттенок соседа
  Grid.prototype.outline = function (outlineColor) {
    var w = this.w;
    var h = this.h;
    var add = [];
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var i = y * w + x;
        if (this.tok[i]) continue;
        var src = -1;
        if (x > 0 && this.tok[i - 1] && !this.noOutline[i - 1]) src = i - 1;else if (x < w - 1 && this.tok[i + 1] && !this.noOutline[i + 1]) src = i + 1;else if (y > 0 && this.tok[i - w] && !this.noOutline[i - w]) src = i - w;else if (y < h - 1 && this.tok[i + w] && !this.noOutline[i + w]) src = i + w;
        if (src !== -1) add.push(i, src);
      }
    }
    for (var k = 0; k < add.length; k += 2) {
      var idx = add[k];
      this.tok[idx] = 'outline';
      this.col[idx] = outlineColor ? typeof outlineColor === 'function' ? outlineColor(this.col[add[k + 1]]) : outlineColor : shade(this.col[add[k + 1]], -0.72);
      this.alpha[idx] = this.alpha[add[k + 1]];
    }
  };
  Grid.prototype.toImageData = function (ctx, ox, oy) {
    var img = ctx.createImageData(this.w, this.h);
    var d = img.data;
    var cache = {};
    for (var i = 0; i < this.w * this.h; i++) {
      var c = this.col[i];
      if (!this.tok[i] || !c) continue;
      var rgb = cache[c] || (cache[c] = hexToRgb(c));
      d[i * 4] = rgb[0];
      d[i * 4 + 1] = rgb[1];
      d[i * 4 + 2] = rgb[2];
      d[i * 4 + 3] = Math.round(255 * this.alpha[i]);
    }
    return img;
  };

  // Пиксельные предметы гардероба. Рисуются поверх (или позади) питомца по «якорям» кадра:
  // макушка, глаза, шея, спина, лапа. Одежда дополнительно перекрашивает шерсть тела (clothesColor).


  // Мини-спрайт из строк: '.' — прозрачный пиксель, остальные символы — ключи палитры.
  // ax, ay — точка привязки внутри арта (доля ширины/высоты), x, y — куда её поставить.
  function art(G, rows, pal, x, y, ax, ay, flip) {
    var h = rows.length;
    var w = 0;
    for (var i = 0; i < h; i++) if (rows[i].length > w) w = rows[i].length;
    var ox = Math.round(x - w * (ax == null ? 0.5 : ax));
    var oy = Math.round(y - h * (ay == null ? 1 : ay));
    for (var r = 0; r < h; r++) {
      for (var c = 0; c < rows[r].length; c++) {
        var ch = rows[r].charAt(c);
        if (ch === '.' || ch === ' ') continue;
        var col = pal[ch];
        if (col) G.set(ox + c, oy + r, col, 'gear');
      }
    }
  }
  var HATS = {
    hat_cap: {
      rows: ['..rrrr...', '.rRrrrr..', 'rrrrrrrbbb'],
      pal: {
        r: '#e94b4b',
        R: '#ff9a9a',
        b: '#a8263a'
      },
      dx: 1,
      sink: 1
    },
    hat_beanie: {
      rows: ['...ww...', '..kkkk..', '.kKkkkk.', 'kkkkkkkk', 'wkwkwkwk'],
      pal: {
        k: '#4f7cff',
        K: '#9db6ff',
        w: '#f4f6ff'
      },
      dx: 0,
      sink: 2
    },
    hat_bow: {
      rows: ['pp.pp', 'pPpPp', 'pp.pp'],
      pal: {
        p: '#ff5fa2',
        P: '#ffd0e4'
      },
      dx: 4,
      sink: -1
    },
    hat_flower: {
      rows: ['.y.', 'yoy', '.y.', '.g.'],
      pal: {
        y: '#ffe066',
        o: '#ff8a3d',
        g: '#4caf50'
      },
      dx: 3,
      sink: -1
    },
    hat_party: {
      rows: ['...y...', '...a...', '..aba..', '..bab..', '.ababa.', '.babab.', 'abababa'],
      pal: {
        a: '#3bd5ff',
        b: '#ff6fae',
        y: '#ffe066'
      },
      dx: 0,
      sink: 1
    },
    hat_chef: {
      rows: ['.wwwww.', 'wwWwwww', 'wwwwwww', '.wwwww.', '.sssss.'],
      pal: {
        w: '#ffffff',
        W: '#e9edf5',
        s: '#cfd5e2'
      },
      dx: 0,
      sink: 1
    },
    hat_santa: {
      rows: ['......w', '....rr.', '..rrrr.', '.rrRrr.', 'wwwwwww'],
      pal: {
        r: '#e23b3b',
        R: '#ff7d7d',
        w: '#ffffff'
      },
      dx: 0,
      sink: 1
    },
    hat_cowboy: {
      rows: ['..bbbb...', '.bbBbbb..', '.bbbbbb..', 'dbbbbbbbd', '.ddddddd.'],
      pal: {
        b: '#9a5d2e',
        B: '#c98a52',
        d: '#6b3d1c'
      },
      dx: 0,
      sink: 1
    },
    hat_top: {
      rows: ['.kkkkk.', '.kKkkk.', '.kkkkk.', '.rrrrr.', 'kkkkkkk'],
      pal: {
        k: '#26222e',
        K: '#4a4458',
        r: '#d63a4a'
      },
      dx: 0,
      sink: 1
    },
    hat_wizard: {
      rows: ['....p...', '...pp...', '...pPp..', '..ppyp..', '..pppp..', '.pppppp.', 'pppppppp'],
      pal: {
        p: '#6a3fd1',
        P: '#9b7bff',
        y: '#ffe066'
      },
      dx: 0,
      sink: 1
    },
    hat_viking: {
      rows: ['h.......h', 'h.......h', '.h.sss.h.', '..sSsss..', '.sssssss.', 'yyyyyyyyy'],
      pal: {
        h: '#f3ead2',
        s: '#9aa3b5',
        S: '#d5dbe6',
        y: '#c9a24a'
      },
      dx: 0,
      sink: 2
    },
    hat_horns: {
      rows: ['r.....r', 'rr...rr'],
      pal: {
        r: '#d9283f'
      },
      dx: 0,
      sink: 0
    },
    hat_crown: {
      rows: ['y.y.y.y', 'yyyyyyy', 'yrybyry', 'yyyyyyy'],
      pal: {
        y: '#ffcc33',
        r: '#ff3b5c',
        b: '#3bb9ff'
      },
      dx: 0,
      sink: 1
    },
    hat_halo: {
      rows: ['.yyyyy.', 'y.....y', '.yyyyy.'],
      pal: {
        y: '#ffe680'
      },
      dx: 0,
      sink: -4
    }
  };
  function drawHat(G, id, A) {
    var h = A.head;
    if (id === 'hat_headband') {
      var y = Math.round(h.y - h.ry * 0.45);
      for (var x = Math.round(h.x - h.rx + 1); x <= Math.round(h.x + h.rx - 1); x++) G.set(x, y, '#e8302f', 'gear');
      var bx = Math.round(h.x - h.rx);
      G.set(bx, y, '#e8302f', 'gear');
      G.set(bx - 1, y + 1, '#e8302f', 'gear');
      G.set(bx - 2, y + 1, '#e8302f', 'gear');
      G.set(bx - 1, y + 2, '#b0201f', 'gear');
      G.set(bx - 3, y + 2, '#b0201f', 'gear');
      return;
    }
    if (id === 'hat_space') {
      var r = Math.max(h.rx, h.ry) + 2;
      for (var a = 0; a < 360; a += 6) {
        var rad = a * Math.PI / 180;
        var px = h.x + Math.cos(rad) * r;
        var py = h.y + Math.sin(rad) * r;
        if (py > h.y + h.ry) continue;
        G.set(px, py, a > 200 && a < 260 ? '#ffffff' : '#bfe9ff', 'gear');
      }
      G.set(h.x + r * 0.4, h.y - r * 0.6, '#ffffff', 'gear');
      for (x = Math.round(h.x - h.rx); x <= Math.round(h.x + h.rx); x++) G.set(x, Math.round(h.y + h.ry), '#9aa3b5', 'gear');
      return;
    }
    var def = HATS[id];
    if (!def) return;
    var top = h.y - h.ry;
    art(G, def.rows, def.pal, h.x + 0.5 + (def.dx || 0), top + (def.sink || 0) + 1, 0.5, 1);
  }
  function drawGlasses(G, id, A) {
    if (A.backView) return;
    var l = A.eyeL;
    var r = A.eyeR;
    var y = l[1];
    var x0 = l[0];
    var x1 = r[0];
    var K = '#26222e';
    var i;
    if (id === 'gl_round') {
      var ring = ['.kkk.', 'k...k', 'k...k', '.kkk.'];
      art(G, ring, {
        k: '#5a4632'
      }, x0 + 1, y - 2, 0.5, 0);
      art(G, ring, {
        k: '#5a4632'
      }, x1 + 1, y - 2, 0.5, 0);
      for (i = x0 + 3; i <= x1 - 2; i++) G.set(i, y - 1, '#5a4632', 'gear');
    } else if (id === 'gl_sun') {
      var lens = ['kkkk', 'kWkk', 'kkkk'];
      art(G, lens, {
        k: K,
        W: '#7f8aa8'
      }, x0 + 1, y - 1, 0.5, 0);
      art(G, lens, {
        k: K,
        W: '#7f8aa8'
      }, x1 + 1, y - 1, 0.5, 0);
      for (i = x0 + 2; i <= x1 - 1; i++) G.set(i, y - 1, K, 'gear');
    } else if (id === 'gl_heart') {
      var heart = ['p.p', 'ppp', '.p.'];
      art(G, heart, {
        p: '#ff3f86'
      }, x0 + 1, y - 1, 0.5, 0);
      art(G, heart, {
        p: '#ff3f86'
      }, x1 + 1, y - 1, 0.5, 0);
      for (i = x0 + 2; i <= x1 - 1; i++) G.set(i, y - 1, '#ff3f86', 'gear');
    } else if (id === 'gl_3d') {
      for (i = x0 - 1; i <= x1 + 3; i++) G.set(i, y - 2, '#ffffff', 'gear');
      art(G, ['rrr', 'rrr'], {
        r: '#ff3b3b'
      }, x0 + 1, y - 1, 0.5, 0);
      art(G, ['ccc', 'ccc'], {
        c: '#29d3ff'
      }, x1 + 1, y - 1, 0.5, 0);
    } else if (id === 'gl_ski') {
      var h = A.head;
      for (i = Math.round(h.x - h.rx); i <= Math.round(h.x + h.rx); i++) G.set(i, y - 1, '#3a3a48', 'gear');
      for (i = x0 - 1; i <= x1 + 3; i++) {
        G.set(i, y - 1, '#ff9a2e', 'gear');
        G.set(i, y, '#ffcf5e', 'gear');
        G.set(i, y + 1, '#e06a12', 'gear');
      }
    } else if (id === 'gl_monocle') {
      art(G, ['.yyy.', 'y...y', 'y...y', '.yyy.'], {
        y: '#e8b83a'
      }, x1 + 1, y - 2, 0.5, 0);
      G.set(x1 + 1, y + 2, '#e8b83a', 'gear');
      G.set(x1, y + 3, '#e8b83a', 'gear');
      G.set(x1, y + 4, '#e8b83a', 'gear');
    } else if (id === 'gl_visor') {
      for (i = x0 - 2; i <= x1 + 4; i++) {
        G.set(i, y - 1, '#21e6ff', 'gear');
        G.set(i, y, i % 3 === 0 ? '#ffffff' : '#0fb3d8', 'gear');
      }
    } else if (id === 'gl_pixel') {
      for (i = x0 - 1; i <= x1 + 3; i++) G.set(i, y - 1, K, 'gear');
      art(G, ['kkkk', 'kwkk', '.kk.'], {
        k: K,
        w: '#ffffff'
      }, x0 + 1, y - 1, 0.5, 0);
      art(G, ['kkkk', 'kwkk', '.kk.'], {
        k: K,
        w: '#ffffff'
      }, x1 + 1, y - 1, 0.5, 0);
    }
  }

  // Перекраска тела одеждой
  var CLOTHES_COLOR = {
    cl_sweater: function cl_sweater(u, v, x, y) {
      return Math.floor((v + 1) * 2.5) % 2 ? '#3fae6a' : '#f2f2e6';
    },
    cl_hoodie: function cl_hoodie() {
      return '#7c8597';
    },
    cl_raincoat: function cl_raincoat(u, v) {
      return v > 0.6 ? '#e0b21c' : '#ffd23d';
    },
    cl_tuxedo: function cl_tuxedo(u, v) {
      return u > 0.45 ? '#ffffff' : '#26222e';
    },
    cl_spacesuit: function cl_spacesuit(u, v, x, y) {
      return u > -0.1 && u < 0.15 || v > 0.6 ? '#b9c2d3' : '#f3f5fa';
    },
    cl_ghost: function cl_ghost(u, v, x, y) {
      return '#f4f6ff';
    },
    cl_armor: function cl_armor(u, v, x, y) {
      return v < -0.6 || Math.abs(u) < 0.08 ? '#e8c14a' : (x + y) % 4 === 0 ? '#d7dde8' : '#a8b1c2';
    }
  };
  function clothesColor(look, part, u, v, x, y) {
    var id = look.equipped && look.equipped.clothes;
    if (!id || !CLOTHES_COLOR[id]) return null;
    if (part === 'body' || part === 'haunch') return CLOTHES_COLOR[id](u, v, x, y);
    if (id === 'cl_ghost' && part === 'leg' && u < 0.3) return '#f4f6ff';
    if ((id === 'cl_spacesuit' || id === 'cl_armor') && part === 'leg' && u < 0.2) return CLOTHES_COLOR[id](0.5, 0, x, y);
    return null;
  }
  function drawClothesFront(G, id, A) {
    var n = A.neck;
    var b = A.body;
    if (id === 'cl_scarf') {
      for (var i = -3; i <= 3; i++) G.set(n[0] + i, n[1], (i + 10) % 2 ? '#e23b3b' : '#ffffff', 'gear');
      for (i = -3; i <= 3; i++) G.set(n[0] + i, n[1] + 1, (i + 11) % 2 ? '#e23b3b' : '#ffffff', 'gear');
      G.set(n[0] - 3, n[1] + 2, '#e23b3b', 'gear');
      G.set(n[0] - 4, n[1] + 3, '#ffffff', 'gear');
      G.set(n[0] - 4, n[1] + 4, '#e23b3b', 'gear');
    } else if (id === 'cl_bandana') {
      art(G, ['rrrrrrr', '.rwrrr.', '..rrw..', '...r...'], {
        r: '#d8323c',
        w: '#ffffff'
      }, n[0], n[1], 0.5, 0);
    } else if (id === 'cl_tie') {
      art(G, ['bb', 'bb', '.b', 'bb', 'bb', '.b'], {
        b: '#3456d1'
      }, n[0] + 1, n[1], 0.5, 0);
    } else if (id === 'cl_tuxedo') {
      art(G, ['k.k', 'kkk', 'k.k'], {
        k: '#26222e'
      }, n[0] + 1, n[1], 0.5, 0);
    } else if (id === 'cl_hoodie') {
      for (i = -2; i <= 2; i++) G.set(n[0] + i, n[1] + 1, '#5d6577', 'gear');
    } else if (id === 'cl_spacesuit') {
      G.set(b.x, b.y, '#ff4f4f', 'gear');
      G.set(b.x + 1, b.y, '#4f9bff', 'gear');
    }
  }
  function drawClothesBack(G, id, A) {
    var n = A.neck;
    var b = A.body;
    if (id === 'cl_cape') {
      var bottom = Math.round(b.y + b.ry + 1);
      for (var y = n[1] - 1; y <= bottom; y++) {
        var t = (y - n[1] + 1) / Math.max(1, bottom - n[1] + 1);
        var x0 = Math.round(n[0] - 1 - t * (b.rx * 1.3 + 3));
        var x1 = Math.round(n[0] + 1 - t * 2);
        for (var x = x0; x <= x1; x++) G.set(x, y, x === x0 ? '#8f1424' : '#d62839', 'gear');
      }
    } else if (id === 'cl_hoodie' && !A.backView) {
      var h = A.head;
      G.ellipse(h.x - h.rx * 0.6, h.y + h.ry * 0.3, 3, 3.5, '#5d6577', 'gear');
    }
  }
  function drawAccessory(G, id, A, layer) {
    var n = A.neck;
    A.body;
    var h = A.head;
    if (layer === 'back') {
      if (id === 'ac_backpack') {
        var bx = A.back[0];
        var by = A.back[1];
        art(G, ['.oooo.', 'oOoooo', 'oooooo', 'obbbbo', 'oooooo'], {
          o: '#e87a2c',
          O: '#ffad66',
          b: '#8a4517'
        }, bx - 1, by + 2, 0.5, 1);
      } else if (id === 'ac_bat_wings') {
        art(G, ['p......', 'pp....p', 'ppp..pp', 'pppPppp', '.ppppp.', '..p.p..'], {
          p: '#4b2a6e',
          P: '#7a4fb0'
        }, A.back[0] - 1, A.back[1] + 2, 0.6, 1);
      } else if (id === 'ac_angel_wings') {
        art(G, ['ww.....', 'wwww...', 'wWwww..', 'wwwwwww', '.wwwww.', '..www..'], {
          w: '#ffffff',
          W: '#dfe8ff'
        }, A.back[0] - 1, A.back[1] + 2, 0.7, 1);
      }
      return;
    }
    if (id === 'ac_bell') {
      for (var i = -3; i <= 3; i++) G.set(n[0] + i, n[1], '#d63a4a', 'gear');
      art(G, ['yy', 'yY', '.k'], {
        y: '#ffcc33',
        Y: '#fff1a6',
        k: '#7a5a12'
      }, n[0] + 1, n[1] + 1, 0.5, 0);
    } else if (id === 'ac_bowtie') {
      art(G, ['r.r', 'rRr', 'r.r'], {
        r: '#d63a4a',
        R: '#ff8a8a'
      }, n[0] + 1, n[1], 0.5, 0);
    } else if (id === 'ac_headphones') {
      var r = h.ry + 1;
      for (var a = 200; a <= 340; a += 8) {
        var rad = a * Math.PI / 180;
        G.set(h.x + Math.cos(rad) * (h.rx + 1), h.y + Math.sin(rad) * r, '#2f2b3a', 'gear');
      }
      art(G, ['kk', 'kR', 'kk'], {
        k: '#2f2b3a',
        R: '#ff4f86'
      }, h.x - h.rx, h.y - 1, 0.5, 0.5);
      art(G, ['kk', 'Rk', 'kk'], {
        k: '#2f2b3a',
        R: '#ff4f86'
      }, h.x + h.rx, h.y - 1, 0.5, 0.5);
    } else if (id === 'ac_medal') {
      G.set(n[0] - 1, n[1], '#3b7bff', 'gear');
      G.set(n[0], n[1] + 1, '#3b7bff', 'gear');
      G.set(n[0] + 1, n[1], '#ff4f4f', 'gear');
      art(G, ['.yy.', 'yYyy', 'yyyy', '.yy.'], {
        y: '#f0b52a',
        Y: '#fff1a6'
      }, n[0] + 1, n[1] + 2, 0.5, 0);
    } else if (id === 'ac_rose') {
      if (A.backView) return;
      var m = A.nose || [h.x + h.rx * 0.4, h.y + 2];
      art(G, ['.rr', 'rRr', '.rr'], {
        r: '#e8233f',
        R: '#ff7f95'
      }, m[0] + 3, m[1] + 1, 0.5, 0.5);
      G.set(m[0] + 1, m[1] + 2, '#3fa34d', 'gear');
      G.set(m[0], m[1] + 2, '#3fa34d', 'gear');
      G.set(m[0] - 1, m[1] + 3, '#3fa34d', 'gear');
    } else if (id === 'ac_blaster') {
      drawBlaster(G, A);
    } else if (id === 'ac_raygun') {
      drawRaygun(G, A);
    }
  }
  function drawBlaster(G, A) {
    var p = A.paw;
    art(G, ['..oooob', 'ooOoooo', 'oo.bb..', 'oo.....'], {
      o: '#ff8c1a',
      O: '#ffc27a',
      b: '#2f6bff'
    }, p[0] + 3, p[1] - 3, 0.3, 0.5);
  }
  function drawRaygun(G, A) {
    var p = A.paw;
    art(G, ['.cc.....', 'ccCcccgg', 'cc.cc...', 'cc......'], {
      c: '#9aa3b5',
      C: '#e6ecf5',
      g: '#4dffb0'
    }, p[0] + 3, p[1] - 3, 0.3, 0.5);
  }
  function drawGearBack(G, look, A, pose) {
    var e = look.equipped || {};
    if (pose && pose.prop === 'cape') drawProp(G, 'cape', A);
    if (e.clothes) drawClothesBack(G, e.clothes, A);
    if (e.accessory) drawAccessory(G, e.accessory, A, 'back');
  }
  function drawGearFront(G, look, A, pose) {
    var e = look.equipped || {};
    if (e.clothes) drawClothesFront(G, e.clothes, A);
    if (e.accessory && e.accessory !== 'ac_blaster' && e.accessory !== 'ac_raygun') drawAccessory(G, e.accessory, A, 'front');
    if (e.glasses) drawGlasses(G, e.glasses, A);
    if (e.hat) drawHat(G, e.hat, A);
    // Предмет в лапах: по позе (жанровые сценки) или экипированный бластер в стойке
    if (pose && pose.prop && pose.prop !== 'cape') drawProp(G, pose.prop, A);
    if (pose && pose.hold === 'gun') drawBlaster(G, A);else if (pose && pose.hold === 'ray') drawRaygun(G, A);else if ((e.accessory === 'ac_blaster' || e.accessory === 'ac_raygun') && pose && (pose.kind === 'stand' || pose.kind === 'sit')) {
      // экипированное оружие носим на спине
      var b = A.back;
      art(G, e.accessory === 'ac_blaster' ? ['ooooob', 'oo....'] : ['cccccg', 'cc....'], {
        o: '#ff8c1a',
        b: '#2f6bff',
        c: '#9aa3b5',
        g: '#4dffb0'
      }, b[0] - 1, b[1] + 1, 0.5, 1);
    }
  }

  // ---------- Предметы для движений (pose.prop) ----------
  var PROPS = {
    guitar: {
      at: "hand",
      ax: 0.2,
      ay: 0.6,
      rows: ["....nn", "...n..", "NNnn..", "NNNN..", ".NN..."],
      pal: {
        "n": "#6b3d1c",
        "N": "#e0893a"
      }
    },
    sticks: {
      at: "hand",
      ax: 0.5,
      ay: 0.9,
      rows: ["y...y", ".y.y.", "..y.."],
      pal: {
        "y": "#f1d38a"
      }
    },
    mic: {
      at: "hand",
      ax: 0.5,
      ay: 0.9,
      rows: ["kk", "kK", ".s", ".s"],
      pal: {
        "k": "#26222e",
        "K": "#6a6478",
        "s": "#9aa3b5"
      }
    },
    wand: {
      at: "hand",
      ax: 0.1,
      ay: 0.9,
      rows: ["...yYy", "....y.", "...n..", "..n...", ".n...."],
      pal: {
        "y": "#ffd23d",
        "Y": "#fff1a6",
        "n": "#4a2f1c"
      }
    },
    baton: {
      at: "hand",
      ax: 0.1,
      ay: 0.9,
      rows: [".....w", "....w.", "...w..", ".kk..."],
      pal: {
        "w": "#ffffff",
        "k": "#26222e"
      }
    },
    flag: {
      at: "hand",
      ax: 0.2,
      ay: 1,
      rows: ["grrr", "gwrr", "grrr", "g...", "g...", "g..."],
      pal: {
        "r": "#ff4f6d",
        "w": "#ffffff",
        "g": "#9a5d2e"
      }
    },
    trophy: {
      at: "hand",
      ax: 0.5,
      ay: 0.9,
      rows: ["y...y", "yyYyy", ".yyy.", "..y..", ".yyy."],
      pal: {
        "y": "#ffcc33",
        "Y": "#fff1a6"
      }
    },
    umbrella: {
      at: "hand",
      ax: 0.5,
      ay: 1,
      rows: ["..ppppp..", ".pPpppppp", "ppppppppp", "....n....", "....n....", "....n....", "....nn..."],
      pal: {
        "p": "#9b6bff",
        "P": "#c9b0ff",
        "n": "#4a2f1c"
      }
    },
    bubblewand: {
      at: "hand",
      ax: 0.2,
      ay: 0.9,
      rows: [".cc.", "c..c", ".cc.", "..n.", "..n."],
      pal: {
        "c": "#7fd3ff",
        "n": "#ff8c1a"
      }
    },
    magnifier: {
      at: "hand",
      ax: 0.3,
      ay: 0.6,
      rows: [".ss.", "s..s", "s..s", ".ss.", "...n", "....n"],
      pal: {
        "s": "#d5dbe6",
        "n": "#6b3d1c"
      }
    },
    binoc: {
      at: "hand",
      ax: 0.3,
      ay: 0.6,
      rows: ["kk.kk", "kckkc", "kk.kk"],
      pal: {
        "k": "#26222e",
        "c": "#7fd3ff"
      }
    },
    telescope: {
      at: "hand",
      ax: 0.2,
      ay: 0.5,
      rows: ["......ss", "....sss.", "..nnn...", "nnn....."],
      pal: {
        "s": "#c9b0ff",
        "n": "#9a5d2e"
      }
    },
    feather: {
      at: "hand",
      ax: 0.2,
      ay: 0.9,
      rows: ["....v", "...vV", "..vV.", ".vV..", "n...."],
      pal: {
        "v": "#9b6bff",
        "V": "#c9b0ff",
        "n": "#ffffff"
      }
    },
    yarn: {
      at: "hand",
      ax: 0.3,
      ay: 0.5,
      rows: [".ppp.", "pRpRp", "ppRpp", ".ppp."],
      pal: {
        "p": "#ff6fae",
        "R": "#ffb3d1"
      }
    },
    bone: {
      at: "hand",
      ax: 0.3,
      ay: 0.5,
      rows: ["ll...ll", "lllllll", "ll...ll"],
      pal: {
        "l": "#f4e9d8"
      }
    },
    fish: {
      at: "hand",
      ax: 0.3,
      ay: 0.5,
      rows: ["....b.", ".bbbbb", "bkbBbb", ".bbbbb", "....b."],
      pal: {
        "b": "#4f9bff",
        "B": "#a8d3ff",
        "k": "#1d1a26"
      }
    },
    flower: {
      at: "hand",
      ax: 0.4,
      ay: 0.9,
      rows: [".p.", "pyp", ".p.", ".g.", ".g."],
      pal: {
        "p": "#ff6fae",
        "y": "#ffd23d",
        "g": "#4caf50"
      }
    },
    gloves: {
      at: "hand",
      ax: 0.3,
      ay: 0.5,
      rows: ["rrr", "rRr", "rrr"],
      pal: {
        "r": "#e8302f",
        "R": "#ff8a8a"
      }
    },
    heart: {
      at: "hand",
      ax: 0.5,
      ay: 0.8,
      rows: ["rr.rr", "rRrrr", ".rrr.", "..r.."],
      pal: {
        "r": "#ff4f6d",
        "R": "#ff9fb2"
      }
    },
    teddy: {
      at: "hand",
      ax: 0.3,
      ay: 0.6,
      rows: ["n.n.", "nnn.", "nkkn", "nnn.", "n.n."],
      pal: {
        "n": "#c98a52",
        "k": "#1d1a26"
      }
    },
    camera: {
      at: "hand",
      ax: 0.3,
      ay: 0.6,
      rows: [".kk..", "kkkkk", "kwcwk", "kkkkk"],
      pal: {
        "k": "#26222e",
        "w": "#ffffff",
        "c": "#4f9bff"
      }
    },
    megaphone: {
      at: "hand",
      ax: 0.2,
      ay: 0.5,
      rows: [".....yy", "...yyyy", "yyyyyyy", "...yyyy", ".....yy"],
      pal: {
        "y": "#ff8c1a"
      }
    },
    ruler: {
      at: "hand",
      ax: 0.1,
      ay: 0.6,
      rows: ["yyyyyyyyy", "ykykykyky"],
      pal: {
        "y": "#ffd23d",
        "k": "#6b3d1c"
      }
    },
    shield: {
      at: "hand",
      ax: 0.3,
      ay: 0.6,
      rows: ["ssss", "sbbs", "sbbs", ".ss."],
      pal: {
        "s": "#d5dbe6",
        "b": "#4f9bff"
      }
    },
    bowl: {
      at: "ground",
      ax: 0,
      ay: 1,
      rows: [".nNnNn.", "sSsSsSs", "ssssss.", ".ssss.."],
      pal: {
        "n": "#9a5d2e",
        "N": "#c98a52",
        "s": "#9aa3b5",
        "S": "#d5dbe6"
      }
    },
    pillow: {
      at: "chin",
      ax: 0.5,
      ay: 0,
      rows: [".wwwww.", "wWwwwww", "wwwwwww", ".wwwww."],
      pal: {
        "w": "#ffffff",
        "W": "#e9edf5"
      }
    },
    shades: {
      at: "eyes",
      ax: 0.35,
      ay: 0.5,
      rows: ["kkk.kkk", "kck.kck", ".k...k."],
      pal: {
        "k": "#1d1a26",
        "c": "#4f6bff"
      }
    },
    glasses: {
      at: "eyes",
      ax: 0.35,
      ay: 0.5,
      rows: ["sss.sss", "s.sss.s", "sss.sss"],
      pal: {
        "s": "#c9a24a"
      }
    },
    mask: {
      at: "eyes",
      ax: 0.35,
      ay: 0.5,
      rows: [".bbbbbbb.", "bbBbbBbbb"],
      pal: {
        "b": "#6a3fd1",
        "B": "#c9b0ff"
      }
    },
    headphones: {
      at: "head",
      ax: 0.5,
      ay: 0.6,
      rows: [".kkkkkkk.", "k.......k", "r.......r", "r.......r"],
      pal: {
        "k": "#26222e",
        "r": "#ff4f6d"
      }
    },
    headband: {
      at: "band",
      ax: 0,
      ay: 0,
      rows: [],
      pal: {
        "w": "#ffffff",
        "W": "#d5dbe6"
      }
    },
    karate: {
      at: "band",
      ax: 0,
      ay: 0,
      rows: [],
      pal: {
        "w": "#e8302f",
        "W": "#b0201f"
      }
    },
    ninjaband: {
      at: "band",
      ax: 0,
      ay: 0,
      rows: [],
      pal: {
        "w": "#26222e",
        "W": "#4a4458"
      }
    },
    crown: {
      at: "top",
      ax: 0.5,
      ay: 1,
      rows: ["y.y.y", "yyyyy", "yrybyr"],
      pal: {
        "y": "#ffcc33",
        "r": "#ff3b5c",
        "b": "#3bb9ff"
      }
    },
    nightcap: {
      at: "top",
      ax: 0.3,
      ay: 1,
      rows: [".....w", "....bb", "...bbb.", "..bbbb.", ".bbbbbb", "wwwwwww"],
      pal: {
        "b": "#4f6bff",
        "w": "#ffffff"
      }
    },
    scarf: {
      at: "chin",
      ax: 0.5,
      ay: 0.1,
      rows: ["rrrrrrr", "rRrrrRr", ".....rr", "......r"],
      pal: {
        "r": "#e8302f",
        "R": "#ff8a8a"
      }
    },
    beanie: {
      at: "top",
      ax: 0.5,
      ay: 1,
      rows: ["..w..", ".bbb.", "bbbbb", "bBbBb", "wwwww"],
      pal: {
        "b": "#4f9bff",
        "B": "#2f6fd1",
        "w": "#ffffff"
      }
    },
    lantern: {
      at: "hand",
      ax: 0.5,
      ay: 0.2,
      rows: [".k.", "kyk", "yYy", "kyk", ".k."],
      pal: {
        "k": "#3a3a44",
        "y": "#ffd23d",
        "Y": "#fff6b0"
      }
    },
    icecream: {
      at: "hand",
      ax: 0.5,
      ay: 0.95,
      rows: [".pp.", "pPpp", ".pp.", ".yy.", "..y."],
      pal: {
        "p": "#ff9fc8",
        "P": "#ffffff",
        "y": "#d9a35a"
      }
    },
    fan: {
      at: "hand",
      ax: 0.5,
      ay: 0.95,
      rows: ["ppppp", ".pPp.", "..p..", "..n..", "..n.."],
      pal: {
        "p": "#7fd3ff",
        "P": "#ffffff",
        "n": "#6b3d1c"
      }
    },
    barbell: {
      at: "hand",
      ax: 0.5,
      ay: 0.5,
      rows: ["kk.........kk", "kkSSSSSSSSSkk", "kk.........kk"],
      pal: {
        "k": "#26222e",
        "S": "#b8c0cc"
      }
    },
    rope: {
      at: "hand",
      ax: 0.5,
      ay: 0,
      rows: ["n.......n", ".r.....r.", "..rrrrr.."],
      pal: {
        "n": "#6b3d1c",
        "r": "#ff6fae"
      }
    },
    heromask: {
      at: "eyes",
      ax: 0.4,
      ay: 0.5,
      rows: ["rrrrrrrrr", "rwwrrrwwr", "rrrrrrrrr"],
      pal: {
        "r": "#d0202a",
        "w": "#ffffff"
      }
    },
    goggles: {
      at: "eyes",
      ax: 0.4,
      ay: 0.5,
      rows: ["sssssssss", "skKsssKks", "sssssssss"],
      pal: {
        "s": "#9aa3b5",
        "k": "#26222e",
        "K": "#7fd3ff"
      }
    },
    saber: {
      at: "hand",
      ax: 0.1,
      ay: 0.95,
      rows: [".......C", "......cC", ".....cC.", "....cC..", "...cC...", "..kk....", ".kk....."],
      pal: {
        "c": "#7fd3ff",
        "C": "#e8f8ff",
        "k": "#3a3a44"
      }
    },
    hammer: {
      at: "hand",
      ax: 0.5,
      ay: 0.9,
      rows: ["sssss", "sSsss", "sssss", "..n..", "..n..", "..n.."],
      pal: {
        "s": "#9aa3b5",
        "S": "#dfe5ef",
        "n": "#6b3d1c"
      }
    },
    sword: {
      at: "hand",
      ax: 0.1,
      ay: 0.95,
      rows: [".......s", "......s.", ".....s..", "....s...", "y.ys....", ".yy.....", "n.y....."],
      pal: {
        "s": "#dfe5ef",
        "y": "#c9a24a",
        "n": "#6b3d1c"
      }
    },
    pirhat: {
      at: "top",
      ax: 0.5,
      ay: 1,
      rows: ["..kkk..", ".kkwkk.", "kkkkkkk"],
      pal: {
        "k": "#1d1a26",
        "w": "#ffffff"
      }
    },
    cape: {
      at: "back",
      ax: 0.9,
      ay: 0,
      rows: ["rrrr..", "rRrrr.", "rrrrrr", ".rrrrr", "..rrrr"],
      pal: {
        "r": "#e8302f",
        "R": "#ff8a8a"
      }
    }
  };
  function drawProp(G, id, A) {
    var pr = PROPS[id];
    if (!pr) return;
    var h = A.head;
    if (pr.at === 'band') {
      if (A.backView) return;
      var y = Math.round(h.y - h.ry * 0.45);
      for (var x = Math.round(h.x - h.rx + 1); x <= Math.round(h.x + h.rx - 1); x++) G.set(x, y, pr.pal.w, 'gear');
      var bx = Math.round(h.x - h.rx);
      G.set(bx, y, pr.pal.w, 'gear');
      G.set(bx - 1, y + 1, pr.pal.w, 'gear');
      G.set(bx - 2, y + 1, pr.pal.W, 'gear');
      G.set(bx - 1, y + 2, pr.pal.W, 'gear');
      G.set(bx - 3, y + 2, pr.pal.W, 'gear');
      return;
    }
    var px, py;
    if (pr.at === 'hand') {
      px = A.hand[0] + 1;
      py = A.hand[1];
    } else if (pr.at === 'ground') {
      px = Math.round(A.body.x + A.body.rx + 3);
      py = A.ground + 1;
    } else if (pr.at === 'chin') {
      px = Math.round(h.x);
      py = Math.round(h.y + h.ry - 1);
    } else if (pr.at === 'eyes') {
      if (A.backView) return;
      px = Math.round((A.eyeL[0] + A.eyeR[0]) / 2 + 1);
      py = A.eyeL[1];
    } else if (pr.at === 'head') {
      px = Math.round(h.x);
      py = Math.round(h.y);
    } else if (pr.at === 'top') {
      px = A.headTop[0];
      py = A.headTop[1] + 1;
    } else {
      px = A.back[0];
      py = A.back[1];
    }
    art(G, pr.rows, pr.pal, px, py, pr.ax, pr.ay);
  }

  // Процедурный пиксель-арт питомцев. Питомец собирается из частей (тело, голова 3/4, уши, лапы,
  // хвост, морда) по параметрам позы, затем окрашивается узором породы, получает объём и контур.
  // Один и тот же набор поз используется для всех стадий: малыш/подросток/взрослый отличаются
  // размерами и пропорциями (большая голова и короткие лапки у малыша).

  var FW = 48; // ширина кадра в «пикселях»
  var FH = 40; // высота кадра
  var GROUND = FH - 2;
  var INK = '#1d1a26';
  var WHITE = '#ffffff';

  // ---------- Внешность → палитра и размеры ----------

  function lookOf(pet) {
    var b = breed(pet.breed);
    var coat = COATS[pet.coat] || COATS.grey;
    var skin = pet.equipped && pet.equipped.skin ? SKINS[pet.equipped.skin] : null;
    var pal = {
      base: coat.base,
      second: coat.second,
      light: coat.light,
      eyes: [EYES[pet.eyes[0]] || EYES.green, EYES[pet.eyes[1]] || EYES.green],
      nose: coat.nose || (pet.species === 'cat' ? '#f08ca0' : '#2a2430'),
      inner: '#f4a3b4',
      fx: null
    };
    if (b.patterns && pet.pattern === 'points') pal.second = shade(coat.base, -0.62);
    if (pet.pattern === 'points_mitten') pal.second = shade(coat.base, -0.55);
    if (pet.breed === 'cat_sphynx') pal.inner = '#e88f9c';
    if (skin) {
      pal.base = skin.base;
      pal.second = skin.second;
      pal.light = skin.light;
      if (skin.eye) pal.eyes = [skin.eye, skin.eye];
      pal.fx = skin.fx || null;
      if (skin.fx === 'shadow' || skin.fx === 'neon') pal.nose = skin.second;
    }
    return {
      pet: pet,
      breed: b,
      species: pet.species,
      pattern: pet.pattern,
      features: pet.features || [],
      pal: pal,
      seed: pet.seed,
      equipped: pet.equipped || {},
      size: pet.size || 1
    };
  }
  function dims(look, stage) {
    var b = look.breed;
    var s = look.size;
    var base = [{
      bodyL: 11,
      bodyH: 7,
      headW: 13,
      headH: 12,
      legL: 3,
      legW: 2,
      ear: 4,
      tail: 6,
      eye: 3
    }, {
      bodyL: 15,
      bodyH: 8,
      headW: 13,
      headH: 12,
      legL: 4,
      legW: 2,
      ear: 4,
      tail: 8,
      eye: 2
    }, {
      bodyL: 19,
      bodyH: 10,
      headW: 14,
      headH: 12,
      legL: 5,
      legW: 3,
      ear: 5,
      tail: 10,
      eye: 2
    }][stage];
    var d = {
      bodyL: Math.round(base.bodyL * b.body * s),
      bodyH: Math.round(base.bodyH * (0.9 + 0.1 * b.body) * s + (b.fluff > 0 ? 1 : 0)),
      headW: Math.round(base.headW * b.head * (look.species === 'dog' ? 0.95 : 1)),
      headH: Math.round(base.headH * b.head * (look.species === 'dog' ? 0.92 : 1)),
      legL: Math.max(2, Math.round(base.legL * b.leg * s)),
      legW: base.legW,
      ear: base.ear,
      tail: Math.round(base.tail * s),
      eye: base.eye,
      snout: b.snout ? Math.max(1, Math.round(b.snout * (stage === 0 ? 0.6 : stage === 1 ? 0.85 : 1))) : 0,
      stage: stage
    };
    if (d.headW % 2 === 0) d.headW++;
    return d;
  }

  // ---------- Узоры шерсти ----------

  function noise(seed, x, y) {
    return hash32(seed + ':' + x + ':' + y) % 1000 / 1000;
  }
  function smooth(seed, u, v, scale) {
    var x = u * scale;
    var y = v * scale;
    var x0 = Math.floor(x);
    var y0 = Math.floor(y);
    var fx = x - x0;
    var fy = y - y0;
    var a = noise(seed, x0, y0);
    var b = noise(seed, x0 + 1, y0);
    var c = noise(seed, x0, y0 + 1);
    var d = noise(seed, x0 + 1, y0 + 1);
    var sx = fx * fx * (3 - 2 * fx);
    var sy = fy * fy * (3 - 2 * fy);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  }
  var PART_ID = {
    body: 1,
    head: 2,
    leg: 3,
    tail: 4,
    ear: 5,
    snout: 6,
    haunch: 7,
    paw: 8,
    back: 9
  };
  function furColorFn(look, g) {
    var pal = look.pal;
    var pat = look.pattern;
    var f = look.features;
    var seed = look.seed;
    var has = function has(id) {
      return f.indexOf(id) !== -1;
    };
    g.d.stage;
    return function (part, u, v, x, y) {
      var flop = part === 'flop';
      if (flop) part = 'ear';
      var c = pal.base;
      var pid = PART_ID[part] || 0;
      var isPaw = part === 'leg' && u > 0.45;
      var chest = part === 'body' && u > 0.45 && v > -0.2 || part === 'body' && g.pose.kind === 'sit' && v > 0.2 && u > -0.2;
      var belly = part === 'body' && v > 0.55;
      var muzzle = part === 'snout' || part === 'head' && v > 0.25 && u > -0.25 && u < 0.75;
      switch (pat) {
        case 'stripes':
        case 'stripes_socks':
          {
            if (part === 'body' || part === 'haunch') {
              var band = Math.floor((u + 1) * 3.2 + v * 0.8);
              if (band % 2 === 0 && v < 0.5) c = pal.second;
              if (belly) c = mix(pal.base, pal.light, 0.5);
            } else if (part === 'head') {
              if (v < -0.35 && Math.round(u * 5) % 2 === 0) c = pal.second;
              if (v > 0.2 && u > -0.1 && u < 0.7) c = mix(pal.base, pal.light, 0.55);
            } else if (part === 'tail') {
              if (Math.floor((u + 1) * 3) % 2 === 1) c = pal.second;
            } else if (part === 'leg' && !isPaw) {
              if (Math.floor((u + 1) * 2.5) % 2 === 1) c = pal.second;
            }
            if (pat === 'stripes_socks' && isPaw) c = pal.light;
            break;
          }
        case 'tuxedo':
          if (chest || belly || isPaw || part === 'head' && v > 0.3 && u > -0.3 && u < 0.8) c = pal.light;
          break;
        case 'calico':
          {
            c = pal.light;
            var n = smooth(seed + pid, u + pid * 3, v, 1.6);
            if (n > 0.62) c = pal.base;else if (n < 0.3) c = '#3a3940';
            if (muzzle || belly || isPaw) c = pal.light;
            if (part === 'ear') c = u < 0 ? pal.base : '#3a3940';
            break;
          }
        case 'points':
        case 'points_mitten':
          {
            var pt = false;
            if (part === 'ear' || part === 'tail') pt = true;
            if (part === 'leg' && u > -0.2) pt = true;
            if (part === 'head' && (u - 0.25) * (u - 0.25) + (v - 0.25) * (v - 0.25) < 0.28) pt = true;
            if (part === 'snout') pt = true;
            if (pt) c = mix(pal.base, pal.second, part === 'head' ? 0.75 : 0.9);
            if (pat === 'points_mitten' && (isPaw || chest)) c = '#fbf6ee';
            break;
          }
        case 'spots':
          {
            if (part !== 'head' || v < 0.2) {
              var sp = noise(seed + pid, Math.round(u * 6), Math.round(v * 4));
              if (sp > 0.78 && (x + y) % 2 === 0) c = pal.second;
            }
            if (belly || muzzle) c = mix(pal.base, pal.light, 0.6);
            break;
          }
        case 'wrinkles':
          if (part === 'head' && v < -0.2 && Math.round(v * 8) % 3 === 0 || part === 'body' && u > 0.5 && Math.round(u * 9) % 3 === 0) c = shade(pal.base, -0.12);
          break;
        case 'corgi':
          if (chest || belly || part === 'leg' || muzzle || part === 'head' && u > -0.05 && u < 0.35 && v < 0.2) c = pal.light;
          if (part === 'ear') c = pal.base;
          break;
        case 'saddle':
          if (part === 'body' && v < 0.15 && u > -0.75 && u < 0.45) c = '#2f2a2e';
          if (part === 'leg' || belly || chest || muzzle) c = pal.light;
          if (part === 'tail' && u > 0.4) c = pal.light;
          if (part === 'head' && u > -0.05 && u < 0.3 && v < 0.2) c = pal.light;
          break;
        case 'saddle_black':
          if (part === 'body' && v < 0.2 && u < 0.55 || part === 'tail' && u < 0.5) c = pal.second;
          if (part === 'snout' || part === 'head' && v > 0.35 && u > 0.2) c = pal.second;
          break;
        case 'urajiro':
          if (belly || chest || part === 'leg' && u > 0 || part === 'head' && v > 0.15 && u > -0.4 || part === 'snout' || part === 'tail' && v > 0.3) c = pal.light;
          break;
        case 'tan_points':
          if (part === 'leg' && u > 0 || part === 'snout' || part === 'head' && v > -0.05 && v < 0.15 && (Math.abs(u - 0.05) < 0.12 || Math.abs(u - 0.6) < 0.12) || belly) c = '#b8743f';
          break;
        case 'mask':
          if (part === 'snout' || part === 'ear' || part === 'head' && v > 0.15 && u > 0.05 && u < 0.85) c = pal.second;
          break;
        case 'dalmatian':
          {
            c = pal.base;
            var dn = noise(seed + pid * 7, Math.round(u * 5 + v), Math.round(v * 4));
            if (dn > 0.72 && part !== 'snout') c = '#26232b';
            if (part === 'ear' && u < 0) c = '#26232b';
            break;
          }
        case 'husky':
          if (belly || chest || part === 'leg' && u > -0.3 || part === 'snout' || part === 'head' && (v > 0.0 || v > -0.45 && Math.abs(u - 0.3) < 0.2)) c = pal.light;
          if (part === 'tail' && v > 0) c = pal.light;
          break;
        case 'curly':
          if ((x + y * 2) % 3 === 0 && part !== 'snout') c = shade(pal.base, -0.1);
          if ((x * 2 + y) % 5 === 0) c = shade(pal.base, 0.12);
          break;
        case 'patch':
          {
            var pn = smooth(seed + 3, u + pid, v, 1.3);
            if (pn > 0.6 && part !== 'snout') c = pal.light;
            break;
          }
        case 'socks':
          if (isPaw) c = pal.light;
          if (part === 'snout') c = mix(pal.base, pal.light, 0.5);
          break;
        default:
          if (part === 'snout') c = mix(pal.base, pal.light, 0.35);
      }
      if (flop && pal.fx !== 'rainbow') c = shade(c, -0.16);
      // Особенности внешности
      if (has('white_socks') && isPaw) c = pal.light;
      if (has('white_chest') && chest) c = pal.light;
      if (has('tail_tip') && part === 'tail' && u > 0.55) c = pal.light;
      if (has('eye_patch') && part === 'head' && (u - 0.55) * (u - 0.55) + (v + 0.05) * (v + 0.05) < 0.07) c = pal.second === pal.base ? shade(pal.base, -0.4) : pal.second;
      if (has('star_mark') && part === 'head' && Math.abs(u - 0.15) < 0.09 && v > -0.62 && v < -0.38) c = '#fff6b0';

      // Одежда перекрашивает тело
      var cc = clothesColor(look, part, u, v, x, y);
      if (cc) c = cc;

      // Эффекты скинов
      var fx = pal.fx;
      if (fx === 'rainbow') c = hsl((x * 9 + y * 4 + (part === 'tail' ? 40 : 0)) % 360, 85, 66);else if (fx === 'galaxy') {
        var gs = noise(seed, x, y);
        if (gs > 0.93) c = '#ffffff';else if (gs > 0.82) c = pal.light;else c = mix(pal.base, pal.second, smooth(seed, x / 6, y / 6, 1));
      } else if (fx === 'lava') {
        if (noise(seed + 5, x, Math.floor(y / 2)) > 0.8) c = pal.second;
        if (noise(seed + 9, x, y) > 0.95) c = pal.light;
      } else if (fx === 'gold') {
        if ((x + y) % 7 === 0 && noise(seed, x, y) > 0.6) c = '#fffbe0';
      } else if (fx === 'retro') {
        // 4 оттенка «старой портативной консоли»
        var l = lum(c);
        c = l > 0.7 ? '#cadc9f' : l > 0.45 ? '#8bac0f' : l > 0.25 ? '#306230' : '#0f380f';
      }
      return c;
    };
  }
  function lum(hex) {
    var n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
  }

  // ---------- Позы ----------
  // kind: stand | sit | lie | sleep | rear | jump | back | fall
  // legs: смещения лап [ближняя передняя, дальняя передняя, ближняя задняя, дальняя задняя] (dx, lift)

  var DEF_POSE = {
    kind: 'stand',
    by: 0,
    bx: 0,
    hdx: 0,
    hdy: 0,
    tail: 0,
    eyes: 'open',
    mouth: 'none',
    ears: 'up',
    legs: null,
    paws: 0,
    shake: 0,
    blush: false,
    tear: false,
    tongue: false,
    breathe: 0
  };
  function P$5(o) {
    var r = {};
    for (var k in DEF_POSE) r[k] = DEF_POSE[k];
    for (k in o) r[k] = o[k];
    return r;
  }

  // Набор анимаций. fps — скорость, loop — зацикленность.
  var ANIMS = {
    idle: {
      fps: 3,
      frames: [P$5({}), P$5({
        tail: 8
      }), P$5({}), P$5({
        tail: 8,
        eyes: 'closed'
      })]
    },
    walk: {
      fps: 8,
      frames: [P$5({
        legs: [[2, 0], [-1, 1], [-2, 0], [1, 1]],
        by: 0
      }), P$5({
        legs: [[1, 1], [0, 0], [-1, 1], [0, 0]],
        by: -1,
        tail: 6
      }), P$5({
        legs: [[-1, 0], [2, 0], [1, 0], [-2, 0]],
        by: 0
      }), P$5({
        legs: [[0, 0], [1, 1], [0, 0], [-1, 1]],
        by: -1,
        tail: 6
      })]
    },
    run: {
      fps: 12,
      frames: [P$5({
        legs: [[3, 0], [2, 1], [-3, 1], [-2, 0]],
        by: 0,
        ears: 'back',
        tail: -10
      }), P$5({
        legs: [[1, 2], [0, 2], [-1, 2], [0, 2]],
        by: -2,
        ears: 'back',
        tail: -6
      }), P$5({
        legs: [[-2, 0], [-1, 1], [2, 1], [3, 0]],
        by: 0,
        ears: 'back',
        tail: -10
      }), P$5({
        legs: [[0, 1], [1, 1], [0, 1], [-1, 1]],
        by: -1,
        ears: 'back',
        tail: -6
      })]
    },
    sit: {
      fps: 2,
      frames: [P$5({
        kind: 'sit'
      }), P$5({
        kind: 'sit',
        tail: 10
      }), P$5({
        kind: 'sit'
      }), P$5({
        kind: 'sit',
        tail: 10,
        eyes: 'closed'
      })]
    },
    lie: {
      fps: 2,
      frames: [P$5({
        kind: 'lie'
      }), P$5({
        kind: 'lie',
        tail: 8
      })]
    },
    sleep: {
      fps: 1.2,
      frames: [P$5({
        kind: 'sleep',
        eyes: 'closed',
        ears: 'down'
      }), P$5({
        kind: 'sleep',
        eyes: 'closed',
        ears: 'down',
        breathe: 1
      })]
    },
    yawn: {
      fps: 3,
      frames: [P$5({
        kind: 'sit',
        eyes: 'closed',
        mouth: 'open'
      }), P$5({
        kind: 'sit',
        eyes: 'closed',
        mouth: 'open',
        hdy: -1
      })]
    },
    crouch: {
      fps: 6,
      frames: [P$5({
        by: 2,
        hdy: 1,
        ears: 'back',
        legs: [[1, -1], [1, -1], [-1, -1], [-1, -1]]
      })]
    },
    jump: {
      fps: 6,
      frames: [P$5({
        kind: 'jump',
        ears: 'back'
      })]
    },
    land: {
      fps: 8,
      frames: [P$5({
        by: 1,
        hdy: 1
      })]
    },
    scratch: {
      fps: 6,
      frames: [P$5({
        kind: 'rear',
        paws: 0,
        eyes: 'angry'
      }), P$5({
        kind: 'rear',
        paws: 1,
        eyes: 'angry'
      }), P$5({
        kind: 'rear',
        paws: 2,
        eyes: 'angry'
      }), P$5({
        kind: 'rear',
        paws: 1,
        eyes: 'angry'
      })]
    },
    eat: {
      fps: 4,
      frames: [P$5({
        hdy: 4,
        hdx: 2,
        eyes: 'happy',
        mouth: 'open'
      }), P$5({
        hdy: 5,
        hdx: 2,
        eyes: 'happy'
      })]
    },
    happy: {
      fps: 6,
      frames: [P$5({
        eyes: 'happy',
        mouth: 'smile',
        tail: 15,
        blush: true
      }), P$5({
        by: -2,
        eyes: 'happy',
        mouth: 'open',
        tail: -5,
        blush: true
      })]
    },
    scared: {
      fps: 10,
      frames: [P$5({
        by: 2,
        shake: -1,
        eyes: 'wide',
        ears: 'back',
        tail: -25,
        hdy: 1
      }), P$5({
        by: 2,
        shake: 1,
        eyes: 'wide',
        ears: 'back',
        tail: -25,
        hdy: 1
      })]
    },
    angry: {
      fps: 5,
      frames: [P$5({
        by: -1,
        eyes: 'angry',
        mouth: 'open',
        ears: 'back',
        tail: 30
      }), P$5({
        by: -2,
        eyes: 'angry',
        mouth: 'open',
        ears: 'back',
        tail: 35
      })]
    },
    sad: {
      fps: 1.5,
      frames: [P$5({
        kind: 'sit',
        eyes: 'sad',
        ears: 'down',
        hdy: 2,
        tail: -10
      }), P$5({
        kind: 'sit',
        eyes: 'sad',
        ears: 'down',
        hdy: 2,
        tail: -10,
        tear: true
      })]
    },
    love: {
      fps: 3,
      frames: [P$5({
        kind: 'sit',
        eyes: 'heart',
        blush: true,
        tail: 12
      }), P$5({
        kind: 'sit',
        eyes: 'heart',
        blush: true,
        tail: 4,
        hdy: -1
      })]
    },
    dance: {
      fps: 6,
      frames: [P$5({
        kind: 'rear',
        paws: 3,
        eyes: 'happy',
        mouth: 'open',
        shake: -1
      }), P$5({
        kind: 'rear',
        paws: 4,
        eyes: 'happy',
        mouth: 'smile',
        shake: 0,
        by: -1
      }), P$5({
        kind: 'rear',
        paws: 3,
        eyes: 'happy',
        mouth: 'open',
        shake: 1
      }), P$5({
        kind: 'rear',
        paws: 4,
        eyes: 'happy',
        mouth: 'smile',
        shake: 0,
        by: -1
      })]
    },
    fall: {
      fps: 3,
      frames: [P$5({
        kind: 'fall',
        eyes: 'dizzy',
        mouth: 'open'
      }), P$5({
        kind: 'fall',
        eyes: 'dizzy',
        paws: 1
      })]
    },
    beg: {
      fps: 3,
      frames: [P$5({
        kind: 'sit',
        paws: 1,
        eyes: 'wide',
        ears: 'up',
        tail: 15
      }), P$5({
        kind: 'sit',
        paws: 2,
        eyes: 'wide',
        tail: 5
      })]
    },
    shoot: {
      fps: 8,
      frames: [P$5({
        eyes: 'angry',
        hold: 'gun',
        by: 0
      }), P$5({
        eyes: 'angry',
        hold: 'gun',
        shake: -1,
        by: 0
      })]
    },
    zap: {
      fps: 6,
      frames: [P$5({
        kind: 'rear',
        paws: 5,
        eyes: 'wide',
        hold: 'ray'
      }), P$5({
        kind: 'rear',
        paws: 5,
        eyes: 'open',
        hold: 'ray',
        shake: -1
      })]
    },
    peek: {
      fps: 2,
      frames: [P$5({
        eyes: 'wide',
        ears: 'up',
        hdy: -1
      }), P$5({
        eyes: 'open',
        ears: 'up'
      })]
    },
    back: {
      fps: 1.5,
      frames: [P$5({
        kind: 'back'
      }), P$5({
        kind: 'back',
        tail: 10
      })]
    },
    hiss: {
      fps: 6,
      frames: [P$5({
        by: -3,
        eyes: 'angry',
        mouth: 'open',
        ears: 'back',
        tail: 40,
        legs: [[1, 0], [1, 0], [-1, 0], [-1, 0]]
      }), P$5({
        by: -3,
        eyes: 'angry',
        mouth: 'open',
        ears: 'back',
        tail: 45,
        shake: 1
      })]
    },
    bark: {
      fps: 5,
      frames: [P$5({
        eyes: 'open',
        mouth: 'open',
        tail: 20,
        hdy: -1
      }), P$5({
        eyes: 'open',
        mouth: 'none',
        tail: 10
      })]
    },
    pet: {
      fps: 3,
      frames: [P$5({
        kind: 'sit',
        eyes: 'happy',
        blush: true,
        ears: 'down',
        tail: 15
      }), P$5({
        kind: 'sit',
        eyes: 'happy',
        blush: true,
        ears: 'down',
        tail: 5,
        hdy: 1
      })]
    },
    sniff: {
      fps: 4,
      frames: [P$5({
        hdy: 3,
        hdx: 2,
        eyes: 'open'
      }), P$5({
        hdy: 4,
        hdx: 2,
        eyes: 'closed'
      })]
    },
    hold: {
      fps: 3,
      frames: [P$5({
        kind: 'sit',
        eyes: 'happy',
        mouth: 'smile',
        hold: 'item'
      })]
    }
  };

  // ---------- Геометрия кадра ----------

  function layout(look, d, pose) {
    var g = {
      d: d,
      pose: pose,
      look: look
    };
    var cx = 22 + pose.bx + pose.shake;
    var by = pose.by;
    var k = pose.kind;
    g.legs = [];
    if (k === 'stand' || k === 'jump') {
      g.body = {
        x: cx,
        y: GROUND - d.legL - d.bodyH / 2 + 1 + by,
        rx: d.bodyL / 2,
        ry: d.bodyH / 2,
        a: k === 'jump' ? -0.22 : 0
      };
      var fx = g.body.x + g.body.rx - d.legW - 1;
      var bxp = g.body.x - g.body.rx + 1;
      var L = pose.legs || [[0, 0], [0, 0], [0, 0], [0, 0]];
      var top = g.body.y + 1;
      if (k === 'jump') {
        g.legs = [{
          x0: fx + 1,
          y0: top - 1,
          x1: fx + d.legL + 1,
          y1: top + d.legL - 2,
          far: false
        }, {
          x0: fx - 1,
          y0: top,
          x1: fx + d.legL - 1,
          y1: top + d.legL - 1,
          far: true
        }, {
          x0: bxp + 1,
          y0: top,
          x1: bxp - d.legL,
          y1: top + d.legL - 1,
          far: false
        }, {
          x0: bxp + 2,
          y0: top,
          x1: bxp - d.legL + 2,
          y1: top + d.legL,
          far: true
        }];
      } else {
        var gy = GROUND;
        g.legs = [{
          x0: fx + L[0][0],
          y0: top,
          x1: fx + L[0][0],
          y1: gy - L[0][1],
          far: false
        }, {
          x0: fx - 2 + L[1][0],
          y0: top,
          x1: fx - 2 + L[1][0],
          y1: gy - L[1][1],
          far: true
        }, {
          x0: bxp + L[2][0],
          y0: top,
          x1: bxp + L[2][0],
          y1: gy - L[2][1],
          far: false
        }, {
          x0: bxp + 2 + L[3][0],
          y0: top,
          x1: bxp + 2 + L[3][0],
          y1: gy - L[3][1],
          far: true
        }];
      }
      g.head = {
        x: g.body.x + g.body.rx - 1 + pose.hdx,
        y: g.body.y - g.body.ry - d.headH / 2 + 4 + pose.hdy + (k === 'jump' ? -1 : 0)
      };
      g.tailBase = {
        x: g.body.x - g.body.rx + 1,
        y: g.body.y - g.body.ry / 2
      };
      g.tailAngle = 55 + pose.tail;
    } else if (k === 'sit') {
      var sl = d.bodyL * 0.42 + 1;
      var sa = -0.95;
      g.body = {
        x: cx - 1,
        y: GROUND - d.legL * 0.35 - sl * 0.6 + by,
        rx: sl,
        ry: d.bodyH / 2 + 0.5,
        a: sa
      };
      var hr = Math.max(3, d.legL / 2 + 2.5);
      g.haunch = {
        x: g.body.x - sl * 0.35,
        y: GROUND - hr + 1.5,
        r: hr
      };
      var chx = g.body.x + Math.cos(sa) * sl * 0.45;
      var chy = g.body.y - Math.sin(-sa) * sl * 0.45;
      var lx = Math.round(chx + 1);
      var p1 = pose.paws === 1 ? -4 : pose.paws === 2 ? -2 : 0;
      g.legs = [{
        x0: lx,
        y0: chy + 1,
        x1: lx + (p1 ? 2 : 0),
        y1: GROUND + p1 * 1.5,
        far: false,
        paw: !!p1
      }, {
        x0: lx - 2,
        y0: chy + 1,
        x1: lx - 2,
        y1: GROUND,
        far: true
      }];
      var topx = g.body.x + Math.cos(sa) * sl;
      var topy = g.body.y - Math.sin(-sa) * sl;
      g.head = {
        x: topx + 1 + pose.hdx,
        y: topy - d.headH / 2 + 4 + pose.hdy
      };
      g.tailBase = {
        x: g.haunch.x - hr + 1,
        y: GROUND - 1
      };
      g.tailAngle = -5 + pose.tail * 0.5;
      g.tailFlat = true;
    } else if (k === 'lie') {
      g.body = {
        x: cx - 2,
        y: GROUND - d.bodyH / 2 + 1 + by,
        rx: d.bodyL / 2 + 1,
        ry: d.bodyH / 2 - 0.5,
        a: 0
      };
      var chestX = g.body.x + g.body.rx - 2;
      g.legs = [{
        x0: chestX,
        y0: GROUND - 1,
        x1: chestX + d.legL + 2,
        y1: GROUND - 1,
        far: false,
        horiz: true
      }, {
        x0: chestX - 2,
        y0: GROUND - 2,
        x1: chestX + d.legL,
        y1: GROUND - 2,
        far: true,
        horiz: true
      }];
      g.head = {
        x: g.body.x + g.body.rx + 1 + pose.hdx,
        y: GROUND - d.headH / 2 - 1 + pose.hdy
      };
      g.tailBase = {
        x: g.body.x - g.body.rx + 1,
        y: GROUND - 2
      };
      g.tailAngle = 0 + pose.tail * 0.5;
      g.tailFlat = true;
    } else if (k === 'sleep') {
      var r = d.bodyL * 0.42 + 1 + pose.breathe * 0.5;
      g.body = {
        x: cx,
        y: GROUND - r + 1,
        rx: r + 1,
        ry: r - 0.5 + pose.breathe * 0.5,
        a: 0
      };
      g.head = {
        x: g.body.x + r * 0.55,
        y: GROUND - d.headH / 2 + 1
      };
      g.tailBase = {
        x: g.body.x - r + 1,
        y: GROUND - 1
      };
      g.tailWrap = true;
      g.tailAngle = 0;
    } else if (k === 'rear') {
      var len = d.bodyL * 0.48 + 1;
      g.body = {
        x: cx,
        y: GROUND - d.legL - len * 0.75 + by,
        rx: len,
        ry: d.bodyH / 2,
        a: -1.2
      };
      var hipY = g.body.y + len * 0.7;
      g.legs = [{
        x0: g.body.x + 1,
        y0: hipY,
        x1: g.body.x + 2,
        y1: GROUND,
        far: false
      }, {
        x0: g.body.x - 2,
        y0: hipY,
        x1: g.body.x - 2,
        y1: GROUND,
        far: true
      }];
      var chestY = g.body.y - len * 0.55;
      var pw = [[[4, -1], [3, 1]],
      // scratch 0
      [[5, -4], [4, -2]],
      // scratch 1
      [[5, 2], [4, 0]],
      // scratch 2
      [[2, -6], [-3, -5]],
      // dance: лапы вверх
      [[4, 1], [-2, 2]],
      // dance 2
      [[6, -1], [5, 0]] // держит предмет перед собой
      ][pose.paws || 0];
      g.legs.push({
        x0: g.body.x + 2,
        y0: chestY + 1,
        x1: g.body.x + 2 + pw[0][0],
        y1: chestY + 1 + pw[0][1],
        far: false,
        arm: true
      });
      g.legs.push({
        x0: g.body.x + 1,
        y0: chestY + 2,
        x1: g.body.x + 1 + pw[1][0],
        y1: chestY + 2 + pw[1][1],
        far: true,
        arm: true
      });
      g.head = {
        x: g.body.x + 2 + pose.hdx,
        y: g.body.y - len - d.headH / 2 + 5 + pose.hdy
      };
      g.tailBase = {
        x: g.body.x - 2,
        y: hipY
      };
      g.tailAngle = 10 + pose.tail;
    } else if (k === 'fall') {
      g.body = {
        x: cx - 1,
        y: GROUND - d.bodyH / 2 + 1,
        rx: d.bodyL / 2,
        ry: d.bodyH / 2 - 0.5,
        a: 0
      };
      var wig = pose.paws ? 1 : -1;
      var ty = g.body.y - g.body.ry + 1;
      g.legs = [{
        x0: g.body.x + 3,
        y0: ty,
        x1: g.body.x + 4 + wig,
        y1: ty - d.legL - 1,
        far: false
      }, {
        x0: g.body.x + 1,
        y0: ty,
        x1: g.body.x + 1 - wig,
        y1: ty - d.legL,
        far: true
      }, {
        x0: g.body.x - 3,
        y0: ty,
        x1: g.body.x - 4 + wig,
        y1: ty - d.legL - 1,
        far: false
      }, {
        x0: g.body.x - 5,
        y0: ty,
        x1: g.body.x - 5 - wig,
        y1: ty - d.legL,
        far: true
      }];
      g.head = {
        x: g.body.x + g.body.rx + 2,
        y: GROUND - d.headH / 2
      };
      g.tailBase = {
        x: g.body.x - g.body.rx + 1,
        y: GROUND - 2
      };
      g.tailAngle = 20 + pose.tail;
    } else if (k === 'back') {
      var bry = d.bodyL * 0.38 + 1;
      g.body = {
        x: cx + 1,
        y: GROUND - bry + 1,
        rx: d.bodyH * 0.7 + 1,
        ry: bry,
        a: 0
      };
      g.head = {
        x: g.body.x,
        y: g.body.y - bry - d.headH / 2 + 4
      };
      g.tailBase = {
        x: g.body.x + 2,
        y: GROUND - 1
      };
      g.tailAngle = -15 + pose.tail * 0.5;
      g.tailFlat = true;
      g.backView = true;
    }
    g.head.rx = d.headW / 2;
    g.head.ry = d.headH / 2;
    return g;
  }

  // ---------- Части тела ----------

  function drawTail(G, look, g) {
    var d = g.d;
    var t = look.breed.tail;
    var sx = g.tailBase.x;
    var sy = g.tailBase.y;
    var thick = d.stage === 0 ? 2 : 2;
    if (t === 'cat_thick' || t === 'otter') thick = 3;
    if (t === 'fluffy' || t === 'fluffy_down') thick = d.stage === 0 ? 3 : 4;
    if (t === 'cat_thin') thick = d.stage === 2 ? 2 : 1;
    var len = d.tail;
    if (t === 'stub') {
      G.ellipse(sx - 1, sy, 1.5, 1.5, 'fur', 'tail');
      return;
    }
    if (t === 'curl' || t === 'curl_fluffy') {
      // Хвост-бублик над спиной
      var rr = t === 'curl_fluffy' ? 3 : 2.5;
      var ccx = sx + 1;
      var ccy = g.tailFlat || g.tailWrap ? sy - 2 : g.body.y - g.body.ry - rr + 1;
      if (g.kind === 'back' || g.backView) ccy = sy - 3;
      var th = t === 'curl_fluffy' ? 3 : 2;
      for (var a = 0; a < 330; a += 15) {
        var rad = (a + (g.pose.tail || 0)) * Math.PI / 180;
        G.ellipse(ccx + Math.cos(rad) * rr, ccy - Math.sin(rad) * rr, th / 2, th / 2, 'fur', 'tail');
      }
      return;
    }
    if (g.tailWrap) {
      // Хвост обёрнут вокруг спящего клубочка
      var R = g.body.rx - 0.5;
      for (var s = 0; s <= 14; s++) {
        var ang = Math.PI + s / 14 * Math.PI * 0.75;
        var px = g.body.x + Math.cos(ang) * R;
        var py = GROUND - 1 - Math.max(0, Math.sin(ang - Math.PI) * 2);
        G.ellipse(px + s * 0.9 - 3, py, thick / 2, thick / 2, 'fur', 'tail');
        G.lu[Math.round(py) * G.w + Math.round(px + s * 0.9 - 3)] = s / 14 * 2 - 1;
      }
      return;
    }
    // Цепочка сегментов с изгибом
    var base = g.tailAngle * Math.PI / 180;
    var curve = t === 'cat' || t === 'cat_thin' || t === 'cat_thick' || t === 'fluffy' ? 0.09 : t === 'fluffy_down' ? -0.06 : 0.02;
    if (t === 'fluffy_down') base = (g.tailAngle - 70) * Math.PI / 180;
    if (g.tailFlat) curve = 0.12;
    var x = sx;
    var y = sy;
    var ang2 = base;
    var steps = Math.max(3, Math.round(len));
    for (var i = 0; i < steps; i++) {
      var u = i / (steps - 1) * 2 - 1;
      var th2 = thick;
      if (t === 'otter' || t === 'cat_thin') th2 = Math.max(1, thick - Math.floor(i / steps * 2));
      if (t === 'fluffy' || t === 'fluffy_down') th2 = thick + (i > steps * 0.3 && i < steps * 0.85 ? 1 : 0);
      var hx = Math.round(x);
      var hy = Math.round(y);
      if (th2 <= 1) G.set(hx, hy, 'fur', 'tail', u, 0);else {
        var r2 = th2 / 2;
        for (var oy = -r2; oy < r2; oy++) for (var ox = -r2; ox < r2; ox++) if (ox * ox + oy * oy <= r2 * r2 + 0.3) G.set(hx + ox + 0.5, hy + oy + 0.5, 'fur', 'tail', u, oy / r2);
      }
      // направление: 0° — назад (влево), 90° — вверх
      x -= Math.cos(ang2);
      y -= Math.sin(ang2);
      ang2 += curve * (g.tailFlat ? -1 : 1) * (i > steps * 0.5 ? 1.6 : 0.6);
      if (y > GROUND) y = GROUND;
    }
    if (t === 'pom') G.ellipse(x, y, 2.2, 2.2, 'fur', 'tail', 0);
  }
  function drawLegs(G, look, g, far) {
    var d = g.d;
    for (var i = 0; i < g.legs.length; i++) {
      var L = g.legs[i];
      if (!!L.far !== far) continue;
      var w = d.legW + (look.breed.fluff > 1 ? 1 : 0);
      if (L.arm) w = Math.max(2, d.legW - (d.stage === 2 ? 1 : 0));
      G.line(L.x0, L.y0, L.x1, L.y1, w, far ? 'fur' : 'fur', 'leg');
      // подушечки/лапка чуть шире
      if (!L.horiz && !L.arm) G.rect(Math.round(L.x1 - w / 2), Math.round(L.y1), w + 1, 1, 'fur', 'leg');
    }
  }
  function drawEars(G, look, g, layer) {
    var d = g.d;
    var h = g.head;
    var type = look.breed.ears;
    var es = d.ear;
    var down = g.pose.ears === 'down';
    var back = g.pose.ears === 'back';
    var crooked = look.features.indexOf('crooked_ear') !== -1;
    var inner = look.pal.inner;
    var topY = h.y - h.ry + 1;
    var tilt = back ? -2 : 0;
    var droop = down ? 2 : 0;
    function catEar(cx, size, isFront, bend) {
      var w = size + 1;
      var tipX = cx + tilt + (isFront ? 1 : -1) * (down ? 2 : 0);
      var tipY = topY - size + droop + (bend ? 2 : 0);
      G.tri(cx - w / 2 - 0.5, topY + 2, cx + w / 2 + 0.5, topY + 2, tipX, tipY, 'fur', 'ear');
      if (size >= 3 && !g.backView) G.tri(cx - w / 4, topY + 2, cx + w / 4 + 0.3, topY + 2, tipX, tipY + 2, inner, 'ear');
      if (type === 'cat_tufts' && size >= 4) G.set(tipX, tipY - 1, 'fur', 'ear');
    }
    if (layer === 'back') {
      // уши, которые рисуются ДО головы (частично ею перекрываются)
      if (type === 'floppy' || type === 'long_floppy' || type === 'poodle') {
        var len = type === 'long_floppy' ? es + 4 : type === 'poodle' ? es + 3 : es + 2;
        G.ellipse(h.x + h.rx * 0.55, h.y - h.ry * 0.2 + len * 0.3 + droop, 2.2, len / 2 + 0.5, 'fur', 'ear', 0.25);
      }
      return;
    }
    if (type === 'floppy' || type === 'long_floppy' || type === 'poodle') {
      if (layer !== 'over') return;
      var ln = type === 'long_floppy' ? es + 4 : type === 'poodle' ? es + 3 : es + 2;
      var ex = h.x - h.rx * 0.72 + (back ? -1 : 0);
      G.ellipse(ex, h.y - h.ry * 0.25 + ln * 0.35 + droop, type === 'poodle' ? 3 : 2.3, ln / 2 + 0.5, 'fur', 'flop', -0.2);
      if (g.backView) G.ellipse(h.x + h.rx * 0.72, h.y - h.ry * 0.25 + ln * 0.35, 2.3, ln / 2 + 0.5, 'fur', 'flop', 0.2);
      return;
    }
    if (layer === 'over') return;
    if (type === 'button' || type === 'fold') {
      var sz = type === 'fold' ? 2 : 2;
      G.tri(h.x - h.rx * 0.65, topY + 2, h.x - h.rx * 0.15, topY + 1, h.x - h.rx * 0.5, topY - sz + 1 + droop, 'fur', 'ear');
      G.tri(h.x + h.rx * 0.05, topY + 1, h.x + h.rx * 0.6, topY + 2, h.x + h.rx * 0.45, topY - sz + 1 + droop, 'fur', 'ear');
      return;
    }
    var size = es;
    if (type === 'cat_small') size = es - 1;
    if (type === 'cat_big' || type === 'big_pointy') size = es + 1;
    if (type === 'cat_huge') size = es + 2;
    if (type === 'pointy') size = es;
    if (g.backView) {
      catEar(h.x - h.rx * 0.5, size, false);
      catEar(h.x + h.rx * 0.5, size, true);
      return;
    }
    catEar(h.x - h.rx * 0.5, size, false, false);
    catEar(h.x + h.rx * 0.35, size, true, crooked);
  }
  function drawHead(G, look, g) {
    var h = g.head;
    G.ellipse(h.x, h.y, h.rx, h.ry, 'fur', g.backView ? 'back' : 'head');
    // щёчки у пушистых
    if (look.breed.fluff > 0 && !g.backView) {
      G.ellipse(h.x - h.rx + 1, h.y + h.ry * 0.35, 1.5, 1.5, 'fur', 'head');
      G.ellipse(h.x + h.rx - 1, h.y + h.ry * 0.4, 1.5, 1.5, 'fur', 'head');
    }
  }
  function drawMuzzle(G, look, g) {
    var d = g.d;
    if (!d.snout || g.backView) return null;
    var h = g.head;
    var len = d.snout;
    var mx = h.x + h.rx * 0.45 + len * 0.6;
    var my = h.y + h.ry * 0.38;
    G.ellipse(mx, my, 1.8 + len * 0.8, 2.2 + (len > 2 ? 0.3 : 0), 'fur', 'snout');
    return {
      x: mx + 1 + len * 0.6,
      y: my - 1
    };
  }
  function drawFace(G, look, g, muzzleTip) {
    if (g.backView) return null;
    var d = g.d;
    var h = g.head;
    var pose = g.pose;
    var pal = look.pal;
    var eyeY = Math.round(h.y - (d.snout ? 1 : 0));
    var gap = Math.round(h.rx * 0.95) + (d.stage === 0 ? 1 : 0);
    var e1 = Math.round(h.x - gap / 2 + h.rx * 0.18);
    var e2 = e1 + gap;
    var es = d.eye;
    var dark = INK;
    function eye(x, color) {
      var t = pose.eyes;
      if (t === 'closed') {
        G.set(x, eyeY + 1, dark);
        G.set(x + 1, eyeY + 1, dark);
        if (es > 2) G.set(x + 2, eyeY + 1, dark);
        return;
      }
      if (t === 'happy') {
        G.set(x, eyeY + 1, dark);
        G.set(x + 1, eyeY, dark);
        if (es > 2) G.set(x + 2, eyeY + 1, dark);else G.set(x + 2, eyeY + 1, dark);
        return;
      }
      if (t === 'dizzy') {
        G.set(x, eyeY - 1, dark);
        G.set(x + 2, eyeY - 1, dark);
        G.set(x + 1, eyeY, dark);
        G.set(x, eyeY + 1, dark);
        G.set(x + 2, eyeY + 1, dark);
        return;
      }
      if (t === 'heart') {
        var hc = '#ff4f86';
        G.set(x, eyeY - 1, hc);
        G.set(x + 2, eyeY - 1, hc);
        G.set(x, eyeY, hc);
        G.set(x + 1, eyeY, hc);
        G.set(x + 2, eyeY, hc);
        G.set(x + 1, eyeY + 1, hc);
        return;
      }
      var w = es === 3 || t === 'wide' ? 3 : 2;
      var hgt = es === 3 || t === 'wide' ? 3 : 3;
      var y0 = eyeY - 1;
      for (var yy = 0; yy < hgt; yy++) for (var xx = 0; xx < w; xx++) G.set(x + xx, y0 + yy, dark);
      // радужка снизу, блик сверху
      for (xx = 0; xx < w; xx++) G.set(x + xx, y0 + hgt - 1, color);
      if (w === 3) G.set(x + 1, y0 + 1, color === dark ? dark : shade(color, -0.35));
      G.set(x, y0, WHITE);
      if (w === 3 && t === 'wide') G.set(x + 2, y0 + 1, WHITE);
      if (t === 'angry') {
        G.set(x - 1, y0 - 2, dark);
        G.set(x, y0 - 2, dark);
        G.set(x + 1, y0 - 1, dark);
        G.clear(x + w - 1, y0);
        G.set(x + w - 1, y0, 'fur', 'head', 0, -0.4);
      }
      if (t === 'sad') {
        G.set(x + w - 1, y0 - 2, dark);
        G.set(x, y0 - 1, dark);
      }
    }
    eye(e1, pal.eyes[0]);
    eye(e2, pal.eyes[1]);

    // Нос и рот
    var nx, ny;
    if (muzzleTip) {
      nx = Math.round(muzzleTip.x);
      ny = Math.round(muzzleTip.y);
      G.set(nx, ny, pal.nose);
      G.set(nx - 1, ny, pal.nose);
      G.set(nx, ny + 1, shade(pal.nose, -0.2));
    } else {
      nx = Math.round((e1 + e2) / 2 + 1);
      ny = eyeY + 2;
      G.set(nx, ny, pal.nose);
      G.set(nx + 1, ny, pal.nose);
    }
    var my = ny + (muzzleTip ? 2 : 1);
    var mxx = muzzleTip ? nx - 2 : nx;
    if (pose.mouth === 'open') {
      G.set(mxx, my, '#7a2436');
      G.set(mxx + 1, my, '#7a2436');
      G.set(mxx, my + 1, '#ff7f9a');
      G.set(mxx + 1, my + 1, '#7a2436');
    } else if (pose.mouth === 'smile') {
      G.set(mxx - 1, my, dark);
      G.set(mxx, my + 1, dark);
      G.set(mxx + 1, my + 1, dark);
      G.set(mxx + 2, my, dark);
    } else if (!muzzleTip) {
      G.set(mxx - 1, my, shade(pal.base, -0.5));
      G.set(mxx + 2, my, shade(pal.base, -0.5));
    } else {
      G.set(mxx, my - 1, shade(pal.base, -0.45));
    }
    if (look.features.indexOf('tiny_fang') !== -1 && pose.mouth !== 'open') G.set(mxx + 1, my + 1, WHITE);
    if (look.species === 'dog' && pose.tongue) G.set(mxx, my + 2, '#ff7f9a');
    // Румянец
    if (pose.blush || look.features.indexOf('blush') !== -1) {
      var bc = '#ff8fa8';
      G.set(e1 - 1, eyeY + 2, bc);
      G.set(e2 + (es > 2 ? 3 : 2), eyeY + 2, bc);
    }
    if (look.features.indexOf('freckles') !== -1) {
      G.set(nx - 2, ny + 1, shade(pal.base, -0.35));
      G.set(nx + 3, ny + 1, shade(pal.base, -0.35));
    }
    if (pose.tear) G.set(e1, eyeY + 2, '#7fd3ff');
    // Усы у кошек
    if (look.species === 'cat' && !muzzleTip) {
      var wc = shade(pal.light, 0.2);
      var wx = Math.round(h.x + h.rx);
      G.set(wx, ny, wc);
      G.set(wx + 1, ny - 1, wc);
    }
    return {
      e1: e1,
      e2: e2,
      eyeY: eyeY,
      nose: [nx, ny],
      mouth: [mxx, my]
    };
  }

  // ---------- Сборка кадра ----------

  function drawFrame(look, stage, pose, opts) {
    var d = dims(look, stage);
    var G = new Grid(FW, FH);
    var g = layout(look, d, pose);
    g.kind = pose.kind;
    var anchors = makeAnchors(g);
    drawGearBack(G, look, anchors, pose);

    // Дальние лапы — отдельным проходом с затемнением
    var furBefore = G.tok.slice();
    drawLegs(G, look, g, true);
    var farMask = [];
    for (var i = 0; i < G.tok.length; i++) if (G.tok[i] && !furBefore[i]) farMask.push(i);
    if (g.pose.kind !== 'back') drawTail(G, look, g);
    drawEars(G, look, g, 'back');
    if (g.haunch) G.ellipse(g.haunch.x, g.haunch.y, g.haunch.r, g.haunch.r * 0.9, 'fur', 'haunch');
    G.ellipse(g.body.x, g.body.y, g.body.rx, g.body.ry, 'fur', 'body', g.body.a);
    if (look.breed.fluff > 1 && pose.kind !== 'sleep') G.ellipse(g.body.x + g.body.rx * 0.55, g.body.y + 1, 2.5, g.body.ry * 0.8, 'fur', 'body'); // пышная грудка
    drawLegs(G, look, g, false);
    if (g.pose.kind === 'back') drawTail(G, look, g);
    drawEars(G, look, g, 'front');
    drawHead(G, look, g);
    if (g.pose.kind === 'back') drawEars(G, look, g, 'front');
    drawEars(G, look, g, 'over');
    var tip = drawMuzzle(G, look, g);
    var face = drawFace(G, look, g, tip);
    if (face) {
      anchors.eyeL = [face.e1, face.eyeY];
      anchors.eyeR = [face.e2, face.eyeY];
      anchors.nose = face.nose;
    }
    drawGearFront(G, look, anchors, pose);

    // Окраска, объём, затемнение дальних лап, контур
    G.colorize(furColorFn(look, g));
    // светлые окрасы (белый, кремовый) получают более глубокие тени и контуры
    var bn = parseInt(String(look.pal.base || '#888888').slice(1), 16);
    var lum = ((bn >> 16) * 0.3 + (bn >> 8 & 255) * 0.59 + (bn & 255) * 0.11) / 255;
    var light = lum > 0.72 ? 1.7 : lum > 0.6 ? 1.3 : 1;
    G.shadeVolume(light);
    innerEdges(G, farMask, Math.min(light, 1.3));
    for (i = 0; i < farMask.length; i++) {
      var idx = farMask[i];
      if (G.tok[idx] === 'fur') G.col[idx] = shade(G.col[idx], light > 1 ? -0.2 : -0.28);
    }
    var fx = look.pal.fx;
    var oc = null;
    if (fx === 'neon') oc = look.pal.light;else if (fx === 'shadow') oc = '#ff4d6d';else if (fx === 'retro') oc = '#0f380f';else if (fx === 'ghost') oc = function oc(c) {
      return shade(c, -0.35);
    };
    G.outline(oc);
    if (fx === 'ghost') for (i = 0; i < G.alpha.length; i++) if (G.tok[i]) G.alpha[i] = 0.78 - Math.max(0, (Math.floor(i / G.w) - (FH - 8)) * 0.06);
    return {
      grid: G,
      anchors: anchors,
      geom: g
    };
  }

  // Порядок глубины частей: пиксель «задней» части рядом с «передней» затемняется —
  // так читаются лапы на фоне тела, голова на фоне туловища и т.п.
  var DEPTH = {
    tail: 1,
    haunch: 3,
    body: 4,
    leg: 5,
    ear: 5.5,
    head: 6,
    back: 6,
    flop: 6.5,
    snout: 7
  };
  function innerEdges(G, farMask, k) {
    k = k || 1;
    var w = G.w;
    var far = {};
    for (var i = 0; i < farMask.length; i++) far[farMask[i]] = 1;
    function depth(j) {
      if (G.tok[j] !== 'fur') return 0;
      return far[j] ? 2 : DEPTH[G.part[j]] || 0;
    }
    var dark = [];
    for (var y = 1; y < G.h - 1; y++) {
      for (var x = 1; x < w - 1; x++) {
        var k = y * w + x;
        var dk = depth(k);
        if (!dk) continue;
        if (depth(k - 1) > dk || depth(k + 1) > dk || depth(k - w) > dk) dark.push(k);
      }
    }
    for (i = 0; i < dark.length; i++) G.col[dark[i]] = shade(G.col[dark[i]], -0.22 * k);
  }

  // Передняя лапа, в которой «держит» предмет
  function handOf(g) {
    for (var i = 0; i < g.legs.length; i++) if (g.legs[i].arm && !g.legs[i].far) return [Math.round(g.legs[i].x1), Math.round(g.legs[i].y1)];
    if (g.pose.kind === 'sit' && g.legs.length) return [Math.round(g.legs[0].x1 + 1), Math.round(g.legs[0].y1 - (g.pose.paws ? 1 : 3))];
    if ((g.pose.kind === 'stand' || g.pose.kind === 'jump') && g.legs.length) return [Math.round(g.legs[0].x1 + 1), Math.round(Math.min(g.legs[0].y1, g.body.y + g.body.ry))];
    return [Math.round(g.body.x + g.body.rx), Math.round(g.body.y)];
  }

  // Собственная анимация (для движений и взаимодействий): кадры — частичные позы
  function registerAnim(name, def) {
    ANIMS[name] = {
      fps: def.fps || 4,
      lazy: true,
      frames: def.frames.map(function (f) {
        return P$5(f);
      })
    };
  }
  function makeAnchors(g) {
    var h = g.head;
    return {
      kind: g.pose.kind,
      stage: g.d.stage,
      head: {
        x: h.x,
        y: h.y,
        rx: h.rx,
        ry: h.ry
      },
      headTop: [Math.round(h.x), Math.round(h.y - h.ry)],
      eyeL: [Math.round(h.x - h.rx * 0.3), Math.round(h.y)],
      eyeR: [Math.round(h.x + h.rx * 0.6), Math.round(h.y)],
      neck: [Math.round(h.x - h.rx * 0.2), Math.round(h.y + h.ry - 1)],
      body: g.body,
      back: [Math.round(g.body.x - g.body.rx * 0.2), Math.round(g.body.y - g.body.ry)],
      paw: g.legs.length ? [Math.round(g.legs[0].x1), Math.round(g.legs[0].y1)] : [Math.round(g.body.x + g.body.rx), Math.round(g.body.y)],
      hand: handOf(g),
      ground: GROUND,
      backView: !!g.backView,
      snout: g.d.snout
    };
  }

  // ---------- Спрайт-лист ----------
  // Рендерит все анимации питомца в один canvas с заданным целым масштабом.
  // Результат: { canvas, frames: {anim: [ {x, y, w, h} ]}, fw, fh, scale }

  function buildSheet(pet, stage, scale, only) {
    var look = lookOf(pet);
    var names = only;
    if (!names) {
      names = [];
      for (var k in ANIMS) if (!ANIMS[k].lazy) names.push(k);
    }
    var count = 0;
    for (var i = 0; i < names.length; i++) count += ANIMS[names[i]].frames.length;
    var cols = 8;
    var rows = Math.ceil(count / cols);
    var canvas = document.createElement('canvas');
    canvas.width = FW * scale * cols;
    canvas.height = FH * scale * rows;
    var ctx = canvas.getContext('2d');
    var tmp = document.createElement('canvas');
    tmp.width = FW;
    tmp.height = FH;
    var tctx = tmp.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    try {
      ctx.webkitImageSmoothingEnabled = false;
    } catch (e) {}
    var frames = {};
    var n = 0;
    var anchors = {};
    for (i = 0; i < names.length; i++) {
      var a = ANIMS[names[i]];
      frames[names[i]] = [];
      anchors[names[i]] = [];
      for (var f = 0; f < a.frames.length; f++) {
        var res = drawFrame(look, stage, a.frames[f]);
        tctx.clearRect(0, 0, FW, FH);
        tctx.putImageData(res.grid.toImageData(tctx), 0, 0);
        var cx = n % cols * FW * scale;
        var cy = Math.floor(n / cols) * FH * scale;
        ctx.drawImage(tmp, 0, 0, FW, FH, cx, cy, FW * scale, FH * scale);
        frames[names[i]].push({
          x: cx,
          y: cy,
          w: FW * scale,
          h: FH * scale
        });
        anchors[names[i]].push(res.anchors);
        n++;
      }
    }
    return {
      canvas: canvas,
      frames: frames,
      anchors: anchors,
      fw: FW * scale,
      fh: FH * scale,
      scale: scale
    };
  }

  // Один кадр в отдельный canvas (для меню, превью гардероба, коллекции)
  function renderPortrait(pet, stage, anim, frame, scale, overrideEquip) {
    var p = pet;
    if (overrideEquip) {
      p = {};
      for (var k in pet) p[k] = pet[k];
      p.equipped = overrideEquip;
    }
    var look = lookOf(p);
    var a = ANIMS[anim || 'sit'] || ANIMS.sit;
    var res = drawFrame(look, stage, a.frames[(0) % a.frames.length]);
    var c = document.createElement('canvas');
    c.width = FW * scale;
    c.height = FH * scale;
    var tmp = document.createElement('canvas');
    tmp.width = FW;
    tmp.height = FH;
    var tctx = tmp.getContext('2d');
    tctx.putImageData(res.grid.toImageData(tctx), 0, 0);
    var ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    try {
      ctx.webkitImageSmoothingEnabled = false;
    } catch (e) {}
    ctx.drawImage(tmp, 0, 0, FW, FH, 0, 0, FW * scale, FH * scale);
    return c;
  }

  // Поверхности интерфейса Lampa, с которыми взаимодействует питомец: постеры карточек,
  // кнопки полной карточки, заголовки. Только чтение геометрии (getBoundingClientRect) —
  // DOM Lampa не меняется (кроме кратких CSS-классов и следов когтей с pointer-events: none).
  // Скан выполняется лениво и не чаще раза в ~700 мс.

  var cache$1 = null;
  var cacheAt = 0;
  var TTL = 700;
  function vw$5() {
    return window.innerWidth || document.documentElement.clientWidth;
  }
  function vh$2() {
    return window.innerHeight || document.documentElement.clientHeight;
  }
  function viewport() {
    return {
      w: vw$5(),
      h: vh$2()
    };
  }
  function visible$1(r, minW, minH) {
    if (!r || r.width < (minW || 20) || r.height < (minH || 10)) return false;
    if (r.bottom < 4 || r.top > vh$2() - 20 || r.right < 10 || r.left > vw$5() - 10) return false;
    return true;
  }

  // Активный экран Lampa (чтобы не цеплять элементы скрытых activity)
  function activeRoot() {
    var a = document.querySelector('.activity--active');
    return a || document.body;
  }
  function hiddenByAncestor(el) {
    // Карточки в неактивных activity скрыты родителем — offsetParent === null
    return !el.offsetParent && el.style.position !== 'fixed';
  }
  function scan$1(force) {
    var t = new Date().getTime();
    if (!force && cache$1 && t - cacheAt < TTL) return cache$1;
    var root = activeRoot();
    var res = {
      cards: [],
      buttons: [],
      titles: [],
      icons: [],
      at: t
    };
    var i, el, r;
    var cards = root.querySelectorAll('.card');
    var max = Math.min(cards.length, 80);
    for (i = 0; i < max; i++) {
      el = cards[i];
      var view = el.querySelector('.card__view') || el;
      if (hiddenByAncestor(view)) continue;
      r = view.getBoundingClientRect();
      if (!visible$1(r, 60, 60)) continue;
      if (r.top < 60) continue; // не залезаем под шапку
      res.cards.push({
        el: el,
        view: view,
        rect: r,
        focus: el.classList.contains('focus'),
        title: el.querySelector('.card__title')
      });
    }
    // Полная карточка: постер и кнопки
    var poster = root.querySelector('.full-start-new__poster, .full-start__poster');
    if (poster && !hiddenByAncestor(poster)) {
      r = poster.getBoundingClientRect();
      if (visible$1(r, 60, 60) && r.top >= 60) res.cards.push({
        el: poster,
        view: poster,
        rect: r,
        focus: false,
        title: root.querySelector('.full-start-new__title, .full-start__title'),
        poster: true
      });
    }
    var btns = root.querySelectorAll('.full-start__button.selector, .items-line__more.selector, .simple-button.selector, .tag-count.selector, .button.selector');
    for (i = 0; i < btns.length && i < 24; i++) {
      el = btns[i];
      if (el.classList.contains('hide') || hiddenByAncestor(el)) continue;
      r = el.getBoundingClientRect();
      if (visible$1(r, 30, 20) && r.top > 70) res.buttons.push({
        el: el,
        rect: r,
        focus: el.classList.contains('focus')
      });
    }
    var titles = root.querySelectorAll('.full-start-new__title, .full-start__title, .items-line__title');
    for (i = 0; i < titles.length; i++) {
      r = titles[i].getBoundingClientRect();
      if (visible$1(r, 40, 16) && r.top > 50 && !hiddenByAncestor(titles[i])) res.titles.push({
        el: titles[i],
        rect: r
      });
    }
    // Иконки шапки (поиск, уведомления, настройки, профиль, иконка плагина и т. д.)
    var icons = document.querySelectorAll('.head .head__action.selector, .head .head__menu-icon, .head .head__backward');
    for (i = 0; i < icons.length; i++) {
      el = icons[i];
      if (el.classList.contains('hide')) continue;
      r = el.getBoundingClientRect();
      if (r.width >= 10 && r.height >= 10 && r.top < 80 && r.left < vw$5() - 10) res.icons.push({
        el: el,
        rect: r,
        own: el.classList.contains('lpet-head-icon')
      });
    }
    cache$1 = res;
    cacheAt = t;
    return res;
  }
  function invalidate() {
    cache$1 = null;
  }

  // Актуальный прямоугольник элемента (для «якоря» — питомец сидит на элементе и двигается вместе с ним)
  function rectOf(el) {
    if (!el || !el.getBoundingClientRect || !document.body.contains(el)) return null;
    if (hiddenByAncestor(el)) return null;
    var r = el.getBoundingClientRect();
    if (!visible$1(r, 10, 8)) return null;
    return r;
  }
  function floorY() {
    return vh$2() - Math.max(6, Math.round(vh$2() * 0.012));
  }

  // Фокусированный элемент Lampa (класс .focus ставит контроллер навигации)
  function focused$1() {
    var root = activeRoot();
    var el = root.querySelector('.selector.focus') || document.querySelector('.selector.focus');
    if (!el) return null;
    var r = el.getBoundingClientRect();
    if (!visible$1(r, 10, 10)) return null;
    return {
      el: el,
      rect: r
    };
  }

  // Пиксельные иконки: эффекты (сердечки, Zzz, ноты...), игрушки, угощения, находки, капсула.
  // Рисуются из строк в canvas и кешируются как dataURL (используются и в мире, и в меню).

  var P$4 = {
    k: '#1d1a26',
    w: '#ffffff',
    r: '#ff4f6d',
    R: '#ff9fb2',
    p: '#ff6fae',
    y: '#ffd23d',
    Y: '#fff1a6',
    o: '#ff8c1a',
    b: '#4f9bff',
    B: '#a8d3ff',
    g: '#4caf50',
    G: '#9be37a',
    s: '#9aa3b5',
    S: '#d5dbe6',
    n: '#9a5d2e',
    N: '#c98a52',
    c: '#3bd5ff',
    v: '#9b6bff',
    V: '#c9b0ff',
    l: '#f4e9d8',
    d: '#6b3d1c',
    m: '#7a2436',
    e: '#e8e2f5',
    t: '#2f2b3a'
  };
  var ICONS = {
    heart: ['.rr.rr.', 'rRrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'],
    note: ['...kk', '..kkk', '..k..', '..k..', 'kkk..', 'kkk..'],
    zzz: ['bbbb', '..b.', '.b..', 'bbbb'],
    star: ['...y...', '...y...', '.yyYyy.', '..yyy..', '.yy.yy.', 'y.....y'],
    sparkle: ['..w..', '..w..', 'wwYww', '..w..', '..w..'],
    sweat: ['.b.', 'bBb', 'bbb', '.b.'],
    tear: ['.c', 'cc', 'cc'],
    exclaim: ['rr', 'rr', 'rr', 'rr', '..', 'rr'],
    question: ['.yyy.', 'y...y', '...y.', '..y..', '.....', '..y..'],
    anger: ['r.r', '.r.', 'r.r'],
    scratch: ['w......', '.w...w.', '..w...w', 'w..w...', '.w..w..', '..w..w.', '...w..w', '....w..'],
    flash: ['..y..', '.yYy.', 'yYwYy', '.yYy.', '..y..'],
    pellet: ['oo', 'oo'],
    beam: ['gggggggg', 'GGGGGGGG'],
    portal: ['..vvvv..', '.vVVVVv.', 'vV....Vv', 'vV....Vv', 'vV....Vv', 'vV....Vv', '.vVVVVv.', '..vvvv..'],
    flame: ['.o.', 'oyo', 'oYo', '.y.'],
    cloud: ['..ss..', '.sSSs.', 'sSSSSs', '.b.b.b', 'b.b.b.'],
    bowl: ['.nNnNn.', 'sSsSsSs', 'ssssss', '.ssss.'],
    dust: ['.s.', 'sSs', '.s.'],
    // Игрушки
    toy_ball: ['.rrr.', 'rRrrr', 'rrrrr', 'rrrrr', '.rrr.'],
    toy_yarn: ['.ppp.', 'pRpRp', 'ppRpp', 'pRpRp', '.ppp.', '....p'],
    toy_bone: ['ll...ll', 'lllllll', 'll...ll'],
    toy_mouse: ['..s....', '.sss...', 'ssssssr', '.k.k...'],
    toy_frisbee: ['.bbbb.', 'bBBBBb', '.bbbb.'],
    toy_feather: ['....v', '...vV', '..vV.', '.vV..', 'n....'],
    toy_duck: ['.yy..', 'yykyo', '.yyy.', 'yyyyy', '.yyy.'],
    toy_laser: ['.r.', 'rRr', '.r.'],
    toy_robot: ['.k.k.', 'sssss', 'scsss', 'sssss', '.k.k.'],
    toy_golden_ball: ['.yyy.', 'yYyyy', 'yyYyy', 'yyyyy', '.yyy.'],
    // Угощения
    tr_kibble: ['.nN.', 'nNnN', '.nn.'],
    tr_fish: ['....b.', '.bbbbb', 'bkbBbb', '.bbbbb', '....b.'],
    tr_bone: ['ll...ll', 'lllllll', 'll...ll'],
    tr_milk: ['.ww.', '.bb.', 'wwww', 'wBww', 'wwww'],
    tr_cookie: ['.NNN.', 'NdNdN', 'NNNdN', 'NdNNN', '.NNN.'],
    tr_sushi: ['.www.', 'wrrrw', 'wwwww', 'kkkkk'],
    tr_steak: ['.rrr.', 'rRrlr', 'rrrrr', '.rrr.'],
    tr_cake: ['..r..', '.ppp.', 'wwwww', 'ppppp', 'nnnnn'],
    tr_golden_fish: ['....y.', '.yyyyy', 'ykyYyy', '.yyyyy', '....y.'],
    house: ['...rr...', '..rRRr..', '.rRRRRr.', 'rRRRRRRr', '.llllll.', '.lbblnl.', '.lbblnl.', '.llllnl.'],
    // Находки
    trinket_sock: ['.ww', '.rr', '.ww', 'rrw', 'ww.'],
    trinket_leaf: ['..gG', '.gGg', 'gGg.', 'n...'],
    trinket_coin: ['.yy.', 'yYyy', 'yyYy', '.yy.'],
    trinket_button: ['.bbb.', 'bkbkb', 'bbbbb', 'bkbkb', '.bbb.'],
    trinket_popcorn: ['.YwY.', 'wYwYw', 'rwrwr', 'rwrwr', 'rwrwr'],
    trinket_remote: ['.kk.', 'krbk', 'kwwk', 'kwwk', 'kkkk'],
    trinket_ticket: ['yyyyyy', 'y.yy.y', 'yyyyyy'],
    trinket_star: ['..Y..', '.YYY.', 'YYYYY', '.Y.Y.'],
    capsule: ['.vvv.', 'vVwVv', 'vvvvv', 'eeeee', 'eweee', '.eee.'],
    gift: ['.r.r.', '..r..', 'pprpp', 'pprpp', 'pprpp'],
    paw: ['.k.k.', 'k...k', '.kkk.', 'kkkkk', '.kkk.'],
    trophy: ['y...y', 'yyyyy', '.yYy.', '..y..', '.yyy.'],
    lock: ['.sss.', 's...s', 'yyyyy', 'yykyy', 'yyyyy']
  };
  var cache = {};
  function iconCanvas(id, scale) {
    var rows = ICONS[id] || ICONS.star;
    var h = rows.length;
    var w = 0;
    for (var i = 0; i < h; i++) if (rows[i].length > w) w = rows[i].length;
    // +1 пиксель контура со всех сторон
    var W = w + 2;
    var H = h + 2;
    var c = document.createElement('canvas');
    c.width = W * scale;
    c.height = H * scale;
    var ctx = c.getContext('2d');
    var grid = [];
    for (var y = 0; y < H; y++) {
      grid.push([]);
      for (var x = 0; x < W; x++) {
        var ch = y > 0 && y <= h && x > 0 ? rows[y - 1].charAt(x - 1) : '';
        grid[y].push(ch && ch !== '.' && P$4[ch] ? P$4[ch] : null);
      }
    }
    // контур
    var outline = id === 'scratch' || id === 'beam' ? null : 'rgba(20,16,30,0.85)';
    for (y = 0; y < H; y++) {
      for (x = 0; x < W; x++) {
        var col = grid[y][x];
        if (!col && outline) {
          var near = x > 0 && grid[y][x - 1] || x < W - 1 && grid[y][x + 1] || y > 0 && grid[y - 1][x] || y < H - 1 && grid[y + 1][x];
          if (near) {
            ctx.fillStyle = outline;
            ctx.fillRect(x * scale, y * scale, scale, scale);
          }
          continue;
        }
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return c;
  }
  function iconURL(id, scale) {
    var key = id + '@' + scale;
    if (cache[key]) return cache[key];
    try {
      cache[key] = iconCanvas(id, scale).toDataURL();
    } catch (e) {
      cache[key] = '';
    }
    return cache[key];
  }
  function iconSize(id) {
    var rows = ICONS[id] || ICONS.star;
    var w = 0;
    for (var i = 0; i < rows.length; i++) if (rows[i].length > w) w = rows[i].length;
    return [w + 2, rows.length + 2];
  }
  function iconHTML(id, scale, cls) {
    var s = iconSize(id);
    return '<img class="' + (cls || 'lpet-icon') + '" src="' + iconURL(id, scale) + '" width="' + s[0] * scale + '" height="' + s[1] * scale + '" alt="" />';
  }

  // Эффекты мира: частицы (сердечки, ноты, Zzz, звёзды, пот...), снаряды, порталы, следы когтей,
  // облачка-реплики. Движение — CSS-анимации (дёшево для ТВ), DOM-узлы удаляются по таймеру.

  var root$1 = null;
  var scale = 3;
  var live = 0;
  var MAX = 36;
  function init$2(container) {
    root$1 = container;
  }
  function setScale$1(s) {
    scale = s;
  }
  function node(id, x, y, cls, life, extra) {
    if (!root$1 || live >= MAX) return null;
    var sz = iconSize(id);
    var s = extra && extra.scale ? extra.scale : Math.max(2, scale - 1);
    var el = document.createElement('img');
    el.className = 'lpet-fx ' + (cls || '');
    el.src = iconURL(id, s);
    el.width = sz[0] * s;
    el.height = sz[1] * s;
    el.style.left = Math.round(x - sz[0] * s / 2) + 'px';
    el.style.top = Math.round(y - sz[1] * s / 2) + 'px';
    if (extra && extra.style) for (var k in extra.style) el.style[k] = extra.style[k];
    root$1.appendChild(el);
    live++;
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      live--;
    }, life || 1600);
    return el;
  }

  // Всплывающая частица (heart, note, zzz, star, sparkle, sweat, exclaim, question, anger...)
  function pop(id, x, y, opts) {
    opts = opts || {};
    var el = node(id, x + (opts.spread ? rand(-opts.spread, opts.spread) : 0), y, 'lpet-fx--' + (opts.motion || 'float'), opts.life || 1600, opts);
    if (el && opts.delay) el.style.animationDelay = opts.delay + 'ms';
    return el;
  }
  function burst(id, x, y, n, opts) {
    for (var i = 0; i < n; i++) pop(id, x, y, {
      spread: opts && opts.spread || 24,
      motion: opts && opts.motion || 'float',
      delay: i * 120,
      life: (opts && opts.life || 1600) + i * 120
    });
  }

  // Объект, летящий из точки A в точку B (пули, лазер, мяч)
  function projectile(id, x0, y0, x1, y1, ms, opts) {
    var el = node(id, x0, y0, 'lpet-fx--fly', ms + 50, opts);
    if (!el) return null;
    el.style.transition = 'transform ' + ms + 'ms ' + ('linear');
    var dx = Math.round(x1 - x0);
    var dy = Math.round(y1 - y0);
    // запуск перехода в следующем кадре
    setTimeout(function () {
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }, 20);
    return el;
  }

  // Статичный предмет на время (миска, игрушка, портал)
  function prop(id, x, y, ms, cls, opts) {
    return node(id, x, y, 'lpet-fx--prop ' + (cls || ''), ms, opts);
  }
  function moveProp(el, x, y, ms) {
    if (!el) return;
    el.style.transition = 'left ' + ms + 'ms ease-out, top ' + ms + 'ms ease-out';
    el.style.left = Math.round(x - el.width / 2) + 'px';
    el.style.top = Math.round(y - el.height / 2) + 'px';
  }
  function removeEl(el) {
    // счётчик live уменьшит таймер, созданный в node()
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  // Следы когтей прямо на постере: добавляются внутрь карточки, поэтому скроллятся вместе с ней.
  // pointer-events: none — на навигацию не влияют. Исчезают через ~25 секунд.
  function scratchMarks(cardView) {
    if (!cardView || !cardView.appendChild) return;
    var old = cardView.querySelector ? cardView.querySelector('.lpet-scratch') : null;
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var el = document.createElement('img');
    var s = Math.max(2, scale);
    el.className = 'lpet-scratch';
    el.src = iconURL('scratch', s);
    el.style.left = Math.round(rand(10, 55)) + '%';
    el.style.top = Math.round(rand(15, 55)) + '%';
    cardView.appendChild(el);
    setTimeout(function () {
      el.className += ' lpet-scratch--fade';
    }, 22000);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 25000);
  }

  // Реплика-облачко над питомцем (иконка внутри)
  function bubble(id, x, y, ms) {
    if (!root$1) return null;
    var b = document.createElement('div');
    b.className = 'lpet-bubble';
    var s = Math.max(2, scale - 1);
    var sz = iconSize(id);
    b.innerHTML = '<img src="' + iconURL(id, s) + '" width="' + sz[0] * s + '" height="' + sz[1] * s + '" />';
    b.style.left = Math.round(x) + 'px';
    b.style.top = Math.round(y) + 'px';
    root$1.appendChild(b);
    setTimeout(function () {
      if (b.parentNode) b.parentNode.removeChild(b);
    }, ms || 2200);
    return b;
  }

  // Короткая подпись над питомцем (имя предмета, «+45 🍖» и т.п.)
  function label(text, x, y, ms, cls) {
    if (!root$1) return null;
    var b = document.createElement('div');
    b.className = 'lpet-label ' + (cls || '');
    b.textContent = text;
    b.style.left = Math.round(x) + 'px';
    b.style.top = Math.round(y) + 'px';
    root$1.appendChild(b);
    setTimeout(function () {
      if (b.parentNode) b.parentNode.removeChild(b);
    }, ms || 2600);
    return b;
  }

  // Кратковременный CSS-класс на элементе интерфейса (дрожание названия, «толчок» карточки, вспышка попадания)
  function poke(el, cls, ms) {
    if (!el || !el.classList) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () {
      el.classList.remove(cls);
    }, ms || 900);
  }

  // Линия между двумя точками (паутина, трос) — div, повёрнутый вокруг начала
  function line$1(x0, y0, x1, y1, cls) {
    if (!root$1) return null;
    var el = document.createElement('div');
    el.className = 'lpet-line ' + (cls || '');
    root$1.appendChild(el);
    setLine(el, x0, y0, x1, y1);
    return el;
  }
  function setLine(el, x0, y0, x1, y1) {
    if (!el) return;
    var dx = x1 - x0;
    var dy = y1 - y0;
    el.style.left = Math.round(x0) + 'px';
    el.style.top = Math.round(y0) + 'px';
    el.style.width = Math.round(Math.sqrt(dx * dx + dy * dy)) + 'px';
    el.style.transform = 'rotate(' + Math.atan2(dy, dx).toFixed(3) + 'rad)';
  }
  function removeLine(el) {
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }
  function clearAll() {
    releaseAll();
    if (!root$1) return;
    var list = root$1.querySelectorAll('.lpet-fx, .lpet-bubble, .lpet-label, .lpet-line');
    for (var i = 0; i < list.length; i++) if (list[i].parentNode) list[i].parentNode.removeChild(list[i]);
    live = 0;
  }

  // ---------- «В зубах» ----------
  // Питомец «уносит» иконку/название: в слое мира создаётся визуальная копия элемента, а сам
  // элемент Lampa лишь становится полупрозрачным (класс lpet-ghost) — он остаётся на месте,
  // доступен для навигации и нажатия. Через maxMs (или при прерывании сценария) всё возвращается.
  var carried = [];
  function stripCopy(el) {
    if (el.removeAttribute) {
      el.removeAttribute('id');
      if (el.classList) {
        el.classList.remove('selector');
        el.classList.remove('focus');
        el.classList.remove('lpet-ghost');
      }
    }
    var ch = el.children || [];
    for (var i = 0; i < ch.length; i++) stripCopy(ch[i]);
  }
  function grab(src, opts) {
    opts = opts || {};
    if (!root$1 || !src || !src.getBoundingClientRect) return null;
    var r = src.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return null;
    var cs = window.getComputedStyle ? window.getComputedStyle(src) : {};
    var copy = src.cloneNode(true);
    stripCopy(copy);
    copy.style.margin = '0';
    copy.style.position = 'static';
    copy.style.transform = 'none';
    var wrap = document.createElement('div');
    wrap.className = 'lpet-carry';
    wrap.style.width = Math.ceil(r.width) + 'px';
    wrap.style.height = Math.ceil(r.height) + 'px';
    wrap.style.color = cs.color || '#fff';
    wrap.style.font = cs.font || '';
    wrap.style.fontSize = cs.fontSize || '';
    wrap.style.fontWeight = cs.fontWeight || '';
    wrap.style.lineHeight = cs.lineHeight || '';
    wrap.style.whiteSpace = 'nowrap';
    wrap.appendChild(copy);
    root$1.appendChild(wrap);
    // в зубах большой заголовок уменьшается
    var maxW = opts.maxW || 60 * scale;
    var k = Math.min(1, maxW / r.width);
    var rec = {
      orig: src,
      wrap: wrap,
      w: r.width,
      h: r.height,
      k: k,
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      done: false
    };
    if (src.classList) src.classList.add('lpet-ghost');
    rec.timer = setTimeout(function () {
      release(rec);
    }, opts.maxMs || 25000);
    carried.push(rec);
    carryTo(rec, rec.x, rec.y, 0, 1);
    return rec;
  }

  // Копия готового узла (кнопка с другого экрана): оригинал не трогаем
  function grabNode(node, w, h, style, opts) {
    opts = opts || {};
    if (!root$1 || !node) return null;
    stripCopy(node);
    node.style.margin = '0';
    node.style.position = 'static';
    node.style.transform = 'none';
    node.style.opacity = '1';
    node.style.visibility = 'visible';
    var wrap = document.createElement('div');
    wrap.className = 'lpet-carry lpet-carry--fetched';
    wrap.style.width = Math.ceil(w) + 'px';
    wrap.style.height = Math.ceil(h) + 'px';
    style = style || {};
    wrap.style.color = style.color || '#fff';
    if (style.font) wrap.style.font = style.font;
    if (style.fontSize) wrap.style.fontSize = style.fontSize;
    if (style.fontWeight) wrap.style.fontWeight = style.fontWeight;
    if (style.lineHeight) wrap.style.lineHeight = style.lineHeight;
    if (style.background && style.background !== 'rgba(0, 0, 0, 0)') wrap.style.background = style.background;
    wrap.style.whiteSpace = 'nowrap';
    wrap.appendChild(node);
    root$1.appendChild(wrap);
    var maxW = opts.maxW || 60 * scale;
    var rec = {
      orig: null,
      wrap: wrap,
      w: w,
      h: h,
      k: Math.min(1, maxW / w),
      x: -500,
      y: -500,
      done: false
    };
    rec.timer = setTimeout(function () {
      release(rec);
    }, opts.maxMs || 30000);
    carried.push(rec);
    carryTo(rec, rec.x, rec.y, 0);
    return rec;
  }

  // Положить принесённое «подарком»: лежит, покачивается, нажатие пальцем/мышью — o.onTap()
  function gift(rec, x, y, k, o) {
    if (!rec || rec.done) return null;
    o = o || {};
    rec.done = true;
    clearTimeout(rec.timer);
    var i = carried.indexOf(rec);
    if (i !== -1) carried.splice(i, 1);
    var w = rec.wrap;
    w.className += ' lpet-gift';
    var tr = 'translate(' + Math.round(x - rec.w / 2) + 'px,' + Math.round(y - rec.h / 2) + 'px) scale(' + k + ')';
    w.style.transform = tr;
    w.style.webkitTransform = tr;
    var hint = null;
    if (o.hint) {
      hint = document.createElement('div');
      hint.className = 'lpet-gift__hint';
      hint.textContent = o.hint;
      w.appendChild(hint);
    }
    var gone = false;
    function _remove(cls) {
      if (gone) return;
      gone = true;
      clearTimeout(timer);
      w.className += ' ' + cls;
      setTimeout(function () {
        if (w.parentNode) w.parentNode.removeChild(w);
      }, 450);
    }
    function tap(e) {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
      if (gone) return;
      if (o.onTap) o.onTap();
      _remove('lpet-gift--used');
    }
    function stopOnly(e) {
      e.stopPropagation();
    }
    w.addEventListener('click', tap, false);
    w.addEventListener('touchend', tap, false);
    w.addEventListener('touchstart', stopOnly, {
      passive: true
    });
    w.addEventListener('mousedown', stopOnly, false);
    var timer = setTimeout(function () {
      if (o.onTimeout) o.onTimeout();
      _remove('lpet-gift--fade');
    }, o.ms || 30000);
    return {
      remove: function remove() {
        _remove('lpet-gift--fade');
      }
    };
  }
  function carryTo(rec, x, y, rot, k) {
    if (!rec || rec.done) return;
    rec.x = x;
    rec.y = y;
    var kk = k != null ? k : rec.k;
    var tr = 'translate(' + Math.round(x - rec.w / 2) + 'px,' + Math.round(y - rec.h / 2) + 'px) scale(' + kk + ') rotate(' + (rot || 0) + 'deg)';
    rec.wrap.style.transform = tr;
    rec.wrap.style.webkitTransform = tr;
  }

  // Вернуть элемент на место (копия «прилетает» обратно и исчезает)
  function release(rec, animate) {
    if (!rec || rec.done) return;
    rec.done = true;
    clearTimeout(rec.timer);
    var fin = function fin() {
      if (rec.wrap.parentNode) rec.wrap.parentNode.removeChild(rec.wrap);
      if (rec.orig && rec.orig.classList) rec.orig.classList.remove('lpet-ghost');
    };
    var i = carried.indexOf(rec);
    if (i !== -1) carried.splice(i, 1);
    if (animate && rec.orig && rec.orig.getBoundingClientRect) {
      var r = rec.orig.getBoundingClientRect();
      rec.wrap.className += ' lpet-carry--return';
      var tr = 'translate(' + Math.round(r.left) + 'px,' + Math.round(r.top) + 'px) scale(1) rotate(0deg)';
      rec.wrap.style.transform = tr;
      rec.wrap.style.webkitTransform = tr;
      setTimeout(fin, 450);
    } else fin();
  }

  // Уронить (копия падает и тает, оригинал проявляется на месте)
  function drop(rec) {
    if (!rec || rec.done) return;
    rec.done = true;
    clearTimeout(rec.timer);
    var i = carried.indexOf(rec);
    if (i !== -1) carried.splice(i, 1);
    rec.wrap.className += ' lpet-carry--drop';
    var tr = 'translate(' + Math.round(rec.x - rec.w / 2) + 'px,' + Math.round(rec.y - rec.h / 2 + 60) + 'px) scale(' + rec.k + ') rotate(40deg)';
    rec.wrap.style.transform = tr;
    rec.wrap.style.webkitTransform = tr;
    setTimeout(function () {
      if (rec.wrap.parentNode) rec.wrap.parentNode.removeChild(rec.wrap);
      if (rec.orig && rec.orig.classList) rec.orig.classList.remove('lpet-ghost');
    }, 700);
  }
  function releaseAll() {
    var list = carried.slice();
    for (var i = 0; i < list.length; i++) release(list[i]);
  }

  // Унести вещь в домик: копия «заезжает» в домик и пропадает, оригинал остаётся скрытым (stash)
  function stow(rec, x, y, onDone) {
    if (!rec || rec.done) return;
    rec.done = true;
    clearTimeout(rec.timer);
    var i = carried.indexOf(rec);
    if (i !== -1) carried.splice(i, 1);
    rec.wrap.className += ' lpet-carry--return';
    var tr = 'translate(' + Math.round(x - rec.w / 2) + 'px,' + Math.round(y - rec.h / 2) + 'px) scale(0.12) rotate(20deg)';
    rec.wrap.style.transform = tr;
    rec.wrap.style.webkitTransform = tr;
    setTimeout(function () {
      if (rec.wrap.parentNode) rec.wrap.parentNode.removeChild(rec.wrap);
      var ok = onDone ? onDone(rec.orig) : false;
      if (rec.orig && rec.orig.classList) rec.orig.classList.remove('lpet-ghost');
      if (!ok && rec.orig && rec.orig.classList) rec.orig.classList.remove('lpet-stolen');
    }, 450);
  }

  // Буква «летит» из лап питомца в строку поиска (или обратно — когда стирают)
  function flyText(text, x0, y0, x1, y1, ms, cls) {
    if (!root$1) return null;
    var el = document.createElement('div');
    el.className = 'lpet-letter ' + (cls || '');
    el.textContent = text;
    el.style.left = Math.round(x0) + 'px';
    el.style.top = Math.round(y0) + 'px';
    el.style.transition = 'transform ' + ms + 'ms ease-out, opacity ' + ms + 'ms ease-in';
    root$1.appendChild(el);
    setTimeout(function () {
      var tr = 'translate(' + Math.round(x1 - x0) + 'px,' + Math.round(y1 - y0) + 'px) scale(0.8)';
      el.style.transform = tr;
      el.style.webkitTransform = tr;
      el.style.opacity = '0.2';
    }, 20);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, ms + 60);
    return el;
  }

  // Точка «лазера» (перемотка в плеере)
  var laserEl = null;
  function laser(x, y) {
    if (!root$1) return;
    if (!laserEl) {
      laserEl = document.createElement('div');
      laserEl.className = 'lpet-laser';
      root$1.appendChild(laserEl);
    }
    laserEl.style.display = '';
    clearTimeout(laserEl._off);
    laserEl._off = setTimeout(laserOff, 1500);
    var tr = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    laserEl.style.transform = tr;
    laserEl.style.webkitTransform = tr;
  }
  function laserOff() {
    if (laserEl) laserEl.style.display = 'none';
  }

  // Клочки бумаги (питомец рвёт постер)
  function shreds(x, y, n) {
    for (var i = 0; i < (n); i++) {
      if (!root$1) return;
      var el = document.createElement('div');
      el.className = 'lpet-shred';
      el.style.left = Math.round(x + rand(-30, 30)) + 'px';
      el.style.top = Math.round(y + rand(-20, 10)) + 'px';
      el.style.animationDelay = Math.round(i * 90) + 'ms';
      el.style.background = ['#f2efe6', '#d9d2c3', '#bfb6a5'][i % 3];
      root$1.appendChild(el);
      (function (e) {
        setTimeout(function () {
          if (e.parentNode) e.parentNode.removeChild(e);
        }, 1600 + i * 90);
      })(el);
    }
  }

  // Актор — питомец на экране: спрайт-лист, позиция, прыжки по дуге, «якорь» на элементе
  // интерфейса (сидит на постере и едет вместе с прокруткой), обрезка «за постером»,
  // и исполнитель сценариев поведения (последовательность шагов).

  var GROUND_ROW = FH - 2;
  function equipKey(p) {
    var e = p.equipped || {};
    return [e.skin, e.hat, e.glasses, e.clothes, e.accessory].join(',');
  }
  function Actor(world, pet) {
    this.world = world;
    this.pet = pet;
    this.ps = world.ps;
    this.x = 0;
    this.y = 0;
    this.facing = 1;
    this.anim = 'idle';
    this.frame = 0;
    this.frameT = 0;
    this.surface = 'floor';
    this.anchor = null; // { el, dx, dy, kind }
    this.jumpState = null;
    this.script = null;
    this.step = 0;
    this.stepT = 0;
    this.stepData = null;
    this.clip = null;
    this.rot = 0;
    this.alpha = 1;
    this.squash = 1;
    // визуальные оси движения (не меняют положение на поверхности): смещение и растяжение
    this.ox = 0;
    this.oy = 0;
    this.sx = 1;
    this.sy = 1;
    this.landT = 0;
    this.hidden = false;
    this.busy = false;
    this.priority = 0;
    this.dirty = true;
    this.lastDraw = '';
    this.lastStyle = '';
    this.speed = 1;
    var el = document.createElement('div');
    el.className = 'lpet-actor';
    var inner = document.createElement('div');
    inner.className = 'lpet-actor__inner';
    var canvas = document.createElement('canvas');
    canvas.className = 'lpet-actor__canvas';
    inner.appendChild(canvas);
    el.appendChild(inner);
    this.el = el;
    this.inner = inner;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.rebuild();
  }
  Actor.prototype.rebuild = function () {
    var p = this.pet;
    var key = p.stage + '|' + equipKey(p) + '|' + this.ps + '|' + p.coat + p.breed;
    if (this.sheetKey === key) return;
    this.sheetKey = key;
    this.sheet = buildSheet(p, p.stage, this.ps);
    this.xs = {};
    this.canvas.width = this.sheet.fw;
    this.canvas.height = this.sheet.fh;
    this.canvas.style.width = this.sheet.fw + 'px';
    this.canvas.style.height = this.sheet.fh + 'px';
    this.inner.style.width = this.sheet.fw + 'px';
    this.inner.style.height = this.sheet.fh + 'px';
    this.lastDraw = '';
    this.dirty = true;
  };
  Actor.prototype.setScale = function (ps) {
    if (ps === this.ps) return;
    this.ps = ps;
    this.rebuild();
  };

  // Лист кадров для анимации: общий или отдельный (собственные анимации движений строятся при первом показе)
  Actor.prototype.src = function (name) {
    name = name || this.anim;
    if (this.sheet.frames[name]) return this.sheet;
    var a = ANIMS[name];
    if (!a || !a.lazy) return this.sheet;
    if (!this.xs) this.xs = {};
    if (!this.xs[name]) this.xs[name] = buildSheet(this.pet, this.pet.stage, this.ps, [name]);
    return this.xs[name];
  };
  Actor.prototype.setAnim = function (name, keepFrame) {
    if (!ANIMS[name]) name = 'idle';
    // пока лента тащит питомца, он вцепился в баннер (поза crouch), сценарий не перебивает её
    if (this.holdT > 0 && name !== 'crouch' && name !== 'jump' && name !== 'land') name = 'crouch';
    if (this.anim === name) return;
    this.anim = name;
    if (!keepFrame) {
      this.frame = 0;
      this.frameT = 0;
    }
    this.dirty = true;
  };

  // Высота питомца над «полом» кадра в экранных пикселях (для эффектов над головой)
  Actor.prototype.headY = function () {
    var a = this.src().anchors[this.anim];
    var an = a ? a[this.frame % a.length] : null;
    var hy = an ? an.headTop[1] : FH * 0.4;
    return this.y - (GROUND_ROW - hy + 2) * this.ps;
  };
  Actor.prototype.headX = function () {
    var a = this.src().anchors[this.anim];
    var an = a ? a[this.frame % a.length] : null;
    var hx = an ? an.headTop[0] : 30;
    return this.x + (hx - 23) * this.ps * this.facing;
  };

  // Пасть (куда «берутся» предметы)
  Actor.prototype.mouth = function () {
    var a = this.src().anchors[this.anim];
    var an = a ? a[this.frame % a.length] : null;
    var h = an ? an.head : {
      x: 30,
      y: 16,
      rx: 6,
      ry: 5
    };
    return {
      x: this.x + (h.x + h.rx * 0.95 - 23) * this.ps * this.facing,
      y: this.y - (GROUND_ROW - (h.y + h.ry * 0.6)) * this.ps
    };
  };
  Actor.prototype.width = function () {
    return 22 * this.ps;
  };

  // ---------- Сценарии ----------

  Actor.prototype.run = function (steps, priority) {
    // новый сценарий — всё, что было в зубах, возвращается на место
    if (this.carry) {
      release(this.carry, true);
      this.carry = null;
    }
    this.script = steps || null;
    this.step = 0;
    this.stepT = 0;
    this.stepData = null;
    this.priority = priority || 0;
    this.busy = !!steps;
    this.clip = null;
    this.rot = 0;
    this.ox = 0;
    this.oy = 0;
    this.sx = 1;
    this.sy = 1;
    this.squash = 1;
    this.alpha = 1;
  };
  Actor.prototype.stop = function () {
    this.run(null, 0);
  };
  Actor.prototype.idle = function () {
    return !this.script;
  };
  Actor.prototype.nextStep = function () {
    this.step++;
    this.stepT = 0;
    this.stepData = null;
    if (!this.script || this.step >= this.script.length) {
      var done = this.script && this.script.onDone;
      this.script = null;
      this.busy = false;
      this.priority = 0;
      if (done) done();
    }
  };
  Actor.prototype.runStep = function (dt) {
    var s = this.script[this.step];
    if (!s) return this.nextStep();
    this.stepT += dt;
    if (s.call) {
      try {
        s.call(this);
      } catch (e) {}
      return this.nextStep();
    }
    if (s.face != null) {
      this.facing = s.face === 'center' ? this.x < viewport().w / 2 ? 1 : -1 : typeof s.face === 'function' ? s.face(this) : s.face;
      this.dirty = true;
      return this.nextStep();
    }
    if (s.wait != null) {
      if (s.anim) this.setAnim(s.anim);
      if (this.stepT >= s.wait) this.nextStep();
      return;
    }
    if (s.anim && s.dur != null) {
      this.setAnim(s.anim);
      if (s.tick) s.tick(this, this.stepT);
      if (this.stepT >= s.dur) this.nextStep();
      return;
    }
    if (s.until) {
      if (s.anim) this.setAnim(s.anim);
      if (s.until(this) || this.stepT > (s.max || 15000)) this.nextStep();
      return;
    }
    if (s.walk != null) {
      var tx = typeof s.walk === 'function' ? s.walk(this) : s.walk;
      if (tx == null) return this.nextStep();
      var range = this.surfaceRange();
      tx = clamp(tx, range[0], range[1]);
      var dir = tx > this.x ? 1 : -1;
      var v = (s.speed || (s.anim === 'run' ? 260 : 95)) * (this.ps / 4) * this.speed;
      this.facing = dir;
      this.setAnim(s.anim || 'walk', true);
      var nx = this.x + dir * v * (dt / 1000);
      if (dir > 0 && nx >= tx || dir < 0 && nx <= tx || this.stepT > 12000) {
        this.x = tx;
        this.syncAnchorOffset();
        return this.nextStep();
      }
      this.x = nx;
      this.syncAnchorOffset();
      this.dirty = true;
      return;
    }
    if (s.jump) {
      if (!this.stepData) {
        var target = typeof s.jump === 'function' ? s.jump(this) : s.jump;
        if (!target) return this.nextStep();
        this.anchor = null;
        var dx = target.x - this.x;
        var dist = Math.sqrt(dx * dx + (target.y - this.y) * (target.y - this.y));
        this.stepData = {
          x0: this.x,
          y0: this.y,
          tx: target.x,
          ty: target.y,
          dur: s.dur || clamp(320 + dist * 0.9, 380, 1100),
          h: s.h != null ? s.h : Math.max(30 * (this.ps / 4), Math.min(160, dist * 0.35)) + Math.max(0, this.y - target.y) * 0.25,
          target: target,
          flip: !!s.flip
        };
        if (Math.abs(dx) > 2) this.facing = dx > 0 ? 1 : -1;
        this.surface = 'air';
        this.world.sound('jump', this);
      }
      var d = this.stepData;
      var t = clamp(this.stepT / d.dur, 0, 1);
      // цель могла уехать (прокрутка) — пересчитываем по якорю цели
      if (d.target.el && !d.lost) {
        var r = rectOf(d.target.el);
        var vhh = viewport().h;
        // цель уехала (прокрутили ленту) — промахнулся, дальше по инерции
        if (!r || r.top < 20 || r.top > vhh - 10 || Math.abs(r.top + (d.target.dy || 0) - d.ty) > 120) {
          d.lost = true;
          r = null;
        }
        if (r) {
          d.tx = d.target.relX != null ? r.left + d.target.relX : clamp(d.target.x, r.left + 6, r.right - 6);
          d.ty = r.top + (d.target.dy || 0);
        }
      }
      this.x = lerp(d.x0, d.tx, t);
      this.y = lerp(d.y0, d.ty, t) - d.h * 4 * t * (1 - t);
      this.setAnim(t < 0.85 ? 'jump' : 'land', true);
      this.rot = d.flip ? t * 360 * this.facing : 0;
      // вытягивается в полёте
      this.sy = t < 0.5 ? 1 + 0.12 * Math.sin(t * Math.PI * 2) : 1;
      this.sx = 2 - this.sy;
      this.dirty = true;
      if (t >= 1) {
        this.rot = 0;
        this.sx = 1;
        this.sy = 1;
        this.landT = Date.now();
        this.x = d.tx;
        this.y = d.ty;
        var tg = d.target;
        if (d.lost) {
          // промахнулся мимо уехавшего баннера — падает и пытается уцепиться
          this.slip(0);
          return;
        }
        if (tg.el) {
          this.anchor = {
            el: tg.el,
            kind: tg.kind || 'card',
            dx: this.x - (rectOf(tg.el) || {
              left: this.x
            }).left,
            dy: tg.dy || 0
          };
          this.surface = tg.kind || 'card';
        } else {
          this.anchor = null;
          this.surface = 'floor';
        }
        this.world.sound('land', this);
        this.nextStep();
      }
      return;
    }
    if (s.scramble) {
      var sd = this.stepData;
      if (!sd) {
        sd = this.stepData = {
          v: s.v0 || 0,
          t: 0,
          vx: (Math.random() - 0.5) * 60
        };
        this.world.sound('yelp', this);
      }
      sd.t += dt;
      // медленное падение: «сопротивление» лап и попытки ухватиться
      sd.v = Math.min(sd.v + 900 * (dt / 1000) * (this.ps / 4), 420 * (this.ps / 4));
      var y0s = this.y;
      this.y += sd.v * (dt / 1000);
      this.x += sd.vx * (dt / 1000);
      this.setAnim(Math.floor(sd.t / 180) % 2 ? 'fall' : 'scared', true);
      this.sway = Math.sin(sd.t / 60) * 10;
      this.dirty = true;
      if (sd.t > 120) {
        var got = this.catchSomething(y0s, this.y);
        if (got) {
          this.y = got.top + got.dy;
          this.anchor = {
            el: got.el,
            kind: got.kind,
            dx: got.dx,
            dy: got.dy
          };
          this.surface = got.kind;
          this.sway = 0;
          this.world.sound('land', this);
          if (got.kind === 'cling') {
            // повис сбоку — подтягивается наверх
            this.facing = got.side === 'left' ? 1 : -1;
            this.script.splice(this.step + 1, 0, {
              anim: 'scratch',
              dur: 700
            }, {
              anim: 'crouch',
              dur: 160
            }, {
              jump: {
                x: this.x,
                y: got.top,
                el: got.el,
                relX: got.dx + (got.side === 'left' ? 10 : -10) * this.ps,
                dy: 0,
                kind: 'card'
              },
              h: 16
            });
          }
          return this.nextStep();
        }
      }
      var fys = floorY();
      if (this.y >= fys) {
        this.y = fys;
        this.sway = 0;
        this.surface = 'floor';
        this.world.sound('land', this);
        return this.nextStep();
      }
      return;
    }
    if (s.fall) {
      // падение на пол (якорь пропал)
      if (!this.stepData) this.stepData = {
        y0: this.y,
        v: 0
      };
      this.anchor = null;
      this.stepData.v += 2400 * (dt / 1000) * (this.ps / 4);
      this.y += this.stepData.v * (dt / 1000);
      this.setAnim('jump', true);
      var fy = floorY();
      if (this.y >= fy) {
        this.y = fy;
        this.surface = 'floor';
        this.nextStep();
      }
      this.dirty = true;
      return;
    }
    this.nextStep();
  };

  // Сорвался с баннера (прокрутка): падает медленно, размахивая лапами, и цепляется за всё по пути
  Actor.prototype.slip = function (vy) {
    this.anchor = null;
    this.holdT = 0;
    this.drag = 0;
    this.sway = 0;
    this.surface = 'air';
    if (this.world.onSlip) this.world.onSlip(this);
    this.run([{
      scramble: true,
      v0: Math.max(-200, Math.min(400, (vy || 0) * 10))
    }, {
      anim: 'scared',
      dur: 500
    }, {
      anim: 'happy',
      dur: 400
    }], 4);
  };

  // Ищет, за что уцепиться между прошлой и текущей высотой
  Actor.prototype.catchSomething = function (y0, y1) {
    var tn = new Date().getTime();
    var fresh = !this._catchScan || tn - this._catchScan > 200;
    if (fresh) this._catchScan = tn;
    var sc = scan$1(fresh);
    var list = sc.cards.map(function (c) {
      return {
        el: c.view,
        kind: 'card'
      };
    }).concat(sc.buttons.map(function (b) {
      return {
        el: b.el,
        kind: 'button'
      };
    }));
    var m = 4 * this.ps;
    for (var i = 0; i < list.length; i++) {
      var r = rectOf(list[i].el);
      if (!r || r.top < (window.innerHeight || 720) * 0.08 || r.top > (window.innerHeight || 720) * 0.82) continue;
      // верхняя кромка — встать на неё
      if (r.top >= Math.min(y0, y1 - 8 * this.ps) - 2 && r.top <= y1 + 2 && this.x >= r.left + m && this.x <= r.right - m) {
        return {
          el: list[i].el,
          kind: list[i].kind,
          dx: this.x - r.left,
          dy: 0,
          top: r.top
        };
      }
      // боковой край постера — вцепиться когтями
      if (list[i].kind === 'card' && y1 > r.top + 20 && y1 < r.bottom - 10 && (Math.abs(this.x - r.left) < 6 * this.ps || Math.abs(this.x - r.right) < 6 * this.ps)) {
        return {
          el: list[i].el,
          kind: 'cling',
          dx: this.x - r.left,
          dy: y1 - r.top,
          top: r.top,
          side: Math.abs(this.x - r.left) < Math.abs(this.x - r.right) ? 'left' : 'right'
        };
      }
    }
    return null;
  };

  // Допустимый диапазон X на текущей поверхности
  Actor.prototype.surfaceRange = function () {
    var vw = viewport().w;
    var m = 12 * this.ps;
    if (this.anchor) {
      var r = rectOf(this.anchor.el);
      if (r) return [r.left + 4 * this.ps, r.right - 4 * this.ps];
    }
    return [m, vw - m];
  };
  Actor.prototype.syncAnchorOffset = function () {
    if (!this.anchor) return;
    var r = rectOf(this.anchor.el);
    if (r) this.anchor.dx = this.x - r.left;
  };

  // ---------- Кадр ----------

  Actor.prototype.update = function (dt) {
    // Якорь: питомец едет вместе с элементом
    var sway = 0;
    if (this.anchor && !(this.script && this.script[this.step] && (this.script[this.step].jump || this.script[this.step].scramble))) {
      var r = rectOf(this.anchor.el);
      if (!r) {
        // элемент уехал за экран/исчез — питомец срывается и пытается за что-нибудь уцепиться
        this.slip(0);
      } else {
        var nx = r.left + this.anchor.dx;
        var ny = r.top + this.anchor.dy;
        // Скорость, с которой лента тащит питомца (прокрутка пультом)
        var mv = Math.sqrt((nx - this.x) * (nx - this.x) + (ny - this.y) * (ny - this.y)) / Math.max(dt, 8) * 1000;
        this.drag = (this.drag || 0) * 0.7 + mv * 0.3;
        this.x = nx;
        this.y = ny;
        this.dirty = true;
        if (this.drag > 160 && this.priority < 5) {
          // держится изо всех сил: раскачивается, иногда срывается
          this.holdT = (this.holdT || 0) + dt;
          sway = Math.sin(this.holdT / 70) * Math.min(14, this.drag / 90);
          if (this.drag > 900 && (this.holdT > 350 || this.drag > 2200)) this.slip(ny - (this.lastNy == null ? ny : this.lastNy));
        } else this.holdT = 0;
        this.lastNy = ny;
      }
    } else this.drag = 0;
    this.sway = sway;
    if (this.script) this.runStep(dt);

    // Анимация
    var a = ANIMS[this.anim];
    if (a) {
      this.frameT += dt;
      var fdur = 1000 / (a.fps || 4);
      if (this.frameT >= fdur) {
        this.frameT = this.frameT % fdur;
        this.frame = (this.frame + 1) % a.frames.length;
        this.dirty = true;
      }
    }
  };
  Actor.prototype.render = function () {
    if (!this.dirty) return;
    this.dirty = false;
    var sh = this.src();
    var fr = sh.frames[this.anim] || this.sheet.frames.idle;
    if (!sh.frames[this.anim]) sh = this.sheet;
    var f = fr[this.frame % fr.length];
    var key = this.anim + ':' + this.frame % fr.length;
    if (key !== this.lastDraw) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.drawImage(sh.canvas, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
      this.lastDraw = key;
    }
    var ps = this.ps;
    var left = Math.round(this.x - 23 * ps);
    var top = Math.round(this.y - (GROUND_ROW + 1) * ps);
    var tr = 'translate3d(' + left + 'px,' + top + 'px,0)';
    var sx = this.sx * this.squash * (this.buff || 1);
    var sy = this.sy * this.squash;
    var nowT = Date.now();
    // сплющивается при приземлении (200 мс)
    var lt = nowT - this.landT;
    if (lt < 220) {
      var k = Math.sin(lt / 220 * Math.PI) * 0.16;
      sx *= 1 + k;
      sy *= 1 - k;
    }
    // дышит, когда сидит/лежит/спит
    if (this.anim === 'sit' || this.anim === 'idle' || this.anim === 'lie' || this.anim === 'sleep') {
      var br = Math.sin(nowT / (this.anim === 'sleep' ? 900 : 650)) * 0.018;
      sy *= 1 + br;
      this.dirty = true;
    }
    if (lt < 220) this.dirty = true;
    var off = this.ox || this.oy ? ' translate(' + Math.round(this.ox * this.facing) + 'px,' + Math.round(this.oy) + 'px)' : '';
    var itr = 'scaleX(' + this.facing + ')' + off + (this.rot || this.sway ? ' rotate(' + Math.round((this.rot || 0) + (this.sway || 0)) + 'deg)' : '') + (sx !== 1 || sy !== 1 ? ' scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')' : '');
    var clip = '';
    if (this.clip) {
      // Видна только часть спрайта (питомец «за постером»): clip в координатах актора
      var cx = Math.round(this.clip.x - left);
      if (this.clip.side === 'left') clip = 'inset(0px 0px 0px ' + Math.max(0, cx) + 'px)';else clip = 'inset(0px ' + Math.max(0, FW * ps - cx) + 'px 0px 0px)';
    }
    var style = tr + '|' + itr + '|' + clip + '|' + this.alpha + '|' + this.hidden;
    if (style === this.lastStyle) return;
    this.lastStyle = style;
    this.el.style.transform = tr;
    this.el.style.webkitTransform = tr;
    this.inner.style.transform = itr;
    this.inner.style.webkitTransform = itr;
    this.el.style.clipPath = clip;
    this.el.style.webkitClipPath = clip;
    this.el.style.opacity = this.alpha;
    this.el.style.display = this.hidden ? 'none' : '';
  };
  Actor.prototype.destroy = function () {
    if (this.carry) {
      release(this.carry);
      this.carry = null;
    }
    if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
  };

  var _D;
  // Локализация: [українська, русский, english]. Язык — из настроек Lampa (Storage 'language').

  var D = (_D = {
    // Вкладки
    pet_tab_pet: ['Мій улюбленець', 'Мой питомец', 'My pet'],
    pet_tab_wardrobe: ['Гардероб', 'Гардероб', 'Wardrobe'],
    pet_tab_collection: ['Колекція', 'Коллекция', 'Collection'],
    pet_tab_feeding: ['Годування', 'Кормление', 'Feeding'],
    pet_tab_toys: ['Іграшки', 'Игрушки', 'Toys'],
    pet_tab_achievements: ['Досягнення', 'Достижения', 'Achievements'],
    pet_tab_gifts: ['Подарунки', 'Подарки', 'Gifts'],
    pet_tab_settings: ['Налаштування', 'Настройки', 'Settings'],
    pet_menu_title: ['Lampa Pet', 'Lampa Pet', 'Lampa Pet'],
    pet_menu_descr: ['Віртуальний улюбленець у Lampa', 'Виртуальный питомец в Lampa', 'Virtual pet in Lampa'],
    // Редкость
    pet_rarity: ['Рідкісність', 'Редкость', 'Rarity'],
    pet_rarity_common: ['Звичайний', 'Обычный', 'Common'],
    pet_rarity_uncommon: ['Незвичайний', 'Необычный', 'Uncommon'],
    pet_rarity_rare: ['Рідкісний', 'Редкий', 'Rare'],
    pet_rarity_epic: ['Епічний', 'Эпический', 'Epic'],
    pet_rarity_legendary: ['Легендарний', 'Легендарный', 'Legendary'],
    // Вид, порода
    pet_species: ['Вид', 'Вид', 'Species'],
    pet_species_cat: ['Кіт', 'Кошка', 'Cat'],
    pet_species_dog: ['Собака', 'Собака', 'Dog'],
    pet_breed: ['Порода', 'Порода', 'Breed'],
    pet_coat: ['Окрас', 'Окрас', 'Coat'],
    breed_cat_tabby: ['Смугастий', 'Полосатый', 'Tabby'],
    breed_cat_tuxedo: ['Кіт у смокінгу', 'Кот в смокинге', 'Tuxedo cat'],
    breed_cat_black: ['Чорний кіт', 'Чёрный кот', 'Black cat'],
    breed_cat_british: ['Британський', 'Британская', 'British Shorthair'],
    breed_cat_calico: ['Триколірна', 'Трёхцветная', 'Calico'],
    breed_cat_siamese: ['Сіамська', 'Сиамская', 'Siamese'],
    breed_cat_fold: ['Шотландська висловуха', 'Шотландская вислоухая', 'Scottish Fold'],
    breed_cat_maine: ['Мейн-кун', 'Мейн-кун', 'Maine Coon'],
    breed_cat_bengal: ['Бенгальська', 'Бенгальская', 'Bengal'],
    breed_cat_persian: ['Перська', 'Персидская', 'Persian'],
    breed_cat_sphynx: ['Сфінкс', 'Сфинкс', 'Sphynx'],
    breed_cat_ragdoll: ['Регдол', 'Рэгдолл', 'Ragdoll'],
    breed_dog_mongrel: ['Дворняжка', 'Дворняжка', 'Mixed breed'],
    breed_dog_corgi: ['Коргі', 'Корги', 'Corgi'],
    breed_dog_beagle: ['Бігль', 'Бигль', 'Beagle'],
    breed_dog_lab: ['Лабрадор', 'Лабрадор', 'Labrador'],
    breed_dog_shiba: ['Сіба-іну', 'Сиба-ину', 'Shiba Inu'],
    breed_dog_dachshund: ['Такса', 'Такса', 'Dachshund'],
    breed_dog_pug: ['Мопс', 'Мопс', 'Pug'],
    breed_dog_dalmatian: ['Далматинець', 'Далматинец', 'Dalmatian'],
    breed_dog_husky: ['Хаскі', 'Хаски', 'Husky'],
    breed_dog_shepherd: ['Вівчарка', 'Овчарка', 'Shepherd'],
    breed_dog_poodle: ['Пудель', 'Пудель', 'Poodle'],
    breed_dog_samoyed: ['Самоїд', 'Самоед', 'Samoyed'],
    coat_grey: ['сірий', 'серый', 'grey'],
    coat_silver: ['сріблястий', 'серебристый', 'silver'],
    coat_orange: ['рудий', 'рыжий', 'orange'],
    coat_cream: ['кремовий', 'кремовый', 'cream'],
    coat_brown: ['коричневий', 'коричневый', 'brown'],
    coat_black: ['чорний', 'чёрный', 'black'],
    coat_white: ['білий', 'белый', 'white'],
    coat_bluegrey: ['блакитний', 'голубой', 'blue'],
    coat_lilac: ['бузковий', 'лиловый', 'lilac'],
    coat_chocolate: ['шоколадний', 'шоколадный', 'chocolate'],
    coat_golden: ['золотистий', 'золотистый', 'golden'],
    coat_red: ['рудо-червоний', 'рыже-красный', 'red'],
    coat_fawn: ['палевий', 'палевый', 'fawn'],
    coat_tan: ['підпалий', 'подпалый', 'tan'],
    coat_pink: ['рожевий', 'розовый', 'pink'],
    pet_eyes: ['Очі', 'Глаза', 'Eyes'],
    eye_green: ['зелені', 'зелёные', 'green'],
    eye_yellow: ['жовті', 'жёлтые', 'yellow'],
    eye_amber: ['бурштинові', 'янтарные', 'amber'],
    eye_blue: ['блакитні', 'голубые', 'blue'],
    eye_copper: ['мідні', 'медные', 'copper'],
    eye_brown: ['карі', 'карие', 'brown'],
    eye_hazel: ['горіхові', 'ореховые', 'hazel'],
    eye_ice: ['крижані', 'ледяные', 'ice'],
    pet_features: ['Особливості', 'Особенности', 'Features'],
    feat_heterochromia: ['гетерохромія', 'гетерохромия', 'heterochromia'],
    feat_white_socks: ['білі шкарпетки', 'белые носочки', 'white socks'],
    feat_white_chest: ['біла грудка', 'белая грудка', 'white chest'],
    feat_tail_tip: ['світлий кінчик хвоста', 'светлый кончик хвоста', 'tail tip'],
    feat_eye_patch: ['пляма біля ока', 'пятно у глаза', 'eye patch'],
    feat_freckles: ['веснянки', 'веснушки', 'freckles'],
    feat_crooked_ear: ['кривеньке вушко', 'кривое ушко', 'crooked ear'],
    feat_tiny_fang: ['ікло', 'клычок', 'tiny fang'],
    feat_blush: ['рум’янець', 'румянец', 'blush'],
    feat_star_mark: ['зірочка на лобі', 'звёздочка на лбу', 'star mark'],
    pet_character: ['Характер', 'Характер', 'Character'],
    trait_playful: ['грайливий', 'игривый', 'playful'],
    trait_lazy: ['лінивий', 'ленивый', 'lazy'],
    trait_curious: ['допитливий', 'любопытный', 'curious'],
    trait_mischief: ['шкідливий', 'вредный', 'mischievous'],
    trait_affection: ['ласкавий', 'ласковый', 'affectionate'],
    trait_brave: ['хоробрий', 'смелый', 'brave'],
    trait_glutton: ['ласун', 'обжора', 'glutton'],
    trait_social: ['товариський', 'общительный', 'social'],
    // Эмоции
    emo_joy: ['Радість', 'Радость', 'Joy'],
    emo_sadness: ['Смуток', 'Грусть', 'Sadness'],
    emo_anger: ['Злість', 'Злость', 'Anger'],
    emo_sleepy: ['Сонливість', 'Сонливость', 'Sleepiness'],
    emo_curiosity: ['Цікавість', 'Любопытство', 'Curiosity'],
    emo_playful: ['Грайливість', 'Игривость', 'Playfulness'],
    emo_hunger: ['Голод', 'Голод', 'Hunger'],
    emo_resentment: ['Образа', 'Обида', 'Resentment'],
    emo_surprise: ['Здивування', 'Удивление', 'Surprise'],
    emo_fear: ['Страх', 'Страх', 'Fear'],
    emo_love: ['Закоханість', 'Влюблённость', 'Love'],
    emo_brave: ['Бойовий дух', 'Боевой дух', 'Fighting spirit'],
    emo_calm: ['Спокій', 'Спокойствие', 'Calm'],
    // Мой питомец
    pet_age: ['Вік', 'Возраст', 'Age'],
    pet_stage: ['Етап розвитку', 'Этап развития', 'Stage'],
    pet_stage_0: ['Малюк', 'Малыш', 'Baby'],
    pet_stage_1: ['Підліток', 'Подросток', 'Teen'],
    pet_stage_2: ['Дорослий', 'Взрослый', 'Adult'],
    pet_next_stage: ['ще {n} перегл.', 'ещё {n} просм.', '{n} more views'],
    pet_level: ['Рівень', 'Уровень', 'Level'],
    pet_views: ['Переглядів', 'Просмотров', 'Views'],
    pet_mood_now: ['Зараз', 'Сейчас', 'Now'],
    pet_xp: ['Досвід', 'Опыт', 'Experience'],
    pet_needs: ['Стан', 'Состояние', 'Condition'],
    pet_mood: ['Настрій', 'Настроение', 'Mood'],
    pet_fullness: ['Ситість', 'Сытость', 'Fullness'],
    pet_energy: ['Енергія', 'Энергия', 'Energy'],
    pet_affection: ['Прив’язаність', 'Привязанность', 'Affection'],
    pet_actions: ['Дії', 'Действия', 'Actions'],
    pet_do_pet: ['Погладити', 'Погладить', 'Pet'],
    pet_do_feed: ['Насипати корм', 'Насыпать корм', 'Give kibble'],
    pet_kibble_wait: ['Корм через {t}', 'Корм через {t}', 'Kibble in {t}'],
    pet_do_play: ['Грати', 'Играть', 'Play'],
    pet_do_sleep: ['Вкласти спати', 'Уложить спать', 'Put to sleep'],
    pet_do_wake: ['Розбудити', 'Разбудить', 'Wake up'],
    pet_do_rename: ['Змінити ім’я', 'Изменить имя', 'Rename'],
    pet_do_hide: ['Сховати', 'Спрятать', 'Hide'],
    pet_do_show: ['Показати', 'Показать', 'Show'],
    pet_emotions: ['Емоції', 'Эмоции', 'Emotions'],
    pet_genre_mood: ['Вплив фільму', 'Влияние фильма', 'Movie influence'],
    pet_genre_mood_text: ['Після перегляду жанру «{g}» улюбленець поводиться відповідно ще {t}.', 'После просмотра жанра «{g}» питомец ведёт себя соответственно ещё {t}.', 'After watching «{g}» your pet acts accordingly for {t}.'],
    pet_history: ['Історія розвитку', 'История развития', 'History'],
    hist_born_start: ['З’явився у Lampa', 'Появился в Lampa', 'Arrived in Lampa'],
    hist_born_capsule: ['Вилупився з капсули', 'Вылупился из капсулы', 'Hatched from a capsule'],
    hist_born_gift: ['Отримано в подарунок', 'Получен в подарок', 'Received as a gift'],
    hist_born_returned: ['Повернувся додому', 'Вернулся домой', 'Came back home'],
    hist_view: ['Переглянуто', 'Просмотрено', 'Watched'],
    hist_level: ['Новий рівень {n}', 'Новый уровень {n}', 'Level {n} reached'],
    hist_stage: ['Подорослішав', 'Повзрослел', 'Grew up'],
    hist_rename: ['Нове ім’я', 'Новое имя', 'New name'],
    hist_gift_in: ['Прибув як подарунок', 'Прибыл как подарок', 'Arrived as a gift'],
    pet_m_watched: ['Ми це вже дивилися!', 'Мы это уже смотрели!', 'We watched this one!'],
    pet_m_scary: ['Ой… це страшне?', 'Ой… это страшное?', 'Eek… is it scary?'],
    pet_m_again: ['Знову цей? Вмикай уже!', 'Опять этот? Включай уже!', 'This one again? Just play it!'],
    pet_m_fav: ['Мій улюблений жанр — {g}!', 'Мой любимый жанр — {g}!', 'My favourite: {g}!'],
    pet_m_hungry: ['Увімкни — я голодний!', 'Включи — я голодный!', 'Play it — I’m hungry!'],
    pet_m_good: ['★ {r} — гарний!', '★ {r} — хороший!', '★ {r} — a good one!'],
    pet_m_meh: ['★ {r}… ну таке', '★ {r}… так себе', '★ {r}… meh'],
    // Раунд 4: домик, тряска, лазер, поиск, разделы, Миша
    pet_return_items: ["Повернути речі ({n})", "Вернуть вещи ({n})", "Return items ({n})"],
    pet_return_btn: ["Повернути вкрадені речі", "Вернуть украденные вещи", "Return stolen items"],
    pet_return_btn_d: ["Улюбленець віддасть з будиночка все, що поцупив", "Питомец отдаст из домика всё, что утащил", "The pet gives back everything from its house"],
    pet_returned: ["Повернуто речей: {n}", "Возвращено вещей: {n}", "Items returned: {n}"],
    pet_nothing_stolen: ["У будиночку порожньо", "В домике пусто", "The house is empty"],
    pet_mine: ["Моє! У будиночок!", "Моё! В домик!", "Mine! Into my house!"],
    pet_mine_g: ["Тепер це МОЄ.", "Теперь это МОЁ.", "This is MINE now."],
    pet_return: ["Ну добре, забирай...", "Ну ладно, забирай...", "Fine, take it back..."],
    pet_return_g: ["Хмф! Подавись своїми кнопками!", "Хмф! Подавись своими кнопками!", "Hmph! Choke on your buttons!"],
    pet_m_return: ["Ну добре, віддаю...", "Ну ладно, отдаю...", "Okay, giving it back..."],
    pet_m_return_g: ["Хмф! Забирай. Але я запам'ятав.", "Хмф! Забирай. Но я запомнил.", "Hmph! Take it. But I remember."],
    pet_tear_g: ["Нудний постер. Був.", "Скучный постер. Был.", "Boring poster. Was."],
    pet_g_no1: ["Не чіпай!", "Не трогай!", "Don't touch!"],
    pet_g_no2: ["Руки геть!", "Руки прочь!", "Hands off!"],
    pet_g_no3: ["Шшш! Я кусаюсь!", "Шшш! Я кусаюсь!", "Hiss! I bite!"],
    pet_g_ok: ["...ну добре, ще трохи", "...ну ладно, ещё чуть-чуть", "...fine, a bit more"],
    pet_chase: ["Спіймав!", "Поймал!", "Got it!"],
    pet_shake: ["Ай! Не труси!", "Ай! Не тряси!", "Hey! Stop shaking!"],
    pet_shake_g: ["АХ ТАК?! Ну тримайся!", "АХ ТАК?! Ну держись!", "OH YEAH?! You asked for it!"],
    pet_sulk_start: ["Я образився!", "Я обиделся!", "I'm offended!"],
    pet_sulk1: ["Хмф!", "Хмф!", "Hmph!"],
    pet_sulk2: ["Не розмовляю з тобою.", "Не разговариваю с тобой.", "Not talking to you."],
    pet_sulk3: ["Погладь — тоді подумаю...", "Погладь — тогда подумаю...", "Pet me — then I'll think..."],
    pet_sulk_film: ["Дивись сам. Я ображений.", "Смотри сам. Я обижен.", "Watch it alone. I'm offended."],
    pet_sulk_pet1: ["Хмф... ще.", "Хмф... ещё.", "Hmph... more."],
    pet_sulk_pet2: ["Майже пробачив...", "Почти простил...", "Almost forgiven..."],
    pet_forgive: ["Гаразд, пробачаю!", "Ладно, прощаю!", "Okay, I forgive you!"],
    pet_forgive_g: ["Пробачив. Цього разу.", "Простил. В этот раз.", "Forgiven. This time."],
    pet_laser1: ["Червона точка!", "Красная точка!", "Red dot!"],
    pet_laser2: ["Моя!", "Моя!", "Mine!"],
    pet_laser3: ["Знову втекла!", "Опять убежала!", "It got away again!"],
    pet_s_what: ["Яке кіно шукатимемо?", "Какое кино будем искать?", "What movie are we looking for?"],
    pet_s_what_g: ["Ну? Що шукаємо? Швидше.", "Ну? Что ищем? Быстрее.", "Well? What are we searching? Hurry."],
    pet_s_done1: ["Я сам надрукував!", "Я сам напечатал!", "I typed it myself!"],
    pet_s_done1_g: ["Друкую тут я. Запам'ятай.", "Печатаю тут я. Запомни.", "I'm the typist here."],
    pet_s_done2: ["Шукаю-шукаю...", "Ищу-ищу...", "Searching..."],
    pet_ext_hi: ["Хочеш завантажити новий плагін?", "Хочешь скачать новый плагин?", "Want to install a new plugin?"],
    pet_ext_hi_g: ["Ще плагін? Тобі мене мало?", "Ещё плагин? Тебе меня мало?", "Another plugin? Am I not enough?"],
    pet_ext_2: ["Тільки мене не видаляй!", "Только меня не удаляй!", "Just don't delete me!"],
    pet_ext_2_g: ["Видалиш мене — подряпаю екран.", "Удалишь меня — исцарапаю экран.", "Delete me and I'll scratch the screen."],
    pet_set_hi: ["Налаштування? Тільки мене не вимикай!", "Настройки? Только меня не выключай!", "Settings? Don't turn me off!"],
    pet_set_hi_g: ["Навіть не думай мене вимикати.", "Даже не думай меня выключать.", "Don't even think of turning me off."],
    pet_sec_history: ["Ну що, продовжуємо перегляд?", "Ну что, продолжаем просмотр?", "So, shall we continue watching?"],
    pet_sec_history_g: ["Досивимось уже. Я чекаю.", "Досмотрим уже. Я жду.", "Let's finish it already. I'm waiting."],
    pet_sec_bookmarks: ["Наші улюблені фільми!", "Наши любимые фильмы!", "Our favourite movies!"],
    pet_sec_movie: ["Фільми! Обирай щось гарне", "Фильмы! Выбирай что-нибудь хорошее", "Movies! Pick something good"],
    pet_sec_movie_g: ["Тільки не нудне знову.", "Только не скучное опять.", "Not a boring one again."],
    pet_sec_tv: ["Серіал на весь вечір?", "Сериал на весь вечер?", "A series for the whole evening?"],
    pet_sec_anime: ["Аніме! Ня!", "Аниме! Ня!", "Anime! Nya!"],
    pet_sec_cartoon: ["Мультики! Я їх обожнюю!", "Мультики! Обожаю их!", "Cartoons! I love them!"],
    pet_sec_feed: ["Що новенького?", "Что новенького?", "What's new?"],
    pet_sec_relise: ["Свіжі релізи! Пахне попкорном", "Свежие релизы! Пахнет попкорном", "Fresh releases! Smells like popcorn"],
    pet_sec_timetable: ["Коли вже нова серія?", "Когда уже новая серия?", "When's the next episode?"],
    pet_sec_torrents: ["Я тут нічого не чіпав. Чесно.", "Я тут ничего не трогал. Честно.", "I didn't touch anything here. Honest."],
    pet_sec_subscribes: ["Подивимось, що вийшло!", "Посмотрим, что вышло!", "Let's see what's out!"],
    pet_sec_person: ["Твої улюблені актори!", "Твои любимые актёры!", "Your favourite actors!"],
    pet_sec_main: ["Я вдома!", "Я дома!", "I'm home!"],
    pet_sec_main_g: ["Знову ти.", "Опять ты.", "You again."],
    pet_sec_catalog: ["Покопаємось у каталозі?", "Покопаемся в каталоге?", "Dig through the catalog?"],
    pet_m_menu_hi_g: ["Чого прийшов? Це МОЯ кімната.", "Чего пришёл? Это МОЯ комната.", "What do you want? This is MY room."],
    pet_m_wardrobe_g: ["Не одягай на мене бантики.", "Не надевай на меня бантики.", "No bows on me."],
    pet_m_collection: ["Скільки тут усього!", "Сколько тут всего!", "So much stuff here!"],
    pet_m_feeding_g: ["Їсти. Зараз же.", "Есть. Сейчас же.", "Food. Now."],
    pet_m_achiev: ["Я молодець, правда?", "Я молодец, правда?", "I'm great, right?"],
    pet_m_achiev_g: ["Звісно. Я найкращий.", "Конечно. Я лучший.", "Of course. I'm the best."],
    pet_m_gifts_g: ["Мене не даруй. Я сам вирішу.", "Меня не дари. Я сам решу.", "Don't gift me. I decide."],
    pet_m_settings: ["Тут нудно... я подрімаю", "Тут скучно... я подремлю", "It's boring here... I'll nap"],
    pet_m_sleeping: ["Zzz... не буди...", "Zzz... не буди...", "Zzz... don't wake me..."],
    pet_m_yum: ["Смачно!", "Вкусно!", "Yummy!"],
    pet_m_dont: ["Досить гладити!", "Хватит гладить!", "Enough petting!"],
    pet_mm_1: ["Мур!", "Мур!", "Purr!"],
    pet_mm_2: ["Може, подивимось щось?", "Может, посмотрим что-нибудь?", "Shall we watch something?"],
    pet_mm_3: ["Пограйся зі мною!", "Поиграй со мной!", "Play with me!"],
    pet_mm_g1: ["Чого витріщився?", "Чего уставился?", "What are you staring at?"],
    pet_mm_g2: ["Я зайнятий.", "Я занят.", "I'm busy."],
    pet_mm_g3: ["Шшш!", "Шшш!", "Hiss!"],
    pet_mm_kind: ["...ти нічого. Іноді.", "...ты ничего. Иногда.", "...you're okay. Sometimes."],
    pet_name_misha: ["Міша", "Миша", "Misha"],
    pet_special_got: ["{n} тепер з тобою! Зробити його головним улюбленцем?", "{n} теперь с тобой! Сделать его главным питомцем?", "{n} is yours now! Make him your main pet?"],
    pet_later: ["Пізніше", "Позже", "Later"],
    breed_cat_euro: ["Європейська короткошерста", "Европейская короткошёрстная", "European Shorthair"],
    coat_misha: ["Коричнево-сірий табі", "Коричнево-серый табби", "Brown-grey tabby"],
    eye_chartreuse: ["Жовто-зелені", "Жёлто-зелёные", "Yellow-green"],
    pet_gift_err_badcode: ["Такого коду немає. Подарунковий код Міші: MISHA", "Такого кода нет. Подарочный код Миши: MISHA", "No such code. Misha gift code: MISHA"],
    pet_house_title: ["Будиночок: що поцупив {n}", "Домик: что утащил {n}", "House: what {n} stole"],
    pet_house_button: ["Кнопка", "Кнопка", "Button"],
    pet_house_icon: ["Іконка", "Иконка", "Icon"],
    pet_house_poster: ["Постер", "Постер", "Poster"],
    pet_tab_house: ["Будиночок", "Домик", "House"],
    pet_m_house: ["Це моя схованка. Нічого не чіпай!", "Это мой тайник. Ничего не трогай!", "My secret stash. Hands off!"],
    pet_m_house_g: ["МОЄ. Усе тут — МОЄ.", "МОЁ. Всё тут — МОЁ.", "MINE. Everything here is MINE."],
    pet_house_empty: ["Поки порожньо… {n} придивляється до кнопок.", "Пока пусто… {n} присматривается к кнопкам.", "Empty for now… {n} is eyeing the buttons."],
    pet_house_empty_g: ["Порожньо. Поки що.", "Пусто. Пока что.", "Empty. For now."],
    pet_house_stats: ["Злочинна статистика", "Преступная статистика", "Criminal record"],
    pet_house_stolen: ["Поцуплено за весь час: {n}", "Утащено за всё время: {n}", "Stolen in total: {n}"],
    pet_house_returned: ["Повернуто власнику: {n}", "Возвращено хозяину: {n}", "Returned to owner: {n}"],
    pet_house_hint: ["Вкрадені речі самі повертаються за 4 хвилини або коли ти наводиш на їхнє місце.", "Украденные вещи сами возвращаются через 4 минуты или когда ты наводишь на их место.", "Stolen things come back by themselves after 4 minutes or when you move focus onto their spot."],
    pet_rs_main: ["О, налаштування! Що крутитимемо?", "О, настройки! Что крутим?", "Ooh, settings! What are we tweaking?"],
    pet_rs_main_g: ["Тільки нічого не зламай.", "Только ничего не сломай.", "Just don’t break anything."],
    pet_rs_interface: ["Зроби гарно! Я ж тут живу.", "Сделай красиво! Я ж тут живу.", "Make it pretty! I live here."],
    pet_rs_rows: ["Більше рядків — більше постерів для стрибків!", "Больше рядов — больше постеров для прыжков!", "More rows — more posters to jump on!"],
    pet_rs_player: ["Плеєр! Там живе червона точка!", "Плеер! Там живёт красная точка!", "The player! The red dot lives there!"],
    pet_rs_parser: ["Парсер… звучить як щось смачне.", "Парсер… звучит как что-то вкусное.", "Parser… sounds tasty."],
    pet_rs_server: ["Сервер? Я там нічого не гриз, чесно.", "Сервер? Я там ничего не грыз, честно.", "Server? I didn’t chew any cables, honest."],
    pet_rs_tmdb: ["Звідси беруться постери! Мої майданчики.", "Отсюда берутся постеры! Мои площадки.", "This is where posters come from! My playgrounds."],
    pet_rs_plugins: ["Плагіни! Сподіваюсь, я тут найголовніший.", "Плагины! Надеюсь, я тут самый главный.", "Plugins! I hope I’m the most important one."],
    pet_rs_plugins_g: ["Інші плагіни? Навіщо, якщо є я.", "Другие плагины? Зачем, если есть я.", "Other plugins? Why, when you have me."],
    pet_rs_parental: ["Батьківський контроль… а мене хто контролює?", "Родительский контроль… а меня кто контролирует?", "Parental control… and who controls me?"],
    pet_rs_data: ["Тут зберігаються спогади. І мої теж!", "Тут хранятся воспоминания. И мои тоже!", "Memories live here. Mine too!"],
    pet_rs_account: ["Привіт, господарю! Це ж ти, так?", "Привет, хозяин! Это же ты, да?", "Hi, owner! That’s you, right?"],
    pet_rs_remote: ["Віддалене керування? Мною не покеруєш!", "Удалённое управление? Мной не поуправляешь!", "Remote control? Nobody controls me!"],
    pet_rs_more: ["Ще більше налаштувань? Ого.", "Ещё больше настроек? Ого.", "Even more settings? Wow."],
    pet_rs_lampa_pet: ["Це ж про МЕНЕ! Налаштуй мене гарно ♥", "Это же про МЕНЯ! Настрой меня красиво ♥", "That’s about ME! Set me up nicely ♥"],
    pet_rs_lampa_pet_g: ["Тільки спробуй вимкнути шкоди.", "Только попробуй выключить шалости.", "Just try turning off my mischief."],
    pet_rs_other: ["Налаштування іншого плагіна? Цікаво…", "Настройки другого плагина? Интересно…", "Another plugin’s settings? Curious…"],
    pet_rs_other_g: ["Хто це ще такий тут оселився?", "Кто это ещё тут поселился?", "Who else moved in here?"],
    pet_rs_close: ["Все, готово? Гайда дивитись!", "Всё, готово? Пошли смотреть!", "Done? Let’s watch something!"],
    pet_rx_close: ["Ну як, щось встановили?", "Ну как, что-нибудь поставили?", "So, install anything?"],
    pet_rx_me: ["Це я! Найкращий плагін у світі!", "Это я! Лучший плагин на свете!", "That’s me! Best plugin ever!"],
    pet_rx_me_g: ["Не смій мене видаляти.", "Не смей меня удалять.", "Don’t you dare remove me."],
    pet_rx_theme: ["Нова тема? Мені пасує все!", "Новая тема? Мне идёт всё!", "New theme? Everything suits me!"],
    pet_rx_saver: ["Заставка… я під неї засинаю.", "Заставка… я под неё засыпаю.", "A screensaver… makes me sleepy."],
    pet_rx_store: ["Магазин! Купимо мені рибку?", "Магазин! Купим мне рыбку?", "A store! Can we buy me a fish?"],
    pet_rx_rec: ["Рекомендують — значить, гарне.", "Рекомендуют — значит, хорошее.", "Recommended — must be good."],
    pet_rx_item: ["Що це за {p}? Понюхаю…", "Что это за {p}? Понюхаю…", "What’s this {p}? Let me sniff…"],
    pet_rx_item_g: ["{p}? Підозріло.", "{p}? Подозрительно.", "{p}? Suspicious."],
    pet_rsel: ["Обирай уважно!", "Выбирай внимательно!", "Choose wisely!"],
    pet_rf_book: ["У закладки! Не забудемо.", "В закладки! Не забудем.", "Bookmarked! We won’t forget."],
    pet_rf_like: ["Тобі сподобалось? Мені теж ♥", "Тебе понравилось? Мне тоже ♥", "You liked it? Me too ♥"],
    pet_rf_wath: ["Подивимось пізніше. Обіцяєш?", "Посмотрим позже. Обещаешь?", "Watch later. Promise?"],
    pet_rf_look: ["Дивимось! Я з попкорном.", "Смотрим! Я с попкорном.", "Watching! I’ve got popcorn."],
    pet_rf_viewed: ["Переглянуто! Ще одне в колекцію.", "Просмотрено! Ещё одно в коллекцию.", "Watched! Another one for the collection."],
    pet_rf_scheduled: ["Запланували! Я нагадаю.", "Запланировали! Я напомню.", "Scheduled! I’ll remind you."],
    pet_rf_continued: ["Продовжимо, звісно!", "Продолжим, конечно!", "We’ll continue, of course!"],
    pet_rf_thrown: ["Кинув? Ну і правильно.", "Бросил? Ну и правильно.", "Dropped it? Fair enough."],
    pet_rf_history: ["Записав в історію.", "Записал в историю.", "Noted in history."],
    pet_rf_remove: ["Ой, прибрав… а мені подобалось.", "Ой, убрал… а мне нравилось.", "Oh, removed… I liked that one."],
    pet_rf_remove_g: ["Нарешті. Мотлох.", "Наконец-то. Хлам.", "Finally. Junk."],
    pet_rp_pause: ["Пауза? Може, перекусимо?", "Пауза? Может, перекусим?", "Pause? Snack time?"],
    pet_rp_pause_g: ["Чого зупинив? Я дивився!", "Чего остановил? Я смотрел!", "Why stop? I was watching!"],
    pet_rp_play: ["Поїхали далі!", "Поехали дальше!", "Here we go!"],
    pet_rp_ended: ["Кінець! Оце так історія!", "Конец! Вот это история!", "The end! What a story!"],
    pet_rp_error: ["Ой! Відео зламалось… це не я!", "Ой! Видео сломалось… это не я!", "Oops! Video broke… wasn’t me!"],
    pet_rp_volume: ["Тихіше! У мене чутливі вуха.", "Тише! У меня чуткие уши.", "Quieter! I have sensitive ears."],
    pet_rp_full: ["На весь екран! Як у кіно!", "На весь экран! Как в кино!", "Full screen! Like a cinema!"],
    pet_rp_next: ["Наступна серія! Ура!", "Следующая серия! Ура!", "Next episode! Yay!"],
    pet_rp_prev: ["Назад? Щось пропустили?", "Назад? Что-то пропустили?", "Back? Missed something?"],
    pet_rp_start: ["Спочатку! Люблю цей момент.", "С начала! Люблю этот момент.", "From the start! Love this bit."],
    pet_rp_end: ["У самий кінець? Спойлери!", "В самый конец? Спойлеры!", "To the end? Spoilers!"],
    pet_rp_playlist: ["Скільки серій! Вистачить на всю ніч.", "Сколько серий! Хватит на всю ночь.", "So many episodes! Enough for all night."],
    pet_rh_notice: ["Що там нового? Покажи!", "Что там нового? Покажи!", "What’s new? Show me!"],
    pet_rh_profile: ["Це твій профіль? Додай мене!", "Это твой профиль? Добавь меня!", "Your profile? Add me!"],
    pet_rh_broadcast: ["Трансляція! Я теж хочу в ефір.", "Трансляция! Я тоже хочу в эфир.", "Broadcast! I want to be on air too."],
    pet_rh_fullscreen: ["Більше екрану — більше мене!", "Больше экрана — больше меня!", "More screen — more me!"],
    pet_rh_mine: ["Ти по мене? Я тут!", "Ты ко мне? Я тут!", "Looking for me? I’m here!"],
    pet_rh_mine_g: ["Знову ти. Ну заходь.", "Опять ты. Ну заходи.", "You again. Fine, come in."],
    pet_rb_trailer: ["Трейлер! Обожнюю трейлери!", "Трейлер! Обожаю трейлеры!", "A trailer! I love trailers!"],
    pet_rb_torrent: ["Торенти… пахне пригодами.", "Торренты… пахнет приключениями.", "Torrents… smells like adventure."],
    pet_rb_book: ["Додай в закладки, додай!", "Добавь в закладки, добавь!", "Bookmark it, bookmark it!"],
    pet_rb_reaction: ["Постав реакцію! Сердечко!", "Поставь реакцию! Сердечко!", "React! A heart!"],
    pet_rb_subscribe: ["Підпишемось — не пропустимо!", "Подпишемся — не пропустим!", "Subscribe — won’t miss a thing!"],
    pet_rb_options: ["Що там у меню?", "Что там в меню?", "What’s in that menu?"],
    pet_rb_online: ["Онлайн! Швидше вмикай!", "Онлайн! Быстрее включай!", "Online! Play it faster!"],
    pet_rb_play: ["Тисни! Тисни вже!", "Жми! Жми уже!", "Press it! Press it already!"],
    pet_rb_play_g: ["Ну? Довго ще?", "Ну? Долго ещё?", "Well? How long?"],
    pet_rc_long: ["Довго думаєш… давай цей!", "Долго думаешь… давай этот!", "Thinking hard… pick this one!"],
    pet_rc_long_g: ["Обирай вже. Я старію.", "Выбирай уже. Я старею.", "Just pick. I’m getting old."],
    pet_rn_offline: ["Ой! Інтернет зник! Я боюсь…", "Ой! Интернет пропал! Я боюсь…", "Oh no! The internet’s gone! I’m scared…"],
    pet_rn_online: ["Інтернет повернувся! Ура!", "Интернет вернулся! Ура!", "Internet’s back! Hooray!"],
    pet_rn_back: ["Ти повернувся! Я сумував!", "Ты вернулся! Я скучал!", "You’re back! I missed you!"],
    pet_rn_back_g: ["Де тебе носило?!", "Где тебя носило?!", "Where have you been?!"],
    pet_hd_newyear: ["З Новим роком! Де мій подарунок?", "С Новым годом! Где мой подарок?", "Happy New Year! Where’s my present?"],
    pet_hd_valentine: ["З Днем закоханих! Я тебе люблю ♥", "С Днём влюблённых! Я тебя люблю ♥", "Happy Valentine’s! I love you ♥"],
    pet_hd_halloween: ["Хелловін! Буу! Злякався?", "Хэллоуин! Буу! Испугался?", "Halloween! Boo! Scared?"],
    pet_hd_march8: ["Зі святом весни! ✿", "С праздником весны! ✿", "Happy spring holiday! ✿"],
    pet_hd_fools: ["Я сховав усі кнопки! …Жартую.", "Я спрятал все кнопки! …Шучу.", "I hid all the buttons! …Just kidding."],
    pet_hd_school: ["1 вересня! Вчитимемось на мультиках.", "1 сентября! Будем учиться на мультиках.", "Back to school! We’ll study cartoons."],
    pet_lad_top1: ["Я на самій верхівці!", "Я на самой верхушке!", "I’m at the very top!"],
    pet_lad_top2: ["Звідси все видно!", "Отсюда всё видно!", "I can see everything from here!"],
    pet_lad_top3: ["Ух, висока драбина!", "Ух, высокая лестница!", "Whoa, tall ladder!"],
    pet_lad_top_g: ["Король меню. Кланяйся.", "Король меню. Кланяйся.", "King of the menu. Bow."],
    pet_lad_down: ["Вжууух!", "Вжууух!", "Wheee!"],
    pet_lad_down_g: ["Хмф. Злізаю.", "Хмф. Слезаю.", "Hmph. Getting down."],
    pet_tg_poster: ["постер", "постер", "poster"],
    pet_tg_title: ["назва фільму", "название фильма", "movie title"],
    pet_tg_vote: ["рейтинг", "рейтинг", "rating"],
    pet_tg_quality: ["значок якості", "значок качества", "quality badge"],
    pet_tg_type: ["значок «серіал»", "значок «сериал»", "series badge"],
    pet_tg_age: ["вікова позначка", "возрастная метка", "age label"],
    pet_tg_fullposter: ["великий постер", "большой постер", "big poster"],
    pet_tg_fulltitle: ["заголовок", "заголовок", "headline"],
    pet_tg_fbutton: ["кнопка", "кнопка", "button"],
    pet_tg_rate: ["оцінка", "оценка", "score"],
    pet_tg_tag: ["мітка", "метка", "tag"],
    pet_tg_descr: ["опис", "описание", "description"],
    pet_tg_person: ["актор", "актёр", "actor"],
    pet_tg_rowtitle: ["назва рядка", "название ряда", "row title"],
    pet_tg_more: ["кнопка «Ще»", "кнопка «Ещё»", "“More” button"],
    pet_tg_clock: ["годинник", "часы", "clock"],
    pet_tg_headtitle: ["назва розділу", "название раздела", "section title"],
    pet_tg_search: ["лупа пошуку", "лупа поиска", "search magnifier"],
    pet_tg_settings: ["шестерня", "шестерёнка", "gear"],
    pet_tg_notice: ["дзвіночок", "колокольчик", "bell"],
    pet_tg_torrent: ["торент", "торрент", "torrent"],
    pet_tg_episode: ["серія", "серия", "episode"],
    pet_tg_review: ["відгук", "отзыв", "review"],
    pet_tg_sbutton: ["кнопочка", "кнопочка", "little button"],
    pet_tg_timeline: ["смужка перегляду", "полоска просмотра", "progress bar"],
    pet_tg_menuitem: ["пункт меню", "пункт меню", "menu item"],
    pet_tc_poster: ["Гарна картинка. Повішу в будиночку.", "Красивая картинка. Повешу в домике.", "Nice picture. I’ll hang it at home."],
    pet_tc_title: ["Я вмію читати! Майже.", "Я умею читать! Почти.", "I can read! Almost."],
    pet_tc_vote: ["Цифри… я б поставив 10.", "Цифры… я бы поставил 10.", "Numbers… I’d give it a 10."],
    pet_tc_quality: ["4K? Я бачу кожну шерстинку!", "4K? Я вижу каждую шерстинку!", "4K? I can see every hair!"],
    pet_tc_type: ["Серіал — це надовго. Я за!", "Сериал — это надолго. Я за!", "A series — that’s long. I’m in!"],
    pet_tc_age: ["Мені можна? Я дорослий!", "Мне можно? Я взрослый!", "Am I allowed? I’m grown up!"],
    pet_tc_fullposter: ["Великий! Як мій апетит.", "Большой! Как мой аппетит.", "Big! Like my appetite."],
    pet_tc_fulltitle: ["Звучить як пригода!", "Звучит как приключение!", "Sounds like an adventure!"],
    pet_tc_fbutton: ["Натиснути? Ні, це твоя робота.", "Нажать? Нет, это твоя работа.", "Press it? No, that’s your job."],
    pet_tc_rate: ["Критики нічого не розуміють.", "Критики ничего не понимают.", "Critics know nothing."],
    pet_tc_tag: ["Мітки — як нашийники для фільмів.", "Метки — как ошейники для фильмов.", "Tags are like collars for movies."],
    pet_tc_descr: ["Багато букв… перекажи коротко.", "Много букв… перескажи коротко.", "Too many letters… summarise?"],
    pet_tc_person: ["Він гарний. Але я гарніший.", "Он красивый. Но я красивее.", "Handsome. But I’m handsomer."],
    pet_tc_rowtitle: ["Цілий ряд фільмів — і все для нас!", "Целый ряд фильмов — и всё для нас!", "A whole row of movies, all for us!"],
    pet_tc_more: ["Ще? Завжди ще!", "Ещё? Всегда ещё!", "More? Always more!"],
    pet_tc_clock: ["Котра година? Час їсти!", "Который час? Время есть!", "What time is it? Food time!"],
    pet_tc_headtitle: ["Ми тут. Я запам’ятав.", "Мы здесь. Я запомнил.", "We’re here. Noted."],
    pet_tc_search: ["Шукаємо щось? Я допоможу!", "Ищем что-то? Я помогу!", "Looking for something? I’ll help!"],
    pet_tc_settings: ["Крутиться! Хочу покрутити.", "Крутится! Хочу покрутить.", "It spins! I want to spin it."],
    pet_tc_notice: ["Дзінь-дзінь! Це мені?", "Дзинь-дзинь! Это мне?", "Ding-ding! For me?"],
    pet_tc_torrent: ["Пахне швидкістю.", "Пахнет скоростью.", "Smells fast."],
    pet_tc_episode: ["Ще одну серію… і спати.", "Ещё одну серию… и спать.", "One more episode… then bed."],
    pet_tc_review: ["Хтось написав відгук. Я б написав краще.", "Кто-то написал отзыв. Я бы написал лучше.", "Someone wrote a review. I’d write better."],
    pet_tc_sbutton: ["Маленька, але горда.", "Маленькая, но гордая.", "Small, but proud."],
    pet_tc_timeline: ["Ми це вже трохи дивилися.", "Мы это уже немножко смотрели.", "We’ve watched a bit of this."],
    pet_tc_menuitem: ["Тут усі дороги Lampa.", "Тут все дороги Lampa.", "All Lampa roads start here."],
    pet_ia_sniff_1: ["{T}… нюх-нюх. Пахне попкорном!", "{T}… нюх-нюх. Пахнет попкорном!", "{T}… sniff-sniff. Smells like popcorn!"],
    pet_ia_sniff_2: ["Нюх… {t} пахне пригодами.", "Нюх… {t} пахнет приключениями.", "Sniff… the {t} smells of adventure."],
    pet_ia_sniff_3: ["Перевіряю: {t} — свіжий.", "Проверяю: {t} — свежий.", "Checking: the {t} is fresh."],
    pet_ia_sniff_g_1: ["{T}. Підозріло пахне.", "{T}. Подозрительно пахнет.", "{T}. Smells suspicious."],
    pet_ia_sniff_g_2: ["Фу. {T}. Хто це сюди приніс?", "Фу. {T}. Кто это сюда принёс?", "Ugh. {T}. Who brought this?"],
    pet_ia_lick_1: ["Лиз! {T} тепер мій.", "Лизь! {T} теперь мой.", "Lick! The {t} is mine now."],
    pet_ia_lick_2: ["{T} на смак як кіно.", "{T} на вкус как кино.", "The {t} tastes like cinema."],
    pet_ia_lick_3: ["Мию: {t} буде блищати!", "Мою: {t} будет блестеть!", "Cleaning: the {t} will shine!"],
    pet_ia_lick_g_1: ["Помітив. {T} — моя територія.", "Пометил. {T} — моя территория.", "Marked. The {t} is my territory."],
    pet_ia_lick_g_2: ["{T}. Несмачно. Але моє.", "{T}. Невкусно. Но моё.", "{T}. Not tasty. But mine."],
    pet_ia_bite_1: ["Кусь! {T} — це їстівне?", "Кусь! {T} — это съедобно?", "Chomp! Is the {t} edible?"],
    pet_ia_bite_2: ["Ням! Ой, {t} не їстівний.", "Ням! Ой, {t} несъедобный.", "Nom! Oops, the {t} isn’t food."],
    pet_ia_bite_3: ["Кусь-кусь! Пробую: {t}.", "Кусь-кусь! Пробую: {t}.", "Chomp-chomp! Tasting the {t}."],
    pet_ia_bite_g_1: ["КУСЬ. {T} сам винен.", "КУСЬ. {T} сам виноват.", "CHOMP. The {t} asked for it."],
    pet_ia_bite_g_2: ["Гр-р! {T}, знай своє місце.", "Гр-р! {T}, знай своё место.", "Grr! {T}, know your place."],
    pet_ia_scratch_1: ["Шкряб-шкряб! {T} — кігтеточка!", "Шкряб-шкряб! {T} — когтеточка!", "Scratch-scratch! The {t} is a scratching post!"],
    pet_ia_scratch_2: ["Точу кігті: {t} підійде.", "Точу когти: {t} подойдёт.", "Sharpening claws: the {t} will do."],
    pet_ia_scratch_3: ["{T} трошки подряпався. Вибач!", "{T} немножко поцарапался. Прости!", "The {t} got a little scratched. Sorry!"],
    pet_ia_scratch_g_1: ["{T}. Шкряб. І не шкодую.", "{T}. Шкряб. И не жалею.", "{T}. Scratch. No regrets."],
    pet_ia_scratch_g_2: ["Отак! {T} мені не подобається.", "Вот так! {T} мне не нравится.", "There! I don’t like the {t}."],
    pet_ia_nudge_1: ["Штовх! {T}, посунься!", "Толк! {T}, подвинься!", "Push! Move over, {t}!"],
    pet_ia_nudge_2: ["А якщо штовхнути? {T} не впаде?..", "А если толкнуть? {T} не упадёт?..", "What if I push the {t}?.."],
    pet_ia_nudge_3: ["Ой! {T} — ледь не впало!", "Ой! {T} — чуть не упало!", "Oops, the {t} almost fell!"],
    pet_ia_nudge_g_1: ["{T} заважає. Геть.", "{T} мешает. Прочь.", "The {t} is in my way. Begone."],
    pet_ia_nudge_g_2: ["Штовх. {T} мені не указ.", "Толк. {T} мне не указ.", "Shove. The {t} doesn’t boss me."],
    pet_ia_sit_1: ["Посиджу. {T} — зручний.", "Посижу. {T} — удобный.", "I’ll sit. The {t} is comfy."],
    pet_ia_sit_2: ["{T} — мій новий трон.", "{T} — мой новый трон.", "The {t} is my new throne."],
    pet_ia_sit_3: ["Тепленько тут, просто в тебе на виду.", "Тепло тут… прям у тебя на виду.", "Warm up here, right where you can see me."],
    pet_ia_sit_g_1: ["Сиджу. {T} — МІЙ.", "Сижу. {T} — МОЙ.", "Sitting. The {t} is MINE."],
    pet_ia_sit_g_2: ["Не зганяй. {T} зайнятий.", "Не сгоняй. {T} занят.", "Don’t move me. The {t} is taken."],
    pet_ia_sleep_1: ["{T} — ідеальне ліжко… zzz", "{T} — идеальная кровать… zzz", "The {t} is the perfect bed… zzz"],
    pet_ia_sleep_2: ["Хвилинку посплю тут…", "Минутку посплю тут…", "Just a quick nap here…"],
    pet_ia_sleep_3: ["Позіх… {t} такий м’який.", "Зевок… {t} такой мягкий.", "Yawn… the {t} is so soft."],
    pet_ia_sleep_g_1: ["Сплю. Не буди. {T} — моя подушка.", "Сплю. Не буди. {T} — моя подушка.", "Sleeping. Don’t wake me. The {t} is my pillow."],
    pet_ia_dance_1: ["Танцпол! {T} — моя сцена!", "Танцпол! {T} — моя сцена!", "Dance floor! The {t} is my stage!"],
    pet_ia_dance_2: ["Диско! {T} гойдається!", "Диско! {T} качается!", "Disco! The {t} rocks!"],
    pet_ia_dance_3: ["Ритм! {T} не витримає!", "Ритм! {T} не выдержит!", "Rhythm! The {t} won’t survive!"],
    pet_ia_dance_g_1: ["Танцюю. Бо хочу. {T} терпітиме.", "Танцую. Потому что хочу. {T} потерпит.", "Dancing. Because I want to. The {t} will cope."],
    pet_ia_guard_1: ["{T} під моїм захистом!", "{T} под моей защитой!", "The {t} is under my protection!"],
    pet_ia_guard_2: ["Ніхто не чіпає! Це охороняю я.", "Никто не трогает! Это охраняю я.", "Nobody touches this! I’m on guard."],
    pet_ia_guard_3: ["Вартую! {T} в безпеці.", "Сторожу! {T} в безопасности.", "On guard! The {t} is safe."],
    pet_ia_guard_g_1: ["ШШШ! {T} — МОЄ!", "ШШШ! {T} — МОЁ!", "HSSS! The {t} is MINE!"],
    pet_ia_guard_g_2: ["Ще крок — і кусь. {T} охороняється.", "Ещё шаг — и кусь. {T} охраняется.", "One more step and I bite. The {t} is guarded."],
    pet_ia_admire_1: ["Ах, {t}… яка краса!", "Ах, {t}… какая красота!", "Ah, the {t}… so beautiful!"],
    pet_ia_admire_2: ["Я закохався! {T} чудовий.", "Я влюбился! {T} прекрасен.", "I’m in love! The {t} is gorgeous."],
    pet_ia_admire_3: ["{T} — найкращий у світі!", "{T} — лучший на свете!", "Best {t} in the world!"],
    pet_ia_admire_g_1: ["{T}… непогано. Але я кращий.", "{T}… неплохо. Но я лучше.", "{T}… not bad. But I’m better."],
    pet_ia_measure_1: ["Міряю: {t} — три котики завдовжки!", "Меряю: {t} — три котика в длину!", "Measuring: the {t} is three cats long!"],
    pet_ia_measure_2: ["А я вищий? {T} — нижчий!", "А я выше? {T} — ниже!", "Am I taller? The {t} is shorter!"],
    pet_ia_measure_3: ["{T}: довжина — один стрибок.", "{T}: длина — один прыжок.", "{T}: length — one jump."],
    pet_ia_measure_g_1: ["{T} замалий для мене.", "{T} маловат для меня.", "The {t} is too small for me."],
    pet_ia_knock_1: ["Тук-тук! {T}, є хто вдома?", "Тук-тук! {T}, есть кто дома?", "Knock-knock! {T}, anyone home?"],
    pet_ia_knock_2: ["Стук-стук! {T} дзвенить!", "Стук-стук! {T} звенит!", "Tap-tap! The {t} rings!"],
    pet_ia_knock_3: ["{T} відповідає! Тук!", "{T} отвечает! Тук!", "The {t} answers! Tap!"],
    pet_ia_knock_g_1: ["Тук. Тук. {T}, відчиняй.", "Тук. Тук. {T}, открывай.", "Knock. Knock. {T}, open up."],
    pet_ia_roll_1: ["Кувирок! {T} — мій килимок!", "Кувырок! {T} — мой коврик!", "Roll! The {t} is my rug!"],
    pet_ia_roll_2: ["Валяюсь! {T} такий гладенький.", "Валяюсь! {T} такой гладкий.", "Rolling around! The {t} is so smooth."],
    pet_ia_roll_3: ["Перекид! Дивись, що вмію!", "Перекат! Смотри, что умею!", "Roll-over! Look what I can do!"],
    pet_ia_roll_g_1: ["Валяюсь. {T} не проти. Його не питали.", "Валяюсь. {T} не против. Его не спрашивали.", "Rolling. The {t} doesn’t mind. Nobody asked."],
    pet_ia_peek_1: ["Визираю… {T} — моя схованка! Бу!", "Выглядываю… {T} — моё укрытие! Бу!", "Peeking… the {t} is my hideout! Boo!"],
    pet_ia_peek_2: ["Що там? {T} щось приховує.", "Что там? {T} что-то скрывает.", "What’s there? The {t} hides something."],
    pet_ia_peek_3: ["Я шпигун. {T} — мій пост.", "Я шпион. {T} — мой пост.", "I’m a spy. The {t} is my post."],
    pet_ia_peek_g_1: ["Стежу. {T} під наглядом.", "Слежу. {T} под наблюдением.", "Watching. The {t} is under surveillance."],
    pet_ia_selfie_1: ["Селфі! Я і {t}. Клац!", "Селфи! Я и {t}. Клац!", "Selfie! Me and the {t}. Click!"],
    pet_ia_selfie_2: ["Клац! {T} вийшов гарно. Я — ще краще.", "Клац! {T} вышел красиво. Я — ещё лучше.", "Click! The {t} looks good. I look better."],
    pet_ia_selfie_3: ["Фото на пам’ять: я і {t}!", "Фото на память: я и {t}!", "Souvenir photo: me and the {t}!"],
    pet_ia_selfie_g_1: ["Клац. На фото тільки я. {T} обрізав.", "Клац. На фото только я. {T} обрезал.", "Click. Only me in the photo. Cropped the {t}."],
    pet_ia_kiss_1: ["Цьом! {T} — мій улюбленець.", "Чмок! {T} — мой любимчик.", "Smooch! The {t} is my favourite."],
    pet_ia_kiss_2: ["Цьом-цьом! {T}, мур.", "Чмок-чмок! {T}, мур.", "Kiss-kiss! {T}, purr."],
    pet_ia_kiss_3: ["♥ {T} ♥", "♥ {T} ♥", "♥ {T} ♥"],
    pet_ia_kiss_g_1: ["…Цьом. Нікому не кажи. {T} мовчатиме.", "…Чмок. Никому не говори. {T} промолчит.", "…Smooch. Tell no one. The {t} won’t talk."],
    pet_ia_call_1: ["{T}! Агов! Ти мене чуєш?", "{T}! Эй! Ты меня слышишь?", "{T}! Hey! Can you hear me?"],
    pet_ia_call_2: ["Співаю серенаду! {T}, слухай!", "Пою серенаду! {T}, слушай!", "Singing a serenade! {T}, listen!"],
    pet_ia_call_3: ["Ля-ля-ля! {T} підспівує.", "Ля-ля-ля! {T} подпевает.", "La-la-la! The {t} sings along."],
    pet_ia_call_g_1: ["ЕЙ, {T}! Я до тебе звертаюсь!", "ЭЙ, {T}! Я к тебе обращаюсь!", "HEY, {T}! I’m talking to you!"],
    pet_ia_hug_1: ["Обійми! {T} теж потребує любові.", "Обнимашки! {T} тоже нуждается в любви.", "Hugs! The {t} needs love too."],
    pet_ia_hug_2: ["Притулився. {T} тепленький.", "Прижался. {T} тёплый.", "Snuggled. The {t} is warm."],
    pet_ia_hug_3: ["Не відпущу! {T} — мій друг.", "Не отпущу! {T} — мой друг.", "Not letting go! The {t} is my friend."],
    pet_ia_hug_g_1: ["Це не обійми. {T} просто не повинен втекти.", "Это не обнимашки. {T} просто не должен сбежать.", "This isn’t a hug. The {t} just can’t escape."],
    pet_ia_tail_1: ["Махаю хвостом! {T} радіє.", "Машу хвостом! {T} радуется.", "Wagging! The {t} is happy."],
    pet_ia_tail_2: ["Хвостиком — шурх! {T} чистий.", "Хвостиком — шурх! {T} чистый.", "Tail swish! The {t} is dusted."],
    pet_ia_tail_3: ["Мій хвіст довший! {T} програв.", "Мой хвост длиннее! {T} проиграл.", "My tail is longer! The {t} loses."],
    pet_ia_tail_g_1: ["Хвіст смикається. {T}, бережись.", "Хвост дёргается. {T}, берегись.", "Tail twitching. {T}, beware."],
    pet_ia_paw_1: ["Лапкою — тиць! {T} засяяв!", "Лапкой — тык! {T} засиял!", "Paw-tap! The {t} lights up!"],
    pet_ia_paw_2: ["Тиць-тиць. {T} живий?", "Тык-тык. {T} живой?", "Poke-poke. Is the {t} alive?"],
    pet_ia_paw_3: ["Ловлю лапкою! {T}, не тікай!", "Ловлю лапкой! {T}, не убегай!", "Catching with my paw! {T}, don’t run!"],
    pet_ia_paw_g_1: ["Тиць. {T}, прокидайся.", "Тык. {T}, просыпайся.", "Poke. {T}, wake up."],
    pet_grab_start: ["Ой! Куди?!", "Ой! Куда?!", "Whoa! Where to?!"],
    pet_grab_start_g: ["ПОСТАВ. МЕНЕ. НА МІСЦЕ.", "ПОСТАВЬ. МЕНЯ. НА МЕСТО.", "PUT. ME. DOWN."],
    pet_grab1: ["Пусти! Я не іграшка!", "Пусти! Я не игрушка!", "Let go! I’m not a toy!"],
    pet_grab2: ["Високо! Мені страшно!", "Высоко! Мне страшно!", "Too high! I’m scared!"],
    pet_grab3: ["Мяу-у-у! Опусти!", "Мяу-у-у! Опусти!", "Meow-w-w! Put me down!"],
    pet_grab4: ["Я зараз вкушу! Чесно!", "Я сейчас укушу! Честно!", "I’m gonna bite! Honest!"],
    pet_grab5: ["Ну все, я ображаюсь…", "Ну всё, я обижаюсь…", "That’s it, I’m offended…"],
    pet_grab_g1: ["Руки. Прибрав. Негайно.", "Руки. Убрал. Немедленно.", "Hands. Off. Now."],
    pet_grab_g2: ["Ти пошкодуєш про це.", "Ты пожалеешь об этом.", "You’ll regret this."],
    pet_grab_g3: ["ШШШ! Кусь буде!", "ШШШ! Будет кусь!", "HSSS! There will be bites!"],
    pet_grab_g4: ["Я запам’ятав твоє обличчя.", "Я запомнил твоё лицо.", "I remember your face."],
    pet_grab_try: ["Вириваюсь!", "Вырываюсь!", "Wriggling free!"],
    pet_grab_free: ["Свобода! Ха!", "Свобода! Ха!", "Freedom! Ha!"],
    pet_grab_free_g: ["Вирвався. Тепер бережись.", "Вырвался. Теперь берегись.", "Got free. Now beware."],
    pet_throw1: ["Ти мене КИНУВ?!", "Ты меня БРОСИЛ?!", "You THREW me?!"],
    pet_throw2: ["Голова паморочиться… За що?!", "Голова кружится… За что?!", "So dizzy… What for?!"],
    pet_throw3: ["Я не літаю! Я кіт, а не пташка!", "Я не летаю! Я не птичка!", "I don’t fly! I’m not a bird!"],
    pet_throw_g1: ["ВСЕ. Війна.", "ВСЁ. Война.", "THAT’S IT. War."],
    pet_throw_g2: ["Помста буде страшною.", "Месть будет страшной.", "Revenge will be terrible."],
    pet_drop1: ["Фух, на землі. Більше так не роби.", "Фух, на земле. Больше так не делай.", "Phew, on the ground. Don’t do that again."],
    pet_drop2: ["Ну… було навіть весело.", "Ну… было даже весело.", "Well… that was kind of fun."],
    pet_drop_g: ["Хмф. Не чіпай мене.", "Хмф. Не трогай меня.", "Hmph. Don’t touch me."],
    pet_rage_fly: ["А-А-А-А!", "А-А-А-А!", "A-A-A-A!"],
    pet_rage1: ["ТИ НАВІЩО ТРУСИШ?!", "ТЫ ЗАЧЕМ ТРЯСЁШЬ?!", "WHY ARE YOU SHAKING?!"],
    pet_rage2: ["Я тобі не брязкальце!", "Я тебе не погремушка!", "I’m not a rattle!"],
    pet_rage3: ["Все перевернулося! Я ЗЛИЙ!", "Всё перевернулось! Я ЗОЛ!", "Everything’s upside down! I’M MAD!"],
    pet_rage_g1: ["ВСЕ. ТИ ДОГРАВСЯ.", "ВСЁ. ТЫ ДОИГРАЛСЯ.", "THAT’S IT. YOU’RE DONE."],
    pet_rage_g2: ["ГР-Р-Р! Розірву!", "ГР-Р-Р! Порву!", "GRRR! I’ll shred it all!"],
    pet_rage_g3: ["Ще раз — і я зламаю пульт.", "Ещё раз — и я сломаю пульт.", "Once more and I break the remote."],
    mv_zoomies: ["Носиться як скажений", "Носится как угорелый", "Zoomies"],
    mv_tail_chase: ["Ловить свій хвіст", "Ловит свой хвост", "Tail chase"],
    mv_backflip: ["Сальто назад", "Сальто назад", "Backflip"],
    mv_frontflip: ["Сальто вперед", "Сальто вперёд", "Frontflip"],
    mv_happy_dance: ["Радісний танець", "Радостный танец", "Happy dance"],
    mv_shuffle: ["Шафл", "Шаффл", "Shuffle"],
    mv_moonwalk: ["Місячна хода", "Лунная походка", "Moonwalk"],
    mv_headbang: ["Хедбенг", "Хэдбэнг", "Headbang"],
    mv_robot: ["Танець робота", "Танец робота", "Robot"],
    mv_wave: ["Махає лапкою", "Машет лапкой", "Wave"],
    mv_bow: ["Уклін", "Поклон", "Bow"],
    mv_curtsy: ["Реверанс", "Реверанс", "Curtsy"],
    mv_stretch_long: ["Довге потягування", "Долгое потягивание", "Long stretch"],
    mv_big_yawn: ["Великий позіх", "Большой зевок", "Big yawn"],
    mv_loaf: ["Буханка", "Буханка", "Loaf"],
    mv_melt: ["Розтікся", "Растёкся", "Melt"],
    mv_roll_over: ["Перекид", "Перекат", "Roll over"],
    mv_belly_up: ["Пузом догори", "Пузом кверху", "Belly up"],
    mv_wiggle_butt: ["Виляє попою", "Виляет попой", "Butt wiggle"],
    mv_pounce_air: ["Стрибок на невидиме", "Прыжок на невидимое", "Air pounce"],
    mv_bat_air: ["Б'є лапою повітря", "Бьёт лапой воздух", "Air bat"],
    mv_bunny_kicks: ["Задні лапки", "Задние лапки", "Bunny kicks"],
    mv_knead: ["Топче лапками", "Топчет лапками", "Kneading"],
    mv_groom_face: ["Вмивається", "Умывается", "Face grooming"],
    mv_groom_back: ["Вилизує спинку", "Вылизывает спинку", "Back grooming"],
    mv_scratch_ear: ["Чухає вушко", "Чешет ушко", "Ear scratch"],
    mv_sneeze: ["Чхає", "Чихает", "Sneeze"],
    mv_hiccups: ["Гикавка", "Икота", "Hiccups"],
    mv_head_tilt: ["Нахил голови", "Наклон головы", "Head tilt"],
    mv_double_tilt: ["Подвійний нахил", "Двойной наклон", "Double tilt"],
    mv_sniff_around: ["Обнюхує все", "Обнюхивает всё", "Sniff around"],
    mv_peekaboo: ["Ку-ку", "Ку-ку", "Peekaboo"],
    mv_hide_paws: ["Ховається за лапками", "Прячется за лапками", "Hide behind paws"],
    mv_shiver: ["Тремтить", "Дрожит", "Shiver"],
    mv_puff_up: ["Розпушився", "Распушился", "Puff up"],
    mv_stomp: ["Тупотить", "Топает", "Stomp"],
    mv_tantrum: ["Істерика", "Истерика", "Tantrum"],
    mv_grumble: ["Бурчить", "Ворчит", "Grumble"],
    mv_side_eye: ["Косий погляд", "Косой взгляд", "Side eye"],
    mv_pout: ["Дметься", "Дуется", "Pout"],
    mv_sad_sigh: ["Сумно зітхає", "Грустно вздыхает", "Sad sigh"],
    mv_cheer: ["Радіє", "Ликует", "Cheer"],
    mv_victory: ["Переможний танець", "Победный танец", "Victory"],
    mv_jump_joy: ["Стрибки від радості", "Прыжки от радости", "Jump for joy"],
    mv_heart_burst: ["Вибух сердечок", "Взрыв сердечек", "Heart burst"],
    mv_blow_kiss: ["Повітряний поцілунок", "Воздушный поцелуй", "Blow a kiss"],
    mv_shy: ["Соромиться", "Стесняется", "Shy"],
    mv_beg_spin: ["Випрошує з обертом", "Выпрашивает с разворотом", "Beg spin"],
    mv_play_bow: ["Запрошення до гри", "Приглашение к игре", "Play bow"],
    mv_bark_bark: ["Гав-гав", "Гав-гав", "Bark bark"],
    mv_howl: ["Виє", "Воет", "Howl"],
    mv_tail_wag: ["Махає хвостом", "Виляет хвостом", "Tail wag"],
    mv_dig: ["Копає", "Копает", "Dig"],
    mv_zoom_circle: ["Бігає колами", "Бегает кругами", "Zoom circles"],
    mv_twirl: ["Кружляє", "Кружится", "Twirl"],
    mv_spin_slow: ["Повільний оберт", "Медленный оборот", "Slow spin"],
    mv_dizzy: ["Запаморочення", "Головокружение", "Dizzy"],
    mv_tumble: ["Кувирок", "Кувырок", "Tumble"],
    mv_slip_recover: ["Посковзнувся", "Поскользнулся", "Slip"],
    mv_tiptoe: ["Навшпиньки", "На цыпочках", "Tiptoe"],
    mv_sneak: ["Крадеться", "Крадётся", "Sneak"],
    mv_scout: ["Розвідник", "Разведчик", "Scout"],
    mv_periscope: ["Перископ", "Перископ", "Periscope"],
    mv_meditate: ["Медитує", "Медитирует", "Meditate"],
    mv_levitate: ["Левітує", "Левитирует", "Levitate"],
    mv_nap_short: ["Коротка дрімота", "Короткая дрёма", "Short nap"],
    mv_nod_off: ["Клює носом", "Клюёт носом", "Nodding off"],
    mv_sleep_twitch: ["Сіпається уві сні", "Дёргается во сне", "Sleep twitch"],
    mv_dream: ["Бачить сон", "Видит сон", "Dream"],
    mv_wake_stretch: ["Прокидається", "Просыпается", "Wake stretch"],
    mv_shake_off: ["Обтрушується", "Отряхивается", "Shake off"],
    mv_wet_dog_shake: ["Як мокрий пес", "Как мокрый пёс", "Wet dog shake"],
    mv_chew: ["Жує", "Жуёт", "Chew"],
    mv_lick_lips: ["Облизується", "Облизывается", "Lick lips"],
    mv_hungry_look: ["Голодний погляд", "Голодный взгляд", "Hungry look"],
    mv_catch_fly: ["Ловить муху", "Ловит муху", "Catch a fly"],
    mv_chase_sparkle: ["Ловить іскорку", "Ловит искорку", "Chase sparkle"],
    mv_star_gaze: ["Дивиться на зірки", "Смотрит на звёзды", "Star gaze"],
    mv_sing: ["Співає", "Поёт", "Sing"],
    mv_drummer: ["Барабанщик", "Барабанщик", "Drummer"],
    mv_guitar: ["Гітарист", "Гитарист", "Guitar"],
    mv_conductor: ["Диригент", "Дирижёр", "Conductor"],
    mv_jumping_jacks: ["Стрибки-зірочки", "Прыжки-звёздочки", "Jumping jacks"],
    mv_pushups: ["Віджимання", "Отжимания", "Push-ups"],
    mv_yoga: ["Йога", "Йога", "Yoga"],
    mv_ninja: ["Ніндзя", "Ниндзя", "Ninja"],
    mv_superhero: ["Супергерой", "Супергерой", "Superhero"],
    mv_statue: ["Статуя", "Статуя", "Statue"],
    mv_mime_box: ["Мім у коробці", "Мим в коробке", "Mime box"],
    mv_bubble_blow: ["Пускає бульбашки", "Пускает пузыри", "Bubbles"],
    mv_magic_trick: ["Фокус", "Фокус", "Magic trick"],
    mv_teleport: ["Телепорт", "Телепорт", "Teleport"],
    mv_shadow_box: ["Бій з тінню", "Бой с тенью", "Shadow boxing"],
    mv_karate_chop: ["Карате", "Карате", "Karate chop"],
    mv_proud_pose: ["Горда поза", "Гордая поза", "Proud pose"],
    mv_ignore_you: ["Ігнорує тебе", "Игнорирует тебя", "Ignores you"],
    mv_judge_you: ["Осуджує тебе", "Осуждает тебя", "Judges you"],
    mv_knock_air: ["Стукає в повітря", "Стучит в воздух", "Knock on air"],
    mv_purr_motor: ["Муркотить", "Мурчит", "Purr motor"],
    mv_cuddle_self: ["Обіймає себе", "Обнимает себя", "Self cuddle"],
    ia_sniff: ["нюхає", "нюхает", "sniffs"],
    ia_lick: ["лиже", "лижет", "licks"],
    ia_bite: ["кусає", "кусает", "bites"],
    ia_scratch: ["дряпає", "царапает", "scratches"],
    ia_nudge: ["штовхає", "толкает", "nudges"],
    ia_sit: ["сидить на", "сидит на", "sits on"],
    ia_sleep: ["спить на", "спит на", "sleeps on"],
    ia_dance: ["танцює на", "танцует на", "dances on"],
    ia_guard: ["охороняє", "охраняет", "guards"],
    ia_admire: ["милується", "любуется", "admires"],
    ia_measure: ["міряє", "меряет", "measures"],
    ia_knock: ["стукає", "стучит", "knocks"],
    ia_roll: ["валяється на", "валяется на", "rolls on"],
    ia_peek: ["визирає", "выглядывает", "peeks"],
    ia_selfie: ["селфі з", "селфи с", "selfie with"],
    ia_kiss: ["цілує", "целует", "kisses"],
    ia_call: ["кличе", "зовёт", "calls"],
    ia_hug: ["обіймає", "обнимает", "hugs"],
    ia_tail: ["хвостом по", "хвостом по", "tail-swishes"],
    ia_paw: ["тицяє лапкою", "тыкает лапкой", "paw-taps"],
    sec_title: ["Секретне меню (тест)", "Секретное меню (тест)", "Secret menu (test)"],
    sec_open: ["Тест-панель відкрито на головному екрані!", "Тест-панель открыта на главном экране!", "Test panel opened on the main screen!"],
    sec_left: ["Ще {n}…", "Ещё {n}…", "{n} more…"],
    sec_hint: ["Натисни на пункт — меню закриється, питомець покаже це на екрані, а потім меню відкриється знову.", "Нажми на пункт — меню закроется, питомец покажет это на экране, а потом меню откроется снова.", "Press an item — the menu closes, the pet performs it on screen, then the menu reopens."],
    sec_moves: ["Рухи ({n})", "Движения ({n})", "Moves ({n})"],
    sec_ia: ["Взаємодії: {n} = {a} предметів × {b} дій", "Взаимодействия: {n} = {a} предметов × {b} действий", "Interactions: {n} = {a} objects × {b} actions"],
    sec_ia_obj: ["1) Обери предмет. Зараз: {t}", "1) Выбери предмет. Сейчас: {t}", "1) Pick an object. Now: {t}"],
    sec_ia_any: ["будь-який на екрані", "любой на экране", "any on screen"],
    sec_ia_act: ["2) Обери дію", "2) Выбери действие", "2) Pick an action"],
    sec_ia_none: ["Такого предмета немає на екрані, з якого відкрито меню.", "Такого предмета нет на экране, с которого открыто меню.", "That object isn’t on the screen the menu was opened from."],
    sec_events: ["Події та поведінка", "События и поведение", "Events and behaviour"],
    sec_ev_shake: ["Тряска телефону (лють)", "Тряска телефона (ярость)", "Phone shake (rage)"],
    sec_ev_throw: ["Кинути питомця", "Бросить питомца", "Throw the pet"],
    sec_ev_hold: ["Взяти на руки (4 с)", "Взять на руки (4 с)", "Pick up (4 s)"],
    sec_ev_ladder: ["Драбина в меню Lampa", "Лестница в меню Lampa", "Ladder in Lampa menu"],
    sec_ev_laser: ["Лазер (тільки в плеєрі)", "Лазер (только в плеере)", "Laser (player only)"],
    sec_behaviors: ["Поведінки ({n})", "Поведения ({n})", "Behaviours ({n})"],
    sec_return: ["Повертати меню після номера", "Возвращать меню после номера", "Reopen menu after each act"],
    pet_m_secret: ["Ти знайшов мою таємну кімнату!", "Ты нашёл мою тайную комнату!", "You found my secret room!"],
    ia_karate: ["карате", "карате", "karate"],
    pet_ia_karate_1: ["Кия! {T} отримує прийом!", "Кия! {T} получает приём!", "Hi-yah! The {t} gets a chop!"],
    ia_box: ["боксує", "боксирует", "boxes"],
    pet_ia_box_1: ["Раунд перший! {T} проти мене.", "Раунд первый! {T} против меня.", "Round one! The {t} versus me."],
    ia_ninja: ["ніндзя", "ниндзя", "ninja"],
    pet_ia_ninja_1: ["Тихо… {T} мене не помітить.", "Тихо… {T} меня не заметит.", "Quiet… the {t} won’t see me."],
    ia_hero: ["супергерой", "супергерой", "superhero"],
    pet_ia_hero_1: ["Не бійся, {t}! Я тебе врятую!", "Не бойся, {t}! Я тебя спасу!", "Fear not, {t}! I’ll save you!"],
    ia_guitar: ["гітара", "гитара", "guitar"],
    pet_ia_guitar_1: ["Пісня для тебе: «{T}, о {T}…»", "Песня для тебя: «{T}, о {T}…»", "A song: “{T}, oh {T}…”"],
    ia_drum: ["барабанить", "барабанит", "drums"],
    pet_ia_drum_1: ["Бум-тс! {T} — мій барабан!", "Бум-тсс! {T} — мой барабан!", "Boom-tss! The {t} is my drum!"],
    ia_sing: ["співає", "поёт", "sings"],
    pet_ia_sing_1: ["Ла-ла! Пісня про те, який {t} гарний.", "Ля-ля! Песня про то, какой {t} красивый.", "La-la! A song about the lovely {t}."],
    ia_conduct: ["диригує", "дирижирует", "conducts"],
    pet_ia_conduct_1: ["Оркестр! {T}, тобі соло!", "Оркестр! {T}, тебе соло!", "Orchestra! {T}, your solo!"],
    ia_yoga: ["йога", "йога", "yoga"],
    pet_ia_yoga_1: ["Йога. {T} — мій килимок.", "Йога. {T} — мой коврик.", "Yoga. The {t} is my mat."],
    ia_meditate: ["медитує", "медитирует", "meditates"],
    pet_ia_meditate_1: ["Ом-м-м… {T} дає спокій.", "Ом-м-м… {T} даёт покой.", "Om-m-m… the {t} brings peace."],
    ia_pushups: ["віджимання", "отжимания", "push-ups"],
    pet_ia_pushups_1: ["Раз, два! {T} — мій тренажер.", "Раз, два! {T} — мой тренажёр.", "One, two! The {t} is my gym."],
    ia_jacks: ["зарядка", "зарядка", "jumping jacks"],
    pet_ia_jacks_1: ["Зарядка! {T}, повторюй!", "Зарядка! {T}, повторяй!", "Workout! {T}, follow me!"],
    ia_backflip: ["сальто назад", "сальто назад", "backflip"],
    pet_ia_backflip_1: ["Сальто з п’єдесталу! {T} — мій трамплін.", "Сальто! {T} — мой трамплин.", "Backflip! The {t} is my springboard."],
    ia_frontflip: ["сальто вперед", "сальто вперёд", "frontflip"],
    pet_ia_frontflip_1: ["Оп! Через голову! {T}, бачив?", "Оп! Через голову! {T}, видел?", "Hup! Head over heels! {T}, see that?"],
    ia_moonwalk: ["місячна хода", "лунная походка", "moonwalk"],
    pet_ia_moonwalk_1: ["Місячна хода. {T} — моя сцена.", "Лунная походка. {T} — моя сцена.", "Moonwalk. The {t} is my stage."],
    ia_robot: ["робот", "робот", "robot"],
    pet_ia_robot_1: ["Біп-буп. {T} розпізнано.", "Бип-буп. {T} распознан.", "Beep-boop. {T} detected."],
    ia_headbang: ["хедбенг", "хэдбэнг", "headbang"],
    pet_ia_headbang_1: ["Рок! {T} качає!", "Рок! {T} качает!", "Rock! The {t} rocks!"],
    ia_shuffle: ["шафл", "шаффл", "shuffle"],
    pet_ia_shuffle_1: ["Шафл! {T} — танцпол.", "Шаффл! {T} — танцпол.", "Shuffle! The {t} is a dance floor."],
    ia_tailchase: ["ловить хвіст", "ловит хвост", "chases tail"],
    pet_ia_tailchase_1: ["Мій хвіст! А, ні, це {t}… ні, хвіст!", "Мой хвост! А, нет, это {t}… нет, хвост!", "My tail! Oh no, it’s the {t}… no, tail!"],
    ia_statue: ["статуя", "статуя", "statue"],
    pet_ia_statue_1: ["Я статуя. {T} — мій постамент.", "Я статуя. {T} — мой постамент.", "I’m a statue. The {t} is my pedestal."],
    ia_mime: ["мім", "мим", "mime"],
    pet_ia_mime_1: ["Невидима стіна! {T} за нею.", "Невидимая стена! {T} за ней.", "Invisible wall! The {t} is behind it."],
    ia_magic: ["фокус", "фокус", "magic trick"],
    pet_ia_magic_1: ["Абракадабра! {T} зараз зникне!", "Абракадабра! {T} сейчас исчезнет!", "Abracadabra! The {t} will vanish!"],
    ia_teleport: ["телепорт", "телепорт", "teleports"],
    pet_ia_teleport_1: ["Телепорт до точки: {t}!", "Телепорт в точку: {t}!", "Teleport to: {t}!"],
    ia_levitate: ["левітує", "левитирует", "levitates"],
    pet_ia_levitate_1: ["Дивись! Я левітую над: {t}!", "Смотри! Левитирую! {T} внизу!", "Look! Levitating! The {t} is below!"],
    ia_bubbles: ["бульбашки", "пузыри", "bubbles"],
    pet_ia_bubbles_1: ["Бульбашки! {T} весь у бульбашках.", "Пузыри! {T} весь в пузырях.", "Bubbles! The {t} is covered in bubbles."],
    ia_stargaze: ["дивиться на зірки", "смотрит на звёзды", "stargazes"],
    pet_ia_stargaze_1: ["З цього місця видно зірки. Дякую, {t}.", "Отсюда видно звёзды. Спасибо, {t}.", "You can see stars from here. Thanks, {t}."],
    ia_catchfly: ["ловить муху", "ловит муху", "catches a fly"],
    pet_ia_catchfly_1: ["Муха! Сіла просто сюди. {T}, тримай її!", "Муха! Села прямо сюда. {T}, держи её!", "A fly! Landed right here. {T}, hold it!"],
    ia_sparkle: ["ловить іскорку", "ловит искорку", "chases a sparkle"],
    pet_ia_sparkle_1: ["Іскорка! {T} блищить!", "Искорка! {T} блестит!", "A sparkle! The {t} glitters!"],
    ia_knead: ["топче лапками", "топчет лапками", "kneads"],
    pet_ia_knead_1: ["Топ-топ… {T} — м’якеньке.", "Топ-топ… {T} — мягонький.", "Knead-knead… the {t} is soft."],
    ia_groom: ["вмивається", "умывается", "grooms"],
    pet_ia_groom_1: ["Вмиваюсь. {T}, не дивись.", "Умываюсь. {T}, не смотри.", "Washing up. {T}, don’t look."],
    ia_earscratch: ["чухає вушко", "чешет ушко", "scratches ear"],
    pet_ia_earscratch_1: ["Чух-чух. {T} теж свербить?", "Чух-чух. {T} тоже чешется?", "Scratch-scratch. Is the {t} itchy too?"],
    ia_sneeze: ["чхає", "чихает", "sneezes"],
    pet_ia_sneeze_1: ["Апчхи! {T}, будь здоровий… ой, це я.", "Апчхи! {T}, будь здоров… ой, это я.", "Achoo! Bless you, {t}… oh, it was me."],
    ia_hiccup: ["гикавка", "икота", "hiccups"],
    pet_ia_hiccup_1: ["Ік! {T} мене налякав… ік!", "Ик! {T} меня напугал… ик!", "Hic! The {t} scared me… hic!"],
    ia_yawn: ["позіхає", "зевает", "yawns"],
    pet_ia_yawn_1: ["Позі-і-іх… {T} нагоняє сон.", "Зева-а-ает… {T} нагоняет сон.", "Ya-a-awn… the {t} is so sleepy."],
    ia_stretch: ["потягується", "потягивается", "stretches"],
    pet_ia_stretch_1: ["Потягуюсь на всю довжину. {T} якраз підходить.", "Потягиваюсь во всю длину. {T} как раз подходит.", "Full-length stretch. The {t} fits just right."],
    ia_loaf: ["буханка", "буханка", "loaf"],
    pet_ia_loaf_1: ["Я буханка. {T} — моя хлібниця.", "Я буханка. {T} — моя хлебница.", "I’m a loaf. The {t} is my breadbox."],
    ia_melt: ["розтікся", "растёкся", "melts"],
    pet_ia_melt_1: ["Розтікаюся… {T} такий теплий.", "Растекаюсь… {T} такой тёплый.", "Melting… the {t} is so warm."],
    ia_belly: ["пузом догори", "пузом кверху", "belly up"],
    pet_ia_belly_1: ["Пузико! {T}, почухай!", "Пузико! {T}, почеши!", "Belly! {T}, give it a rub!"],
    ia_wiggle: ["виляє попою", "виляет попой", "butt wiggle"],
    pet_ia_wiggle_1: ["Готуюсь до стрибка… {T}, тримайся!", "Готовлюсь к прыжку… {T}, держись!", "Getting ready to pounce… {T}, brace!"],
    ia_pounce: ["напад", "нападение", "pounces"],
    pet_ia_pounce_1: ["Напад! {T} спійманий!", "Нападение! {T} пойман!", "Pounce! The {t} is caught!"],
    ia_bat: ["б’є лапкою", "бьёт лапкой", "bats"],
    pet_ia_bat_1: ["Бац-бац! {T}, захищайся!", "Бац-бац! {T}, защищайся!", "Bap-bap! {T}, defend yourself!"],
    ia_kicks: ["задні лапки", "задние лапки", "bunny kicks"],
    pet_ia_kicks_1: ["Задніми лапками! {T} переможений!", "Задними лапками! {T} повержен!", "Bunny kicks! The {t} is defeated!"],
    ia_dig: ["копає", "копает", "digs"],
    pet_ia_dig_1: ["Копаю! Під тим, що зветься «{t}», точно скарб!", "Копаю! Под этим — {t} — точно клад!", "Digging! There’s treasure under the {t}!"],
    ia_wetshake: ["обтрушується", "отряхивается", "shakes off"],
    pet_ia_wetshake_1: ["Брррр! {T} тепер мокрий.", "Брррр! {T} теперь мокрый.", "Brrrr! Now the {t} is wet."],
    ia_chew: ["жує", "жуёт", "chews"],
    pet_ia_chew_1: ["Хрум-хрум. {T} — це перекус?", "Хрум-хрум. {T} — это перекус?", "Crunch-crunch. Is the {t} a snack?"],
    ia_licklips: ["облизується", "облизывается", "licks lips"],
    pet_ia_licklips_1: ["Облизуюсь… {T} схожий на рибку.", "Облизываюсь… {T} похож на рыбку.", "Licking my lips… the {t} looks like a fish."],
    ia_hungry: ["голодний погляд", "голодный взгляд", "hungry look"],
    pet_ia_hungry_1: ["{T} не їстівний. А шкода.", "{T} несъедобный. А жаль.", "The {t} isn’t edible. Shame."],
    ia_beg: ["випрошує", "выпрашивает", "begs"],
    pet_ia_beg_1: ["{T}, дай смаколик! Будь ласка!", "{T}, дай вкусняшку! Пожалуйста!", "{T}, give me a treat! Please!"],
    ia_playbow: ["кличе гратися", "зовёт играть", "play bow"],
    pet_ia_playbow_1: ["{T}, гратимемо? Ну давай!", "{T}, поиграем? Ну давай!", "{T}, wanna play? Come on!"],
    ia_howl: ["виє", "воет", "howls"],
    pet_ia_howl_1: ["А-у-у-у! {T}, підвивай!", "А-у-у-у! {T}, подвывай!", "Awoo-oo! {T}, howl along!"],
    ia_bark: ["гавкає", "лает", "barks"],
    pet_ia_bark_1: ["Гав! Гав! {T}, ти хто такий?", "Гав! Гав! {T}, ты кто такой?", "Woof! Woof! {T}, who are you?"],
    ia_wave: ["махає", "машет", "waves"],
    pet_ia_wave_1: ["Привіт, {t}! Як справи?", "Привет, {t}! Как дела?", "Hi, {t}! How are you?"],
    ia_bow: ["уклін", "поклон", "bows"],
    pet_ia_bow_1: ["Шановний {t}, моє шанування.", "Уважаемый {t}, моё почтение.", "Dear {t}, my respects."],
    ia_curtsy: ["реверанс", "реверанс", "curtsies"],
    pet_ia_curtsy_1: ["Реверанс для тебе, {t}.", "Реверанс для тебя, {t}.", "A curtsy for you, {t}."],
    ia_blowkiss: ["повітряний поцілунок", "воздушный поцелуй", "blows a kiss"],
    pet_ia_blowkiss_1: ["Лови поцілунок, {t}! Чмок!", "Лови поцелуй, {t}! Чмок!", "Catch this kiss, {t}! Mwah!"],
    ia_shy: ["соромиться", "стесняется", "is shy"],
    pet_ia_shy_1: ["Ой… {T} на мене дивиться…", "Ой… {T} на меня смотрит…", "Oh… the {t} is looking at me…"],
    ia_heart: ["сердечка", "сердечки", "heart burst"],
    pet_ia_heart_1: ["Сердечка для тебе, {t}! ♥♥♥", "Сердечки для тебя, {t}! ♥♥♥", "Hearts for you, {t}! ♥♥♥"],
    ia_cheer: ["вболіває", "болеет", "cheers"],
    pet_ia_cheer_1: ["Вперед, {t}! Ти найкращий!", "Вперёд, {t}! Ты лучший!", "Go, {t}! You’re the best!"],
    ia_victory: ["перемога", "победа", "victory dance"],
    pet_ia_victory_1: ["Перемога! {T} підкорено!", "Победа! {T} покорён!", "Victory! The {t} is conquered!"],
    ia_jumpjoy: ["стрибає від радості", "прыгает от радости", "jumps for joy"],
    pet_ia_jumpjoy_1: ["Ура-ура! {T} — це щастя!", "Ура-ура! {T} — это счастье!", "Yay-yay! The {t} is pure joy!"],
    ia_proud: ["горда поза", "гордая поза", "proud pose"],
    pet_ia_proud_1: ["Сфотографуй нас: я і {t}. Я — головний.", "Сфоткай нас: я и {t}. Я — главный.", "Take a photo: me and the {t}. I’m the star."],
    ia_ignore: ["ігнорує", "игнорирует", "ignores"],
    pet_ia_ignore_1: ["{T}? Не знаю такого.", "{T}? Не знаю такого.", "{T}? Never heard of it."],
    ia_judge: ["осуджує", "осуждает", "judges"],
    pet_ia_judge_1: ["Хм. {T}. Я розчарований.", "Хм. {T}. Я разочарован.", "Hmm. The {t}. I’m disappointed."],
    ia_sideeye: ["косий погляд", "косой взгляд", "side-eyes"],
    pet_ia_sideeye_1: ["…{T} щось замишляє. Я бачу.", "…{T} что-то замышляет. Я вижу.", "…the {t} is plotting. I see it."],
    ia_pout: ["надувся", "надулся", "pouts"],
    pet_ia_pout_1: ["{T} мене образив. Ну й нехай.", "{T} меня обидел. Ну и пусть.", "The {t} hurt my feelings. Fine."],
    ia_sigh: ["зітхає", "вздыхает", "sighs"],
    pet_ia_sigh_1: ["Ех, {t}… якби ти був рибкою.", "Эх, {t}… если бы ты был рыбкой.", "Sigh, {t}… if only you were a fish."],
    ia_tantrum: ["істерика", "истерика", "tantrum"],
    pet_ia_tantrum_1: ["НЕ ПОДОБАЄТЬСЯ! {T} — геть!", "НЕ НРАВИТСЯ! {T} — прочь!", "DON’T LIKE IT! Away, {t}!"],
    ia_stomp: ["тупотить", "топает", "stomps"],
    pet_ia_stomp_1: ["Туп-туп! {T}, слухай мене!", "Топ-топ! {T}, слушай меня!", "Stomp-stomp! {T}, listen to me!"],
    ia_grumble: ["бурчить", "ворчит", "grumbles"],
    pet_ia_grumble_1: ["Бур-бур… {T} тут зайвий.", "Бур-бур… {T} тут лишний.", "Grumble… the {t} doesn’t belong here."],
    ia_puff: ["розпушився", "распушился", "puffs up"],
    pet_ia_puff_1: ["Я ВЕЛИКИЙ! {T}, бійся!", "Я БОЛЬШОЙ! {T}, бойся!", "I’M HUGE! Fear me, {t}!"],
    ia_shiver: ["тремтить", "дрожит", "shivers"],
    pet_ia_shiver_1: ["Брр… {T} холодний!", "Брр… {T} холодный!", "Brr… the {t} is cold!"],
    ia_hidepaws: ["ховається", "прячется", "hides"],
    pet_ia_hidepaws_1: ["Мене тут нема. {T}, не видай!", "Меня тут нет. {T}, не выдавай!", "I’m not here. {T}, don’t tell!"],
    ia_peekaboo: ["ку-ку", "ку-ку", "peekaboo"],
    pet_ia_peekaboo_1: ["Ку-ку! {T}, знайди мене!", "Ку-ку! {T}, найди меня!", "Peekaboo! {T}, find me!"],
    ia_sneak: ["крадеться", "крадётся", "sneaks"],
    pet_ia_sneak_1: ["Крадуся… {T} нічого не підозрює.", "Крадусь… {T} ничего не подозревает.", "Sneaking… the {t} suspects nothing."],
    ia_periscope: ["перископ", "перископ", "periscope"],
    pet_ia_periscope_1: ["Перископ угору! {T} під наглядом.", "Перископ вверх! {T} под наблюдением.", "Up periscope! The {t} is under watch."],
    ia_dream: ["бачить сон", "видит сон", "dreams"],
    pet_ia_dream_1: ["Сниться, що {t} — це рибка…", "Снится, что {t} — это рыбка…", "Dreaming the {t} is a fish…"],
    ia_purr: ["муркоче", "мурчит", "purrs"],
    pet_ia_purr_1: ["Мрррр… {T}, з тобою затишно.", "Мрррр… {T}, с тобой уютно.", "Purrrr… {T}, you’re cozy."],
    ia_dizzy: ["запаморочення", "головокружение", "gets dizzy"],
    pet_ia_dizzy_1: ["Ой, {t} крутиться… чи це я?", "Ой, {t} крутится… или это я?", "Whoa, the {t} is spinning… or is it me?"],
    ia_slip: ["посковзнувся", "поскользнулся", "slips"],
    pet_ia_slip_1: ["Ой! {T} слизький! Я так і хотів.", "Ой! {T} скользкий! Я так и хотел.", "Oops! The {t} is slippery! Meant to do that."],
    ia_tumble: ["кувирок", "кувырок", "tumbles"],
    pet_ia_tumble_1: ["Кувирк! {T}, оціни від 1 до 10.", "Кувырок! {T}, оцени от 1 до 10.", "Tumble! {T}, rate it 1 to 10."],
    tp_title: ["🐾 Тест-панель", "🐾 Тест-панель", "🐾 Test panel"],
    tp_hint: ["Гортай і тисни — питомець покаже. «—» згорнути.", "Листай и жми — питомец покажет. «—» свернуть.", "Scroll and tap — the pet performs it. “—” to collapse."],
    tp_tab_actions: ["Дії", "Действия", "Actions"],
    tp_tab_moves: ["Рухи", "Движения", "Moves"],
    tp_tab_events: ["Події", "События", "Events"],
    tp_tab_behaviors: ["Поведінки", "Поведения", "Behaviours"],
    tp_obj: ["Предмет (у дужках — скільки на екрані)", "Предмет (в скобках — сколько на экране)", "Object (on screen count)"],
    tp_acts: ["Дії: {n}", "Действия: {n}", "Actions: {n}"],
    tp_ev_return: ["Повернути вкрадене", "Вернуть украденное", "Return stolen items"],
    fm_spider: ["Я — павучок! Пускаю павутину!", "Я — паучок! Пускаю паутину!", "I'm a spider-pet! Thwip!"],
    fm_spider2: ["Вишу собі догори лапами 🕸", "Вишу себе вверх лапами 🕸", "Just hanging upside down 🕸"],
    fm_mission: ["Секретна місія: спуститися на тросі", "Секретная миссия: спуститься на тросе", "Secret mission: rope descent"],
    fm_batman: ["Я ніч. Я тінь. Я… котик у плащі.", "Я ночь. Я тень. Я… котик в плаще.", "I am the night. I am… a pet in a cape."],
    fm_superman: ["Це птах? Це літак? Це я!", "Это птица? Это самолёт? Это я!", "Is it a bird? A plane? It's me!"],
    fm_potter: ["Зараз начаклую попкорн!", "Сейчас наколдую попкорн!", "I'll conjure some popcorn!"],
    fm_starwars: ["Вжжж! Світловий меч!", "Вжжж! Световой меч!", "Vrrmm! Light saber!"],
    fm_thor: ["Мій молот! Бах!", "Мой молот! Бах!", "My hammer! Bonk!"],
    fm_ironman: ["Двигуни на повну!", "Двигатели на полную!", "Thrusters on full!"],
    fm_hulk: ["Пет… ЗЛИТЬСЯ!", "Пет… ЗЛИТСЯ!", "Pet… ANGRY!"],
    fm_captain: ["Ловіть щит!", "Ловите щит!", "Catch the shield!"],
    fm_frozen: ["Відпускаю все… і кружляю!", "Отпускаю всё… и кружусь!", "Letting it all go… and spinning!"],
    fm_lionking: ["Все, що освітлює сонце, — моє!", "Всё, что освещает солнце, — моё!", "Everything the light touches is mine!"],
    fm_titanic: ["Я король світу! Ну, цієї картки.", "Я король мира! Ну, этой карточки.", "I'm king of the world! Well, this card."],
    fm_jurassic: ["РРРАААР! Маленькі лапки, великий рик!", "РРРАААР! Маленькие лапки, большой рык!", "RAAAWR! Tiny arms, huge roar!"],
    fm_matrix: ["Ухиляюсь у сповільненій зйомці…", "Уклоняюсь в замедленной съёмке…", "Dodging in slow motion…"],
    fm_fast: ["Повний газ! Сім'я понад усе!", "Полный газ! Семья превыше всего!", "Full throttle! Family first!"],
    fm_pirates: ["Йо-хо-хо! Де мій ром… тобто молоко?", "Йо-хо-хо! Где мой ром… то есть молоко?", "Yo-ho-ho! Where is my… milk?"],
    fm_shrek: ["Це МОЄ болото!", "Это МОЁ болото!", "This is MY swamp!"],
    fm_ha: ["ха", "ха", "ha"],
    fm_joker: ["Чому такий серйозний? Хі-хі!", "Почему такой серьёзный? Хи-хи!", "Why so serious? Hee-hee!"],
    fm_kong: ["Я тут найбільший! Бум-бум!", "Я тут самый большой! Бум-бум!", "I'm the biggest here! Thump-thump!"],
    fm_minions: ["Ба-на-на! Бі-до!", "Ба-на-на! Би-до!", "Ba-na-na! Bee-do!"],
    fm_panda: ["Кунг-фу лапою! Хія!", "Кунг-фу лапой! Хия!", "Paw kung fu! Hi-yah!"],
    fm_ghost: ["Привид на картці! Ловлю!", "Привидение на карточке! Ловлю!", "A ghost on the card! Catching it!"],
    fm_terminator: ["Ще побачимось. Обов'язково.", "Ещё увидимся. Обязательно.", "See you again. Definitely."],
    fm_topgun: ["Мертва петля! Йухуу!", "Мёртвая петля! Юхуу!", "Loop-the-loop! Woohoo!"],
    fm_sherlock: ["Елементарно! Тут був попкорн.", "Элементарно! Здесь был попкорн.", "Elementary! Popcorn was here."],
    fm_dune: ["Ходжу без ритму, щоб не прийшов черв'як…", "Хожу без ритма, чтобы не пришёл червь…", "Walking without rhythm so the worm won't come…"],
    fm_stranger: ["Щось не так… світ догори дриґом!", "Что-то не так… мир вверх тормашками!", "Something is off… the world is upside down!"],
    fm_squid: ["Тихіше їдеш…", "Тише едешь…", "Red light, green light…"],
    fm_squid2: ["Я не рухався! Чесно!", "Я не двигался! Честно!", "I didn't move! Honest!"],
    fm_wednesday: ["Танцюю. Без жодної усмішки.", "Танцую. Без единой улыбки.", "Dancing. Without a single smile."],
    fm_witcher: ["Хм. Тут пахне монстром.", "Хм. Здесь пахнет монстром.", "Hmm. Smells like a monster."],
    fm_thrones: ["Сідаю на трон. Дракони, вогонь!", "Сажусь на трон. Драконы, огонь!", "Taking the throne. Dragons, fire!"],
    fm_avatar: ["Лечу над Пандорою!", "Лечу над Пандорой!", "Flying over Pandora!"],
    fm_pokemon: ["Пет, я обираю тебе! Бзз!", "Пет, я выбираю тебя! Бзз!", "Pet, I choose you! Bzzt!"],
    fm_deadpool: ["Привіт, четверта стіно! 👋", "Привет, четвёртая стена! 👋", "Hi, fourth wall! 👋"],
    fm_barbie: ["Усе рожеве! Усе прекрасне!", "Всё розовое! Всё прекрасно!", "Everything is pink! Everything is great!"],
    fm_toystory: ["Тсс… я просто іграшка!", "Тсс… я просто игрушка!", "Shh… I'm just a toy!"],
    fm_star: ["Червона доріжка! Фотографуйте!", "Красная дорожка! Фотографируйте!", "Red carpet! Take pictures!"],
    fm_crit_hi1: ["шедевр!", "шедевр!", "a masterpiece!"],
    fm_crit_hi2: ["дивимось!", "смотрим!", "let's watch!"],
    fm_crit_hi3: ["п'ять лапок з п'яти!", "пять лапок из пяти!", "five paws out of five!"],
    fm_crit_lo1: ["можна пропустити…", "можно пропустить…", "skippable…"],
    fm_crit_lo2: ["позіхаю…", "зеваю…", "yawn…"],
    fm_crit_lo3: ["ну таке…", "ну такое…", "meh…"],
    fm_spree: ["Зараз усе потрогаю!", "Сейчас всё потрогаю!", "I'll touch everything!"],
    fm_spree_end1: ["Усе потрогав!", "Всё потрогал!", "Touched it all!"],
    fm_spree_end2: ["Тут усе моє — я все позначив лапкою.", "Тут всё моё — я всё пометил лапкой.", "All mine now — I pawed everything."],
    fm_spree_end3: ["Перевірка завершена. Усе на місці!", "Проверка завершена. Всё на месте!", "Inspection done. All in place!"],
    tp_tab_films: ["Образи", "Образы", "Films"],
    tp_films: ["Образи фільмів: {n}", "Образы фильмов: {n}", "Film impressions: {n}"],
    tp_ev_star: ["Червона доріжка", "Красная дорожка", "Red carpet"],
    tp_ev_critic: ["Кінокритик", "Кинокритик", "Film critic"],
    tp_ev_spree: ["Трогає все підряд", "Трогает всё подряд", "Touches everything"],
    fmn_spider: ["Людина-павук", "Человек-паук", "Spider-Man"],
    fmn_mission: ["Місія нездійсненна", "Миссия невыполнима", "Mission: Impossible"],
    fmn_batman: ["Бетмен", "Бэтмен", "Batman"],
    fmn_superman: ["Супермен", "Супермен", "Superman"],
    fmn_potter: ["Гаррі Поттер", "Гарри Поттер", "Harry Potter"],
    fmn_starwars: ["Зоряні війни", "Звёздные войны", "Star Wars"],
    fmn_thor: ["Месники / Тор", "Мстители / Тор", "Avengers / Thor"],
    fmn_ironman: ["Залізна людина", "Железный человек", "Iron Man"],
    fmn_hulk: ["Халк", "Халк", "Hulk"],
    fmn_captain: ["Капітан Америка", "Капитан Америка", "Captain America"],
    fmn_frozen: ["Крижане серце", "Холодное сердце", "Frozen"],
    fmn_lionking: ["Король Лев", "Король Лев", "The Lion King"],
    fmn_titanic: ["Титанік", "Титаник", "Titanic"],
    fmn_jurassic: ["Парк юрського періоду", "Парк юрского периода", "Jurassic"],
    fmn_matrix: ["Матриця", "Матрица", "The Matrix"],
    fmn_fast: ["Форсаж", "Форсаж", "Fast & Furious"],
    fmn_pirates: ["Пірати Карибського моря", "Пираты Карибского моря", "Pirates of the Caribbean"],
    fmn_shrek: ["Шрек", "Шрек", "Shrek"],
    fmn_joker: ["Джокер", "Джокер", "Joker"],
    fmn_kong: ["Годзілла / Конг", "Годзилла / Конг", "Godzilla / Kong"],
    fmn_minions: ["Міньйони", "Миньоны", "Minions"],
    fmn_panda: ["Кунг-фу панда", "Кунг-фу панда", "Kung Fu Panda"],
    fmn_ghost: ["Мисливці на привидів", "Охотники за привидениями", "Ghostbusters"],
    fmn_terminator: ["Термінатор", "Терминатор", "Terminator"],
    fmn_topgun: ["Топ Ган", "Топ Ган", "Top Gun"],
    fmn_sherlock: ["Шерлок", "Шерлок", "Sherlock"],
    fmn_dune: ["Дюна", "Дюна", "Dune"],
    fmn_stranger: ["Дивні дива", "Очень странные дела", "Stranger Things"],
    fmn_squid: ["Гра в кальмара", "Игра в кальмара", "Squid Game"],
    fmn_wednesday: ["Венздей", "Уэнсдэй", "Wednesday"],
    fmn_witcher: ["Відьмак", "Ведьмак", "The Witcher"],
    fmn_thrones: ["Гра престолів", "Игра престолов", "Game of Thrones"],
    fmn_avatar: ["Аватар", "Аватар", "Avatar"],
    fmn_pokemon: ["Покемон", "Покемон", "Pokémon"],
    fmn_deadpool: ["Дедпул", "Дэдпул", "Deadpool"],
    fmn_barbie: ["Барбі", "Барби", "Barbie"],
    fmn_toystory: ["Історія іграшок", "История игрушек", "Toy Story"],
    tp_films_here: ["Зараз упізнано:", "Сейчас узнано:", "Recognised now:"],
    tp_films_none: ["нічого (відкрий картку фільму зі списку)", "ничего (открой карточку фильма из списка)", "nothing (open a film from the list)"],
    fe_go_menu: ["Зачекай, збігаю в меню!", "Подожди, сбегаю в меню!", "Wait, running to the menu!"],
    fe_go_head: ["Зараз щось принесу згори!", "Сейчас что-то принесу сверху!", "I'll fetch something from up top!"],
    fe_go_settings: ["Збігаю в налаштування…", "Сбегаю в настройки…", "Running to the settings…"],
    fe_go_film: ["Пам'ятаю одну кнопку з фільму!", "Помню одну кнопку с фильма!", "I remember a button from a film!"],
    fe_go_card: ["Принесу фільм з іншого розділу!", "Принесу фильм из другого раздела!", "I'll bring a film from another section!"],
    fe_back: ["Приніс тобі {n}!", "Принёс тебе {n}!", "Brought you {n}!"],
    fe_something: ["дещо", "кое-что", "something"],
    fe_hint: ["👆 Натисни", "👆 Нажми", "👆 Tap"],
    fe_used: ["Відкриваю!", "Открываю!", "Opening!"],
    fe_toy: ["Це тобі на згадку 🙂", "Это тебе на память 🙂", "A little keepsake 🙂"],
    fe_head_opensearch: ["пошук", "поиск", "search"],
    fe_head_opensettings: ["налаштування", "настройки", "settings"],
    fe_head_noticeicon: ["сповіщення", "уведомления", "notifications"],
    fe_head_openprofile: ["профіль", "профиль", "profile"],
    fe_head_openbroadcast: ["трансляцію", "трансляцию", "broadcast"],
    tp_fe_any: ["Принести щось", "Принести что-нибудь", "Fetch anything"],
    tp_fe_menu: ["Принести з меню", "Принести из меню", "Fetch from menu"],
    tp_fe_head: ["Принести кнопку згори", "Принести кнопку сверху", "Fetch a header button"],
    tp_fe_settings: ["Принести з налаштувань", "Принести из настроек", "Fetch from settings"],
    tp_fe_film: ["Принести кнопку фільму", "Принести кнопку фильма", "Fetch a film button"],
    tp_fe_card: ["Принести фільм з розділу", "Принести фильм из раздела", "Fetch a film from a section"],
    wx_now: ["Погода", "Погода", "Weather"],
    tp_wx: ["Погода", "Погода", "Weather"],
    set_weather: ["Справжня погода", "Настоящая погода", "Real weather"],
    set_weather_d: ["Дощ, сніг, туман на екрані й реакції улюбленця (Open-Meteo, потрібен інтернет)", "Дождь, снег, туман на экране и реакции питомца (Open-Meteo, нужен интернет)", "Rain, snow, fog on screen and pet reactions (Open-Meteo, needs internet)"],
    set_weather_city: ["Місто для погоди", "Город для погоды", "Weather city"],
    wx_rain: ["дощ", "дождь", "rain"],
    wx_drizzle: ["мряка", "морось", "drizzle"],
    wx_snow: ["сніг", "снег", "snow"],
    wx_fog: ["туман", "туман", "fog"],
    wx_storm: ["гроза", "гроза", "thunderstorm"],
    wx_wind: ["сильний вітер", "сильный ветер", "strong wind"],
    wx_hot: ["спека", "жара", "heat"],
    wx_cold: ["мороз", "мороз", "frost"],
    wx_clear: ["ясно", "ясно", "clear"],
    wx_cloudy: ["хмарно", "облачно", "cloudy"],
    wx_say_rain_1: ["де моя парасолька?", "где мой зонтик?", "where is my umbrella?"],
    wx_say_rain_2: ["калюжі! стрибаю!", "лужи! прыгаю!", "puddles! jumping!"],
    wx_say_drizzle_1: ["мрячить… бррр", "моросит… бррр", "drizzling… brrr"],
    wx_say_drizzle_2: ["краплі на носі", "капли на носу", "drops on my nose"],
    wx_say_snow_1: ["сніг! ліплю сніговика!", "снег! леплю снеговика!", "snow! making a snowman!"],
    wx_say_snow_2: ["холодно… де мій шарфик?", "холодно… где мой шарфик?", "cold… where is my scarf?"],
    wx_say_cold_1: ["лапки мерзнуть!", "лапки мёрзнут!", "my paws are freezing!"],
    wx_say_cold_2: ["шапку й шарф, негайно!", "шапку и шарф, срочно!", "hat and scarf, now!"],
    wx_say_fog_1: ["нічого не видно…", "ничего не видно…", "can't see a thing…"],
    wx_say_fog_2: ["де я? візьму ліхтарик", "где я? возьму фонарик", "where am I? torch time"],
    wx_say_storm_1: ["гроза! ховаюсь!", "гроза! прячусь!", "thunder! hiding!"],
    wx_say_storm_2: ["бабах! мамо…", "бабах! мама…", "kaboom! mommy…"],
    wx_say_wind_1: ["мене здуває!", "меня сдувает!", "I'm being blown away!"],
    wx_say_wind_2: ["тримаюсь за землю!", "держусь за землю!", "holding on!"],
    wx_say_hot_1: ["спекотно… морозиво!", "жарко… мороженое!", "so hot… ice cream!"],
    wx_say_hot_2: ["я тану…", "я таю…", "I'm melting…"],
    wx_say_clear_1: ["сонечко! гріюсь", "солнышко! греюсь", "sunshine! basking"],
    wx_say_clear_2: ["гарна погода!", "хорошая погода!", "lovely weather!"],
    wx_say_cloudy_1: ["хмаринки пливуть…", "облака плывут…", "clouds drifting by…"],
    wx_say_cloudy_2: ["сіренько сьогодні", "серенько сегодня", "grey today"],
    fit_section: ["Тренування", "Тренировки", "Training"],
    fit_str: ["Сила", "Сила", "Strength"],
    fit_sta: ["Витривалість", "Выносливость", "Stamina"],
    fit_agi: ["Спритність", "Ловкость", "Agility"],
    fit_hint: ["Тренування витрачають енергію й ситість. Чим більше сили — тим ширший і накачаніший улюбленець. Без тренувань понад 3 дні форма потроху спадає.", "Тренировки тратят энергию и сытость. Чем больше силы — тем шире и накачаннее питомец. Без тренировок дольше 3 дней форма понемногу уходит.", "Training costs energy and fullness. More strength makes the pet broader and buffer. After 3+ days without training, form slowly fades."],
    fit_do_lift: ["Штанга", "Штанга", "Barbell"],
    fit_do_run: ["Біг", "Бег", "Run"],
    fit_do_rope: ["Скакалка", "Скакалка", "Jump rope"],
    fit_do_box: ["Бокс", "Бокс", "Boxing"],
    fit_do_pushups: ["Віджимання", "Отжимания", "Push-ups"],
    fit_do_stretch: ["Розтяжка", "Растяжка", "Stretching"],
    fit_start_lift: ["качаємось!", "качаемся!", "pumping iron!"],
    fit_start_run: ["пробіжка!", "пробежка!", "running!"],
    fit_start_rope: ["скакалка!", "скакалка!", "skipping!"],
    fit_start_box: ["бокс! груша, тримайся!", "бокс! груша, держись!", "boxing! watch out, bag!"],
    fit_start_pushups: ["віджимання!", "отжимания!", "push-ups!"],
    fit_start_stretch: ["розтяжка…", "растяжка…", "stretching…"],
    fit_no_sleep: ["спить — не до тренувань", "спит — не до тренировок", "sleeping — no training"],
    fit_no_tired: ["надто втомився… спершу відпочити", "слишком устал… сначала отдохнуть", "too tired… rest first"],
    fit_no_hungry: ["голодний! спершу поїсти", "голодный! сначала поесть", "hungry! eat first"],
    fit_title_0: ["Пухнастик", "Пушистик", "Fluffball"],
    fit_title_1: ["Спортсмен-початківець", "Начинающий спортсмен", "Rookie athlete"],
    fit_title_2: ["Міцняк", "Крепыш", "Sturdy"],
    fit_title_3: ["Атлет", "Атлет", "Athlete"],
    fit_title_4: ["Качок", "Качок", "Bodybuilder"],
    fit_title_5: ["Чемпіон!", "Чемпион!", "Champion!"],
    fit_flex1: ["подивись на мої м'язи!", "посмотри на мои мышцы!", "check out my muscles!"],
    fit_flex2: ["сила!", "сила!", "power!"],
    fit_flex3: ["я накачаний!", "я накачанный!", "I'm ripped!"],
    wx_city_kyiv: ["Київ", "Киев", "Kyiv"],
    wx_city_kharkiv: ["Харків", "Харьков", "Kharkiv"],
    wx_city_odesa: ["Одеса", "Одесса", "Odesa"],
    wx_city_lviv: ["Львів", "Львов", "Lviv"],
    wx_city_dnipro: ["Дніпро", "Днепр", "Dnipro"],
    wx_city_zaporizhzhia: ["Запоріжжя", "Запорожье", "Zaporizhzhia"],
    wx_city_vinnytsia: ["Вінниця", "Винница", "Vinnytsia"],
    wx_city_poltava: ["Полтава", "Полтава", "Poltava"],
    wx_city_chernihiv: ["Чернігів", "Чернигов", "Chernihiv"],
    wx_city_sumy: ["Суми", "Сумы", "Sumy"],
    wx_city_zhytomyr: ["Житомир", "Житомир", "Zhytomyr"],
    wx_city_ivano: ["Івано-Франківськ", "Ивано-Франковск", "Ivano-Frankivsk"],
    wx_city_ternopil: ["Тернопіль", "Тернополь", "Ternopil"],
    wx_city_uzhhorod: ["Ужгород", "Ужгород", "Uzhhorod"],
    wx_city_lutsk: ["Луцьк", "Луцк", "Lutsk"],
    wx_city_rivne: ["Рівне", "Ровно", "Rivne"],
    wx_city_khmelnytskyi: ["Хмельницький", "Хмельницкий", "Khmelnytskyi"],
    wx_city_cherkasy: ["Черкаси", "Черкассы", "Cherkasy"],
    wx_city_kropyvnytskyi: ["Кропивницький", "Кропивницкий", "Kropyvnytskyi"],
    wx_city_mykolaiv: ["Миколаїв", "Николаев", "Mykolaiv"],
    wx_city_kherson: ["Херсон", "Херсон", "Kherson"],
    wx_city_chernivtsi: ["Чернівці", "Черновцы", "Chernivtsi"],
    wx_city_kryvyirih: ["Кривий Ріг", "Кривой Рог", "Kryvyi Rih"],
    wx_city_bilatserkva: ["Біла Церква", "Белая Церковь", "Bila Tserkva"],
    wx_city_warsaw: ["Варшава", "Варшава", "Warsaw"],
    wx_city_krakow: ["Краків", "Краков", "Kraków"],
    wx_city_berlin: ["Берлін", "Берлин", "Berlin"],
    wx_city_prague: ["Прага", "Прага", "Prague"],
    wx_city_london: ["Лондон", "Лондон", "London"],
    wx_city_newyork: ["Нью-Йорк", "Нью-Йорк", "New York"],
    wx_city_moscow: ["Москва", "Москва", "Moscow"],
    wx_city_minsk: ["Мінськ", "Минск", "Minsk"],
    wx_city_almaty: ["Алмати", "Алматы", "Almaty"],
    wx_city_tbilisi: ["Тбілісі", "Тбилиси", "Tbilisi"],
    wx_city_vilnius: ["Вільнюс", "Вильнюс", "Vilnius"],
    wx_city_riga: ["Рига", "Рига", "Riga"],
    pet_tab_sport: ["Спорт і погода", "Спорт и погода", "Sport & weather"],
    wx_loading: ["завантажую погоду… (потрібен інтернет)", "загружаю погоду… (нужен интернет)", "loading weather… (needs internet)"],
    wx_off: ["погоду вимкнено", "погода выключена", "weather is off"],
    wx_show: ["Як він реагує?", "Как он реагирует?", "How does it react?"],
    wx_turn_off: ["Вимкнути погоду", "Выключить погоду", "Turn weather off"],
    wx_turn_on: ["Увімкнути погоду", "Включить погоду", "Turn weather on"],
    gym_hint: ["Тисни ОК на пульті або клікай — кожне натискання = повтор. 10 повторів = підхід", "Жми ОК на пульте или кликай — каждое нажатие = повтор. 10 повторов = подход", "Press OK on the remote or click — each press = one rep. 10 reps = one set"],
    gym_on_screen: ["Тренуватися на головному екрані", "Тренироваться на главном экране", "Train on the main screen"],
    pet_house_return: ["повернути на місце", "вернуть на место", "put it back"],
    pet_m_menu_hi: ['Це моя кімната!', 'Это моя комната!', 'This is my room!'],
    pet_m_wardrobe: ['Що вдягнемо?', 'Что наденем?', 'What shall I wear?'],
    pet_m_feeding: ['Смаколик?', 'Вкусняшку?', 'A treat?'],
    pet_m_toys: ['Пограємо!', 'Поиграем!', 'Let’s play!'],
    pet_m_gifts: ['Це мені?', 'Это мне?', 'For me?'],
    pet_m_present: ['Це тобі!', 'Это тебе!', 'This is for you!'],
    pet_th_hungry: ['Хочу кіно… і їсти', 'Хочу кино… и кушать', 'I want a movie… and food'],
    pet_th_late: ['Вже пізно… спати?', 'Уже поздно… спать?', 'It’s late… bedtime?'],
    pet_th_morning: ['Доброго ранку!', 'Доброе утро!', 'Good morning!'],
    pet_th_pet_me: ['Погладь мене…', 'Погладь меня…', 'Pet me…'],
    pet_th_fav: ['Може, {g}?', 'Может, {g}?', 'Maybe some {g}?'],
    pet_th_play: ['Хочу гратися!', 'Хочу играть!', 'I wanna play!'],
    pet_th_bored: ['Нудно…', 'Скучно…', 'Bored…'],
    pet_th_what: ['Що дивитимемось?', 'Что будем смотреть?', 'What are we watching?'],
    pet_found: ['Знахідка', 'Находка', 'Found'],
    pet_renamed: ['Тепер улюбленця звуть {n}', 'Теперь питомца зовут {n}', 'Your pet is now called {n}'],
    pet_shown: ['Улюбленець знову з вами', 'Питомец снова с вами', 'Your pet is back'],
    pet_hidden: ['Улюбленця сховано', 'Питомец спрятан', 'Pet hidden'],
    pet_hide_30: ['На 30 хвилин', 'На 30 минут', 'For 30 minutes'],
    pet_hide_120: ['На 2 години', 'На 2 часа', 'For 2 hours'],
    pet_hide_off: ['Поки не ввімкну', 'Пока не включу', 'Until I turn it on'],
    pet_forgiven: ['Пробачив!', 'Простил!', 'Forgiven!'],
    pet_missed_you: ['Сумував!', 'Скучал!', 'Missed you!'],
    // Гардероб
    slot_skin: ['Скіни', 'Скины', 'Skins'],
    slot_hat: ['Шапки', 'Шапки', 'Hats'],
    slot_glasses: ['Окуляри', 'Очки', 'Glasses'],
    slot_clothes: ['Одяг', 'Одежда', 'Clothes'],
    slot_accessory: ['Аксесуари', 'Аксессуары', 'Accessories'],
    pet_collection_progress: ['Зібрано {a} з {b}', 'Собрано {a} из {b}', 'Collected {a} of {b}'],
    pet_wearing: ['Вдягнено', 'Надето', 'Wearing'],
    pet_nothing: ['нічого', 'ничего', 'nothing'],
    pet_undress: ['Зняти все', 'Снять всё', 'Remove all'],
    pet_locked_hint: ['Ще не отримано. Предмети випадають за перегляди, події та досягнення.', 'Ещё не получено. Предметы выпадают за просмотры, события и достижения.', 'Not unlocked yet. Items drop from views, events and achievements.'],
    pet_from_genre: ['жанр', 'жанр', 'genre'],
    // Коллекция
    pet_open_capsule: ['Відкрити капсулу ({n})', 'Открыть капсулу ({n})', 'Open capsule ({n})'],
    pet_collection_full: ['Колекція заповнена', 'Коллекция заполнена', 'Collection is full'],
    pet_new_pet: ['Новий улюбленець: {n} ({b})!', 'Новый питомец: {n} ({b})!', 'New pet: {n} ({b})!'],
    pet_capsule_hint: ['Нові улюбленці вилуплюються з капсул: за 5-й перегляд, потім кожні 10, а також за досягнення.', 'Новые питомцы вылупляются из капсул: за 5-й просмотр, затем каждые 10, а также за достижения.', 'New pets hatch from capsules: at the 5th view, then every 10 views, and from achievements.'],
    pet_companions: ['Компаньйони на екрані', 'Компаньоны на экране', 'Companions on screen'],
    pet_info: ['Докладніше', 'Подробнее', 'Details'],
    pet_make_active: ['Зробити активним', 'Сделать активным', 'Make active'],
    pet_gift_this: ['Подарувати', 'Подарить', 'Gift'],
    pet_now_active: ['Активний улюбленець: {n}', 'Активный питомец: {n}', 'Active pet: {n}'],
    // Кормление
    pet_feed_info: ['Головна їжа — перегляди. Улюбленець наїдається, коли ви справді дивитеся фільм чи серію в плеєрі Lampa (враховується лише реально відтворений час, перемотування не рахується). Повторний перегляд того самого не годує вдруге.', 'Главная еда — просмотры. Питомец наедается, когда вы действительно смотрите фильм или серию в плеере Lampa (учитывается только реально воспроизведённое время, перемотка не считается). Повторный просмотр того же не кормит второй раз.', 'Views are the main food. Your pet gets fed when you actually watch a movie or an episode in the Lampa player (only real playback time counts, seeking does not). Re-watching the same title does not feed twice.'],
    pet_kind_movie: ['Фільм (від 60 хв, переглянуто 40 хв або 60%)', 'Фильм (от 60 мин, просмотрено 40 мин или 60%)', 'Movie (60+ min, 40 min or 60% watched)'],
    pet_kind_episode: ['Серія (20–60 хв, 60%)', 'Серия (20–60 мин, 60%)', 'Episode (20–60 min, 60%)'],
    pet_kind_short: ['Коротке відео (5–20 хв, 70%)', 'Короткое видео (5–20 мин, 70%)', 'Short video (5–20 min, 70%)'],
    pet_treats: ['Смаколики', 'Угощения', 'Treats'],
    pet_no_treat: ['Цього смаколика немає', 'Этого угощения нет', 'You have none of this treat'],
    pet_fed_treat: ['{n} з’їв: {t}', '{n} съел: {t}', '{n} ate: {t}'],
    pet_no_treats_hint: ['Смаколики випадають за перегляди та досягнення.', 'Угощения выпадают за просмотры и достижения.', 'Treats drop from views and achievements.'],
    pet_feed_history: ['Історія харчування', 'История питания', 'Feeding history'],
    pet_feed_empty: ['Поки порожньо — подивіться щось разом!', 'Пока пусто — посмотрите что-нибудь вместе!', 'Empty so far — watch something together!'],
    pet_view: ['Перегляд', 'Просмотр', 'View'],
    pet_loot: ['Нагорода', 'Награда', 'Reward'],
    // Игрушки
    pet_toys_hint: ['Оберіть іграшку — улюбленець одразу почне гратися у вікні Lampa.', 'Выберите игрушку — питомец сразу начнёт играть в окне Lampa.', 'Pick a toy — your pet will start playing right away.'],
    pet_play_now: ['Грати', 'Играть', 'Play'],
    pet_playing: ['Граємося! Вийдіть із меню, щоб подивитися.', 'Играем! Выйдите из меню, чтобы посмотреть.', 'Playing! Leave the menu to watch.'],
    pet_play_together: ['Гра улюбленців разом', 'Игра питомцев вместе', 'Pets play together'],
    pet_trinkets: ['Знахідки', 'Находки', 'Found trinkets'],
    pet_trinkets_empty: ['Улюбленець ще нічого не приносив.', 'Питомец ещё ничего не приносил.', 'Your pet has not brought anything yet.'],
    // Статистика / достижения
    pet_stat_views: ['Переглядів', 'Просмотров', 'Views'],
    pet_stat_movies: ['Фільмів', 'Фильмов', 'Movies'],
    pet_stat_episodes: ['Серій', 'Серий', 'Episodes'],
    pet_stat_hours: ['Годин разом', 'Часов вместе', 'Hours together'],
    pet_stat_trailers: ['Трейлерів', 'Трейлеров', 'Trailers'],
    pet_stat_pets: ['Погладжувань', 'Поглаживаний', 'Pets'],
    pet_reward: ['Нагорода', 'Награда', 'Reward'],
    genre_action: ['Бойовик', 'Боевик', 'Action'],
    genre_comedy: ['Комедія', 'Комедия', 'Comedy'],
    genre_horror: ['Жахи', 'Ужасы', 'Horror'],
    genre_scifi: ['Фантастика', 'Фантастика', 'Sci-Fi'],
    genre_romance: ['Мелодрама', 'Мелодрама', 'Romance'],
    genre_family: ['Мультфільм', 'Мультфильм', 'Animation'],
    ach_first_view: ['Перший сеанс', 'Первый сеанс', 'First screening'],
    ach_first_view_d: ['Подивіться перший фільм чи серію', 'Посмотрите первый фильм или серию', 'Watch your first movie or episode'],
    ach_views_10: ['Кіноман', 'Киноман', 'Cinephile'],
    ach_views_10_d: ['10 переглядів', '10 просмотров', '10 views'],
    ach_views_50: ['Завсідник', 'Завсегдатай', 'Regular'],
    ach_views_50_d: ['50 переглядів', '50 просмотров', '50 views'],
    ach_views_100: ['Король кінозалу', 'Король кинозала', 'King of the cinema'],
    ach_views_100_d: ['100 переглядів', '100 просмотров', '100 views'],
    ach_movie_night: ['Кіновечір', 'Киновечер', 'Movie night'],
    ach_movie_night_d: ['Подивіться повнометражний фільм', 'Посмотрите полнометражный фильм', 'Watch a feature film'],
    ach_binge: ['Марафон', 'Марафон', 'Binge'],
    ach_binge_d: ['3 перегляди за день', '3 просмотра за день', '3 views in a day'],
    ach_night_owl: ['Нічна сова', 'Ночная сова', 'Night owl'],
    ach_night_owl_d: ['Перегляд після 23:00', 'Просмотр после 23:00', 'Watch after 11 PM'],
    ach_teen: ['Підріс', 'Подрос', 'Growing up'],
    ach_teen_d: ['Улюбленець став підлітком', 'Питомец стал подростком', 'A pet became a teen'],
    ach_adult: ['Дорослий', 'Взрослый', 'All grown up'],
    ach_adult_d: ['Улюбленець став дорослим', 'Питомец стал взрослым', 'A pet became an adult'],
    ach_level_10: ['Досвідчений', 'Опытный', 'Experienced'],
    ach_level_10_d: ['Досягніть 10 рівня', 'Достигните 10 уровня', 'Reach level 10'],
    ach_pets_10: ['Ніжність', 'Нежность', 'Tenderness'],
    ach_pets_10_d: ['Погладьте улюбленця 10 разів', 'Погладьте питомца 10 раз', 'Pet your pet 10 times'],
    ach_pets_100: ['Найкращий друг', 'Лучший друг', 'Best friend'],
    ach_pets_100_d: ['Погладьте 100 разів', 'Погладьте 100 раз', 'Pet 100 times'],
    ach_play_20: ['Граймо!', 'Играем!', 'Let’s play!'],
    ach_play_20_d: ['20 ігор з іграшками', '20 игр с игрушками', '20 toy games'],
    ach_feed_10: ['Шеф-кухар', 'Шеф-повар', 'Chef'],
    ach_feed_10_d: ['Пригостіть 10 смаколиками', 'Угостите 10 угощениями', 'Give 10 treats'],
    ach_wardrobe_10: ['Модник', 'Модник', 'Fashionista'],
    ach_wardrobe_10_d: ['Зберіть 10 предметів гардероба', 'Соберите 10 предметов гардероба', 'Collect 10 wardrobe items'],
    ach_legendary: ['Легенда', 'Легенда', 'Legend'],
    ach_legendary_d: ['Отримайте легендарний предмет', 'Получите легендарный предмет', 'Get a legendary item'],
    ach_collector_3: ['Зграя', 'Стая', 'The pack'],
    ach_collector_3_d: ['Майте 3 улюбленців', 'Имейте 3 питомцев', 'Have 3 pets'],
    ach_genre_action: ['Герой бойовиків', 'Герой боевиков', 'Action hero'],
    ach_genre_action_d: ['5 бойовиків', '5 боевиков', '5 action titles'],
    ach_genre_comedy: ['Весельчак', 'Весельчак', 'Joker'],
    ach_genre_comedy_d: ['5 комедій', '5 комедий', '5 comedies'],
    ach_genre_horror: ['Сміливець', 'Смельчак', 'Daredevil'],
    ach_genre_horror_d: ['5 жахів чи трилерів', '5 ужасов или триллеров', '5 horror/thriller titles'],
    ach_genre_scifi: ['Космонавт', 'Космонавт', 'Astronaut'],
    ach_genre_scifi_d: ['5 фантастичних фільмів', '5 фантастических фильмов', '5 sci-fi titles'],
    ach_genre_romance: ['Романтик', 'Романтик', 'Romantic'],
    ach_genre_romance_d: ['5 мелодрам чи драм', '5 мелодрам или драм', '5 romance/drama titles'],
    ach_trinkets: ['Скарбошукач', 'Кладоискатель', 'Treasure hunter'],
    ach_trinkets_d: ['Улюбленець приніс 10 знахідок', 'Питомец принёс 10 находок', 'Your pet brought 10 trinkets'],
    ach_trailers: ['Анонсник', 'Анонсер', 'Trailer fan'],
    ach_trailers_d: ['Подивіться 5 трейлерів', 'Посмотрите 5 трейлеров', 'Watch 5 trailers'],
    ach_friends: ['Нерозлийвода', 'Не разлей вода', 'Inseparable'],
    ach_friends_d: ['Дружба двох улюбленців досягла 50', 'Дружба двух питомцев достигла 50', 'Two pets reached friendship 50'],
    ach_gift: ['Щедра душа', 'Щедрая душа', 'Generous soul'],
    ach_gift_d: ['Надішліть або отримайте подарунок', 'Отправьте или получите подарок', 'Send or receive a gift'],
    // Подарки
    pet_gift_server_on: ['Сервер подарунків підключено: улюбленець передається одноразовим коротким кодом.', 'Сервер подарков подключён: питомец передаётся одноразовым коротким кодом.', 'Gift server connected: pets are sent with a one-time short code.'],
    pet_gift_server_off: ['Сервер подарунків не налаштовано. Доступний офлайн-код: улюбленець передається довгим кодом без сервера (одноразовість на різних пристроях не гарантується). Адресу сервера можна вказати в Налаштуваннях.', 'Сервер подарков не настроен. Доступен офлайн-код: питомец передаётся длинным кодом без сервера (одноразовость на разных устройствах не гарантируется). Адрес сервера можно указать в Настройках.', 'No gift server configured. Offline code is available: the pet is sent as a long code without a server (single use across devices is not guaranteed). Set a server address in Settings.'],
    pet_gift_send: ['Подарувати улюбленця', 'Подарить питомца', 'Gift a pet'],
    pet_gift_receive: ['Отримати подарунок', 'Получить подарок', 'Receive a gift'],
    pet_gift_enter_code: ['Код подарунка', 'Код подарка', 'Gift code'],
    pet_gift_refresh: ['Оновити статуси', 'Обновить статусы', 'Refresh statuses'],
    pet_gift_sent: ['Надіслані', 'Отправленные', 'Sent'],
    pet_gift_received: ['Отримані', 'Полученные', 'Received'],
    pet_gift_status_pending: ['очікує', 'ожидает', 'pending'],
    pet_gift_status_claimed: ['отримано', 'получен', 'claimed'],
    pet_gift_status_cancelled: ['скасовано', 'отменён', 'cancelled'],
    pet_gift_status_expired: ['термін минув', 'истёк', 'expired'],
    pet_gift_offline: ['офлайн-код', 'офлайн-код', 'offline code'],
    pet_gift_show_code: ['Показати код', 'Показать код', 'Show code'],
    pet_gift_cancel: ['Відкликати подарунок', 'Отозвать подарок', 'Cancel the gift'],
    pet_gift_cancelled: ['Подарунок відкликано, улюбленець повернувся', 'Подарок отозван, питомец вернулся', 'Gift cancelled, your pet is back'],
    pet_gift_last: ['Не можна подарувати єдиного улюбленця', 'Нельзя подарить единственного питомца', 'You cannot gift your only pet'],
    pet_gift_got: ['Новий улюбленець: {n}!', 'Новый питомец: {n}!', 'New pet: {n}!'],
    pet_gift_confirm: ['Подарувати {n}?', 'Подарить {n}?', 'Gift {n}?'],
    pet_gift_via_server: ['Так, створити код подарунка', 'Да, создать код подарка', 'Yes, create a gift code'],
    pet_gift_via_code: ['Так, створити офлайн-код', 'Да, создать офлайн-код', 'Yes, create an offline code'],
    pet_gift_offline_warn: ['Улюбленець зникне з вашої колекції', 'Питомец исчезнет из вашей коллекции', 'The pet will leave your collection'],
    pet_gift_code: ['Код подарунка', 'Код подарка', 'Gift code'],
    pet_gift_code_short: ['Передайте цей код другу: він вводить його в Lampa Pet → Подарунки → Отримати подарунок. Код одноразовий.', 'Передайте этот код другу: он вводит его в Lampa Pet → Подарки → Получить подарок. Код одноразовый.', 'Give this code to a friend: they enter it in Lampa Pet → Gifts → Receive. The code works once.'],
    pet_gift_code_long: ['Скопіюйте та передайте код другу (Lampa Pet → Подарунки → Отримати подарунок). Код без сервера, тому зберігайте його в таємниці.', 'Скопируйте и передайте код другу (Lampa Pet → Подарки → Получить подарок). Код без сервера, поэтому храните его в тайне.', 'Copy and send the code to a friend (Lampa Pet → Gifts → Receive). It is a serverless code — keep it private.'],
    pet_gift_how: ['Як це працює', 'Как это работает', 'How it works'],
    pet_gift_how_text: ['Подарунок передає «гени» улюбленця (зовнішність), ім’я, рівень і прогрес. Речі з гардероба залишаються у вас. Для надійної одноразової передачі між різними пристроями потрібен сервер подарунків (див. інструкцію плагіна).', 'Подарок передаёт «гены» питомца (внешность), имя, уровень и прогресс. Вещи из гардероба остаются у вас. Для надёжной одноразовой передачи между разными устройствами нужен сервер подарков (см. инструкцию плагина).', 'A gift transfers the pet’s genes (look), name, level and progress. Wardrobe items stay with you. Reliable one-time transfer between devices needs the gift server (see plugin docs).'],
    pet_gift_err_last: ['Не можна подарувати єдиного улюбленця', 'Нельзя подарить единственного питомца', 'You cannot gift your only pet'],
    pet_gift_err_used: ['Цей подарунок уже отримано на цьому пристрої', 'Этот подарок уже получен на этом устройстве', 'This gift was already received on this device'],
    pet_gift_err_own: ['Це ваш власний подарунок', 'Это ваш собственный подарок', 'This is your own gift'],
    pet_gift_err_full: ['Колекція заповнена (12)', 'Коллекция заполнена (12)', 'Collection is full (12)'],
    pet_gift_err_format: ['Невірний код', 'Неверный код', 'Invalid code'],
    pet_gift_err_checksum: ['Код пошкоджено', 'Код повреждён', 'The code is damaged'],
    pet_gift_err_network: ['Сервер подарунків недоступний', 'Сервер подарков недоступен', 'Gift server unreachable'],
    pet_gift_err_noserver: ['Сервер подарунків не налаштовано', 'Сервер подарков не настроен', 'Gift server is not configured'],
    pet_gift_err_not_found: ['Подарунок не знайдено', 'Подарок не найден', 'Gift not found'],
    pet_gift_err_claimed: ['Подарунок уже отримано', 'Подарок уже получен', 'Gift already claimed'],
    pet_gift_err_expired: ['Термін подарунка минув', 'Срок подарка истёк', 'Gift expired'],
    pet_gift_err_server: ['Помилка сервера', 'Ошибка сервера', 'Server error'],
    pet_gift_err_cancelled: ['Подарунок відкликано', 'Подарок отозван', 'Gift was cancelled'],
    pet_gift_err_forbidden: ['Немає доступу до цього подарунка', 'Нет доступа к этому подарку', 'No access to this gift'],
    pet_gift_err_bad_request: ['Сервер відхилив запит', 'Сервер отклонил запрос', 'Request rejected by server'],
    pet_gift_err_rate: ['Забагато запитів, спробуйте пізніше', 'Слишком много запросов, попробуйте позже', 'Too many requests, try later'],
    pet_cancel: ['Скасувати', 'Отмена', 'Cancel'],
    pet_copy: ['Копіювати', 'Копировать', 'Copy'],
    pet_copied: ['Скопійовано', 'Скопировано', 'Copied'],
    // Настройки
    pet_on: ['Увімк.', 'Вкл.', 'On'],
    pet_off: ['Вимк.', 'Выкл.', 'Off'],
    set_enabled: ['Улюбленець в інтерфейсі', 'Питомец в интерфейсе', 'Pet in the interface'],
    set_enabled_d: ['Показувати улюбленця поверх Lampa', 'Показывать питомца поверх Lampa', 'Show the pet on top of Lampa'],
    set_size: ['Розмір', 'Размер', 'Size'],
    set_size_small: ['Маленький', 'Маленький', 'Small'],
    set_size_large: ['Великий', 'Большой', 'Large'],
    set_auto: ['Авто', 'Авто', 'Auto'],
    set_fps: ['Частота анімації', 'Частота анимации', 'Animation rate'],
    set_fps_eco: ['12 (економ)', '12 (эконом)', '12 (eco)'],
    set_home: ['Де живе улюбленець', 'Где живёт питомец', 'Where the pet lives'],
    set_home_d: ['На банерах: стрибає по постерах, кнопках та іконках', 'На баннерах: прыгает по постерам, кнопкам и иконкам', 'On banners: hops across posters, buttons and icons'],
    set_home_banners: ['На банерах', 'На баннерах', 'On banners'],
    set_home_floor: ['Внизу екрана', 'Внизу экрана', 'At the bottom']
  }, _D["set_home_d"] = ['На банерах: стрибає по постерах, кнопках та іконках', 'На баннерах: прыгает по постерам, кнопкам и иконкам', 'On banners: hops across posters, buttons and icons'], _D["set_home_banners"] = ['На банерах', 'На баннерах', 'On banners'], _D["set_home_floor"] = ['Внизу екрана', 'Внизу экрана', 'At the bottom'], _D.set_fps_d = ['Менше — легше для слабких ТВ', 'Меньше — легче для слабых ТВ', 'Lower is lighter for weak TVs'], _D.set_sounds = ['Звуки улюбленця', 'Звуки питомца', 'Pet sounds'], _D.set_volume = ['Гучність', 'Громкость', 'Volume'], _D.set_mischief = ['Частота пустощів і подій', 'Частота шалостей и событий', 'Mischief & events'], _D.set_mischief_off = ['Вимкнено', 'Выключено', 'Off'], _D.set_mischief_rare = ['Рідко', 'Редко', 'Rare'], _D.set_mischief_normal = ['Звичайно', 'Обычно', 'Normal'], _D.set_mischief_often = ['Часто', 'Часто', 'Often'], _D.set_mischief_d = ['Як часто улюбленець пустує і влаштовує випадкові події', 'Как часто питомец шалит и устраивает случайные события', 'How often the pet makes mischief and random events'], _D.set_companions_d = ['Скільки ще улюбленців з колекції гуляє разом з активним', 'Сколько ещё питомцев из коллекции гуляет вместе с активным', 'How many other pets walk with the active one'], _D.set_trailer = ['Дивитися трейлери разом', 'Смотреть трейлеры вместе', 'Watch trailers together'], _D.set_trailer_d = ['Під час трейлера улюбленець сидить у кутку екрана', 'Во время трейлера питомец сидит в углу экрана', 'During trailers the pet sits in the corner'], _D.set_voice = ['Реакція на голос', 'Реакция на голос', 'React to voice'], _D.set_voice_d = ['Потрібен мікрофон. Аналізується лише гучність, нічого не записується', 'Нужен микрофон. Анализируется только громкость, ничего не записывается', 'Needs a microphone. Only loudness is analysed, nothing is recorded'], _D.set_voice_fail = ['Мікрофон недоступний', 'Микрофон недоступен', 'Microphone unavailable'], _D.set_pointer = ['Гладити кліком', 'Гладить кликом', 'Pet by click'], _D.set_pointer_d = ['Клік або дотик по улюбленцю (миша/сенсор)', 'Клик или касание по питомцу (мышь/сенсор)', 'Click or tap the pet (mouse/touch)'], _D.set_behavior = ['Поведінка', 'Поведение', 'Behaviour'], _D.set_roam = ['Гуляти екраном', 'Гулять по экрану', 'Roam the screen'], _D.set_climb = ['Залазити на постери та кнопки', 'Залезать на постеры и кнопки', 'Climb posters and buttons'], _D.set_scratch = ['Дряпати постери', 'Царапать постеры', 'Scratch posters'], _D.set_nudge = ['Штовхати картки', 'Толкать карточки', 'Nudge cards'], _D.set_titles = ['Гратися з назвами', 'Играть с названиями', 'Play with titles'], _D.set_genre = ['Реакція на жанри', 'Реакция на жанры', 'React to genres'], _D.set_sleep_d = ['Улюбленець спатиме вказаний час', 'Питомец будет спать указанное время', 'The pet will sleep for the chosen time'], _D.set_hide_d = ['Тимчасово прибрати улюбленця з екрана', 'Временно убрать питомца с экрана', 'Temporarily remove the pet from the screen'], _D.set_data = ['Дані', 'Данные', 'Data'], _D.set_gift_server = ['Сервер подарунків', 'Сервер подарков', 'Gift server'], _D.set_gift_server_d = ['Адреса сервера, напр. https://pets.example.com', 'Адрес сервера, напр. https://pets.example.com', 'Server address, e.g. https://pets.example.com'], _D.set_gift_server_ok = ['Сервер підключено', 'Сервер подключён', 'Server connected'], _D.set_gift_server_fail = ['Сервер не відповідає', 'Сервер не отвечает', 'Server does not respond'], _D.set_export = ['Резервна копія (експорт)', 'Резервная копия (экспорт)', 'Backup (export)'], _D.set_export_d = ['Збережіть цей текст — його можна імпортувати на іншому пристрої', 'Сохраните этот текст — его можно импортировать на другом устройстве', 'Keep this text — it can be imported on another device'], _D.set_import = ['Відновити з копії (імпорт)', 'Восстановить из копии (импорт)', 'Restore (import)'], _D.set_import_ok = ['Дані відновлено', 'Данные восстановлены', 'Data restored'], _D.set_import_fail = ['Не вдалося прочитати копію', 'Не удалось прочитать копию', 'Could not read the backup'], _D.set_reset = ['Почати спочатку', 'Начать заново', 'Start over'], _D.set_reset_d = ['Видалити всіх улюбленців і прогрес', 'Удалить всех питомцев и прогресс', 'Delete all pets and progress'], _D.set_reset_confirm = ['Видалити все без можливості відновлення?', 'Удалить всё без возможности восстановления?', 'Delete everything permanently?'], _D.set_reset_yes = ['Так, видалити', 'Да, удалить', 'Yes, delete'], _D.set_reset_done = ['Новий улюбленець уже чекає!', 'Новый питомец уже ждёт!', 'A new pet is waiting!'], _D.set_open_menu = ['Відкрити Lampa Pet', 'Открыть Lampa Pet', 'Open Lampa Pet'], _D.pet_unit_d = ['д', 'д', 'd'], _D.pet_unit_h = ['год', 'ч', 'h'], _D.pet_unit_m = ['хв', 'мин', 'min'], _D.pet_noty_view = ['{n} поїв завдяки перегляду: +{f}', '{n} поел благодаря просмотру: +{f}', '{n} ate thanks to your view: +{f}'], _D.pet_noty_dup = ['Цей перегляд уже зарахований', 'Этот просмотр уже засчитан', 'This view was already counted'], _D.pet_noty_achievement = ['Досягнення: {a}', 'Достижение: {a}', 'Achievement: {a}'], _D.pet_noty_grow = ['{n} подорослішав: {s}!', '{n} повзрослел: {s}!', '{n} grew up: {s}!'], _D.pet_noty_welcome = ['Знайомтеся: {n}! Ваш улюбленець тепер живе в Lampa.', 'Знакомьтесь: {n}! Ваш питомец теперь живёт в Lampa.', 'Meet {n}! Your pet now lives in Lampa.'], _D.pet_noty_recovered = ['Lampa Pet: дані відновлено з резервної копії', 'Lampa Pet: данные восстановлены из резервной копии', 'Lampa Pet: data restored from backup'], _D.pet_quick = ['Улюбленець', 'Питомец', 'Pet'], _D.hat_cap = ['Кепка', 'Кепка', 'Cap'], _D.hat_beanie = ['Шапка з помпоном', 'Шапка с помпоном', 'Beanie'], _D.hat_bow = ['Бантик', 'Бантик', 'Bow'], _D.hat_flower = ['Квіточка', 'Цветочек', 'Flower'], _D.hat_party = ['Святковий ковпак', 'Праздничный колпак', 'Party hat'], _D.hat_chef = ['Ковпак кухаря', 'Колпак повара', 'Chef hat'], _D.hat_santa = ['Шапка Санти', 'Шапка Санты', 'Santa hat'], _D.hat_cowboy = ['Ковбойський капелюх', 'Ковбойская шляпа', 'Cowboy hat'], _D.hat_top = ['Циліндр', 'Цилиндр', 'Top hat'], _D.hat_wizard = ['Капелюх чарівника', 'Шляпа волшебника', 'Wizard hat'], _D.hat_viking = ['Шолом вікінга', 'Шлем викинга', 'Viking helmet'], _D.hat_headband = ['Бойова пов’язка', 'Боевая повязка', 'Headband'], _D.hat_space = ['Космічний шолом', 'Космический шлем', 'Space helmet'], _D.hat_horns = ['Ріжки', 'Рожки', 'Horns'], _D.hat_crown = ['Корона', 'Корона', 'Crown'], _D.hat_halo = ['Німб', 'Нимб', 'Halo'], _D.gl_round = ['Круглі окуляри', 'Круглые очки', 'Round glasses'], _D.gl_sun = ['Сонцезахисні окуляри', 'Солнечные очки', 'Sunglasses'], _D.gl_heart = ['Окуляри-сердечка', 'Очки-сердечки', 'Heart glasses'], _D.gl_3d = ['3D-окуляри', '3D-очки', '3D glasses'], _D.gl_ski = ['Гірськолижна маска', 'Горнолыжная маска', 'Ski goggles'], _D.gl_monocle = ['Монокль', 'Монокль', 'Monocle'], _D.gl_visor = ['Кібер-візор', 'Кибер-визор', 'Cyber visor'], _D.gl_pixel = ['Піксельні окуляри', 'Пиксельные очки', 'Pixel shades'], _D.cl_scarf = ['Шарф', 'Шарф', 'Scarf'], _D.cl_bandana = ['Бандана', 'Бандана', 'Bandana'], _D.cl_sweater = ['Светр', 'Свитер', 'Sweater'], _D.cl_hoodie = ['Худі', 'Худи', 'Hoodie'], _D.cl_tie = ['Краватка', 'Галстук', 'Tie'], _D.cl_raincoat = ['Дощовик', 'Дождевик', 'Raincoat'], _D.cl_cape = ['Плащ героя', 'Плащ героя', 'Hero cape'], _D.cl_tuxedo = ['Смокінг', 'Смокинг', 'Tuxedo'], _D.cl_spacesuit = ['Скафандр', 'Скафандр', 'Spacesuit'], _D.cl_ghost = ['Костюм привида', 'Костюм привидения', 'Ghost costume'], _D.cl_armor = ['Лицарські обладунки', 'Рыцарские доспехи', 'Knight armor'], _D.ac_bell = ['Нашийник з дзвіночком', 'Ошейник с колокольчиком', 'Bell collar'], _D.ac_bowtie = ['Метелик', 'Бабочка', 'Bow tie'], _D.ac_headphones = ['Навушники', 'Наушники', 'Headphones'], _D.ac_backpack = ['Рюкзак', 'Рюкзак', 'Backpack'], _D.ac_rose = ['Троянда', 'Роза', 'Rose'], _D.ac_medal = ['Медаль', 'Медаль', 'Medal'], _D.ac_blaster = ['Іграшковий бластер', 'Игрушечный бластер', 'Toy blaster'], _D.ac_raygun = ['Променева пушка', 'Лучевая пушка', 'Ray gun'], _D.ac_bat_wings = ['Крила кажана', 'Крылья летучей мыши', 'Bat wings'], _D.ac_angel_wings = ['Крила янгола', 'Крылья ангела', 'Angel wings'], _D.sk_ash = ['Попелястий', 'Пепельный', 'Ash'], _D.sk_ginger = ['Імбирний', 'Имбирный', 'Ginger'], _D.sk_snow = ['Сніжний', 'Снежный', 'Snow'], _D.sk_cocoa = ['Какао', 'Какао', 'Cocoa'], _D.sk_candy = ['Цукерковий', 'Конфетный', 'Candy'], _D.sk_ice = ['Крижаний', 'Ледяной', 'Ice'], _D.sk_neon = ['Неон', 'Неон', 'Neon'], _D.sk_retro = ['Ретро-консоль', 'Ретро-консоль', 'Retro console'], _D.sk_shadow = ['Тінь', 'Тень', 'Shadow'], _D.sk_golden = ['Золотий', 'Золотой', 'Golden'], _D.sk_ghost = ['Примарний', 'Призрачный', 'Ghostly'], _D.sk_lava = ['Лавовий', 'Лавовый', 'Lava'], _D.sk_galaxy = ['Галактика', 'Галактика', 'Galaxy'], _D.sk_rainbow = ['Веселка', 'Радуга', 'Rainbow'], _D.toy_ball = ['М’ячик', 'Мячик', 'Ball'], _D.toy_yarn = ['Клубок', 'Клубок', 'Yarn'], _D.toy_bone = ['Кісточка', 'Косточка', 'Bone'], _D.toy_mouse = ['Мишка', 'Мышка', 'Toy mouse'], _D.toy_frisbee = ['Фрісбі', 'Фрисби', 'Frisbee'], _D.toy_feather = ['Пір’їнка', 'Пёрышко', 'Feather'], _D.toy_duck = ['Гумова качечка', 'Резиновая уточка', 'Rubber duck'], _D.toy_laser = ['Лазерна указка', 'Лазерная указка', 'Laser pointer'], _D.toy_robot = ['Робомишка', 'Робомышь', 'Robo mouse'], _D.toy_golden_ball = ['Золотий м’ячик', 'Золотой мячик', 'Golden ball'], _D.tr_kibble = ['Корм', 'Корм', 'Kibble'], _D.tr_fish = ['Рибка', 'Рыбка', 'Fish'], _D.tr_bone = ['Кісточка', 'Косточка', 'Bone treat'], _D.tr_milk = ['Молоко', 'Молоко', 'Milk'], _D.tr_cookie = ['Печиво', 'Печенье', 'Cookie'], _D.tr_sushi = ['Суші', 'Суши', 'Sushi'], _D.tr_steak = ['Стейк', 'Стейк', 'Steak'], _D.tr_cake = ['Тортик', 'Тортик', 'Cake'], _D.tr_golden_fish = ['Золота рибка', 'Золотая рыбка', 'Golden fish'], _D.trinket_sock = ['Шкарпетка', 'Носок', 'Sock'], _D.trinket_leaf = ['Листочок', 'Листочек', 'Leaf'], _D.trinket_coin = ['Монетка', 'Монетка', 'Coin'], _D.trinket_button = ['Ґудзик', 'Пуговица', 'Button'], _D.trinket_popcorn = ['Попкорн', 'Попкорн', 'Popcorn'], _D.trinket_remote = ['Пульт', 'Пульт', 'Remote'], _D.trinket_ticket = ['Квиток у кіно', 'Билет в кино', 'Cinema ticket'], _D.trinket_star = ['Зірочка', 'Звёздочка', 'Star'], _D.capsule = ['Капсула улюбленця', 'Капсула питомца', 'Pet capsule'], _D);
  function langIndex() {
    var code = 'ru';
    try {
      if (window.Lampa && Lampa.Storage) code = Lampa.Storage.get('language', 'ru') || 'ru';
    } catch (e) {}
    if (code === 'uk' || code === 'ua') return 0;
    if (code === 'ru' || code === 'be') return 1;
    return 2;
  }
  var idx = null;
  function t(key) {
    if (idx === null) idx = langIndex();
    var v = D[key];
    if (!v) return key;
    return v[idx] || v[1] || key;
  }
  function itemName(id) {
    return D[id] ? t(id) : id;
  }
  function itemDesc(it) {
    if (!it) return '';
    return t('slot_' + it.slot) + ' · ' + t('pet_rarity_' + it.rarity) + (it.genre ? ' · ' + t('pet_from_genre') + ': ' + t('genre_' + it.genre) : '');
  }
  function has$2(key) {
    return !!D[key];
  }

  // Для подписи в настройках Lampa (Lang.add) — регистрируем ключи, чтобы Lampa.Lang.translate тоже их знала
  function registerLampa() {
    try {
      if (!window.Lampa || !Lampa.Lang || !Lampa.Lang.add) return;
      var add = {};
      var keys = ['pet_menu_title', 'pet_menu_descr', 'set_enabled', 'set_enabled_d', 'set_open_menu'];
      for (var i = 0; i < keys.length; i++) add[keys[i]] = {
        uk: D[keys[i]][0],
        ru: D[keys[i]][1],
        en: D[keys[i]][2]
      };
      Lampa.Lang.add(add);
    } catch (e) {}
  }

  // Домик питомца: сюда он утаскивает кнопки, иконки и постеры.
  // Утащенный элемент Lampa полностью скрывается (visibility: hidden — место в раскладке остаётся,
  // навигация Lampa не ломается). Вернуть всё можно кнопкой «Вернуть вещи» (быстрое меню питомца,
  // меню плагина, настройки Lampa). Для безопасности вещь возвращается сама:
  //  - если на неё переходит фокус пульта (пользователь хочет её нажать);
  //  - через MAX_MS после кражи;
  //  - если плагин выключают или прячут питомца.

  var MAX_ITEMS = 5;
  var MAX_MS = 4 * 60 * 1000;
  var items = []; // { el, ts, label }
  var house = null;
  var badge = null;
  var listeners = [];
  var houseWanted = false;
  function emit() {
    updateHouse();
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](items.length);
      } catch (e) {}
    }
  }

  // Домик рисуется маленьким пиксельным SVG в углу слоя питомца
  function houseSVG() {
    var R = function R(x, y, w, h, c) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>';
    };
    var s = '';
    // крыша
    for (var i = 0; i < 6; i++) s += R(8 - i, 1 + i, 2 + i * 2, 1, i % 2 ? '#c2452f' : '#d9573c');
    s += R(1, 7, 16, 1, '#8e2f22');
    // стены
    s += R(2, 8, 14, 9, '#e8c48a') + R(2, 16, 14, 1, '#b98f58');
    // доски
    s += R(2, 11, 14, 1, '#d8b077') + R(2, 14, 14, 1, '#d8b077');
    // круглый вход
    s += R(7, 11, 4, 6, '#2a1d17') + R(8, 10, 2, 1, '#2a1d17');
    // табличка
    s += R(12, 9, 3, 2, '#7a5634');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="100%" height="100%" shape-rendering="crispEdges">' + s + '</svg>';
  }
  function init$1(layer) {
    house = document.createElement('div');
    house.className = 'lpet-house';
    house.innerHTML = houseSVG();
    badge = document.createElement('div');
    badge.className = 'lpet-house__badge';
    house.appendChild(badge);
    layer.appendChild(house);
    updateHouse();
    setInterval(watch, 500);
    bus.on('visibility', function () {
      if (isHidden()) returnAll();
    });
    bus.on('settings', function (d) {
      if (d.name === 'enabled' && !d.value) returnAll();
      if (d.name === 'mischief' && d.value === 'off') returnAll();
    });
  }
  function setScale(ps) {
    if (!house) return;
    var w = Math.round(18 * Math.max(2, ps * 0.9));
    house.style.width = w + 'px';
    house.style.height = w + 'px';
  }

  // Иконка Lampa Pet в шапке — это и есть домик питомца
  function headIcon() {
    var el = document.querySelector('.head .lpet-head-icon');
    if (!el) return null;
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4 || r.bottom < 0) return null;
    var cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return null;
    return {
      el: el,
      rect: r
    };
  }

  // Где домик. head: true — вход в иконку Lampa Pet в шапке; иначе домик в углу
  function spot() {
    var hi = headIcon();
    if (hi) return {
      x: hi.rect.left + hi.rect.width / 2,
      y: hi.rect.top + hi.rect.height / 2,
      w: hi.rect.width,
      head: true,
      el: hi.el,
      rect: hi.rect
    };
    var r = house ? house.getBoundingClientRect() : null;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    if (!r || !r.width) return {
      x: vw - 60,
      y: vh - 20,
      w: 40
    };
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height * 0.75,
      w: r.width,
      left: r.left
    };
  }

  // Показывать домик, даже если он пуст (питомец как раз несёт туда добычу)
  var wantTimer = null;
  function want(on) {
    houseWanted = !!on;
    clearTimeout(wantTimer);
    if (on) wantTimer = setTimeout(function () {
      houseWanted = false;
      updateHouse();
    }, 25000);
    updateHouse();
  }
  var headBadge = null;
  function updateHouse() {
    if (!house) return;
    var hi = headIcon();
    house.style.display = !hi && (items.length || houseWanted) ? '' : 'none';
    badge.textContent = items.length ? String(items.length) : '';
    badge.style.display = items.length ? '' : 'none';
    // счётчик вещей на иконке Lampa Pet в шапке
    if (hi) {
      if (!headBadge || headBadge.parentNode !== hi.el) {
        if (headBadge && headBadge.parentNode) headBadge.parentNode.removeChild(headBadge);
        headBadge = document.createElement('div');
        headBadge.className = 'lpet-head-badge';
        hi.el.appendChild(headBadge);
      }
      headBadge.textContent = items.length ? String(items.length) : '';
      headBadge.style.display = items.length ? '' : 'none';
    }
  }

  // Подпись вещи для списка в меню
  function labelOf(el) {
    var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (el.tagName === 'IMG') {
      var card = el.closest ? el.closest('.card') : null;
      var tt = card ? card.querySelector('.card__title') : null;
      return {
        kind: 'poster',
        text: tt ? tt.textContent.trim() : ''
      };
    }
    if (el.closest && el.closest('.head')) return {
      kind: 'icon',
      text: el.getAttribute('title') || ''
    };
    return {
      kind: 'button',
      text: txt.slice(0, 40)
    };
  }
  function list$1() {
    return items.map(function (it, i) {
      return {
        i: i,
        kind: it.label.kind,
        text: it.label.text,
        ts: it.ts
      };
    });
  }

  // Копия вещи для витрины домика в меню: постер — картинкой, кнопка/иконка — клоном без фокуса
  function preview(i) {
    var it = items[i];
    if (!it || !it.el) return null;
    var el = it.el;
    if (el.tagName === 'IMG') {
      var img = document.createElement('img');
      img.src = el.currentSrc || el.src;
      img.className = 'lpet-shelf__img';
      return img;
    }
    var c = el.cloneNode(true);
    c.removeAttribute && c.removeAttribute('id');
    ['selector', 'focus', 'lpet-stolen', 'lpet-wobble', 'lpet-shake', 'hide'].forEach(function (k) {
      c.classList && c.classList.remove(k);
    });
    var all = c.querySelectorAll ? c.querySelectorAll('.selector, .focus') : [];
    for (var j = 0; j < all.length; j++) {
      all[j].classList.remove('selector');
      all[j].classList.remove('focus');
    }
    c.style.margin = '0';
    c.style.position = 'static';
    return c;
  }
  function countReturn() {
    try {
      var st = get().stats;
      st.returned = (st.returned || 0) + 1;
      save();
    } catch (e) {}
  }
  function returnOne$1(i) {
    var it = items[i];
    if (!it) return false;
    countReturn();
    items.splice(i, 1);
    restore(it, true);
    emit();
    return true;
  }
  function full() {
    return items.length >= MAX_ITEMS;
  }
  function count$3() {
    return items.length;
  }
  function has$1(el) {
    for (var i = 0; i < items.length; i++) if (items[i].el === el) return true;
    return false;
  }

  // Свою иконку плагина и пункт меню плагина не забираем навсегда: иначе не открыть меню, чтобы вернуть вещи
  function canStash(el) {
    if (!el || !el.classList || full() || has$1(el)) return false;
    if (el.classList.contains('lpet-head-icon') || el.classList.contains('lpet-menu-icon')) return false;
    if (el.classList.contains('focus')) return false;
    if (el.closest && el.closest('.lpet-menu')) return false;
    return true;
  }
  function add(el) {
    if (!canStash(el)) return false;
    var lb = labelOf(el);
    el.classList.add('lpet-stolen');
    items.push({
      el: el,
      ts: now(),
      label: lb
    });
    try {
      var st = get().stats;
      st.stolen = (st.stolen || 0) + 1;
      save();
    } catch (e) {}
    emit();
    return true;
  }
  function restore(it, fly) {
    var el = it.el;
    if (!el || !el.classList) return;
    if (fly && document.body.contains(el)) flyBack(el);else el.classList.remove('lpet-stolen');
  }

  // Вещь «вылетает» из домика и встаёт на место
  function flyBack(el) {
    var r = el.getBoundingClientRect();
    var from = spot();
    if (!r.width || !r.height || !house || !house.parentNode) {
      el.classList.remove('lpet-stolen');
      return;
    }
    var copy = el.cloneNode(true);
    copy.removeAttribute && copy.removeAttribute('id');
    if (copy.classList) {
      copy.classList.remove('selector');
      copy.classList.remove('focus');
      copy.classList.remove('lpet-stolen');
    }
    var wrap = document.createElement('div');
    wrap.className = 'lpet-carry lpet-carry--return';
    wrap.style.width = Math.ceil(r.width) + 'px';
    wrap.style.height = Math.ceil(r.height) + 'px';
    copy.style.margin = '0';
    wrap.appendChild(copy);
    var tr0 = 'translate(' + Math.round(from.x - r.width / 2) + 'px,' + Math.round(from.y - r.height / 2) + 'px) scale(0.2)';
    wrap.style.transform = tr0;
    wrap.style.webkitTransform = tr0;
    house.parentNode.appendChild(wrap);
    setTimeout(function () {
      var tr = 'translate(' + Math.round(r.left) + 'px,' + Math.round(r.top) + 'px) scale(1)';
      wrap.style.transform = tr;
      wrap.style.webkitTransform = tr;
    }, 30);
    setTimeout(function () {
      el.classList.remove('lpet-stolen');
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, 520);
  }
  function returnAll(fly) {
    var list = items;
    items = [];
    for (var i = 0; i < list.length; i++) {
      (function (it, d) {
        if (fly) setTimeout(function () {
          restore(it, true);
        }, d);else restore(it, false);
      })(list[i], i * 180);
    }
    emit();
    return list.length;
  }
  function watch() {
    if (!items.length) return;
    var t = now();
    var changed = false;
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      var gone = !it.el || !document.body.contains(it.el);
      // пользователь перешёл на скрытую кнопку — сразу отдаём (навигация важнее шалости)
      var focused = it.el && it.el.classList && it.el.classList.contains('focus');
      if (gone || focused || t - it.ts > MAX_MS) {
        items.splice(i, 1);
        if (!gone) restore(it, !focused);
        changed = true;
      }
    }
    if (changed) emit();
  }

  // Библиотека поведений. Каждое поведение:
  //   weight(c) — желание выполнить его сейчас (0 — невозможно), c — контекст (эмоции, черты, жанр, настройки)
  //   build(a, c) — сценарий (массив шагов для Actor.run) или null
  // Новые поведения можно добавить через registerBehavior() (в т.ч. из других плагинов).

  var BEHAVIORS = {};
  function registerBehavior(id, def) {
    def.id = id;
    BEHAVIORS[id] = def;
  }

  // ---------- Помощники ----------

  function vw$4() {
    return viewport().w;
  }

  // ---------- «Дом» на баннерах ----------
  // В режиме «баннеры» (по умолчанию) питомец живёт на верхних кромках постеров и кнопок:
  // перемещается прыжками с баннера на баннер (иногда перепрыгивая через один), а пол внизу
  // экрана используется только там, где баннеров нет (настройки, пустые экраны).

  function homeOn() {
    var s = settings();
    return s.home !== 'floor' && s.allowClimb !== false;
  }
  var HOME_KINDS = {
    card: 1,
    button: 1,
    title: 1
  };
  function onHome(a) {
    return !!(a.anchor && HOME_KINDS[a.anchor.kind]);
  }

  // Все места, где можно сидеть: постеры (кроме выбранного пользователем) и кнопки
  // Зона, где верх баннера достаточно виден, чтобы на нём жить (не у самого края экрана)
  function inZone(r) {
    var vh = window.innerHeight || 720;
    var vw = window.innerWidth || 1280;
    return r && r.top > vh * 0.1 && r.top < vh * 0.74 && r.left > -r.width * 0.3 && r.right < vw + r.width * 0.3;
  }
  function perches() {
    var sc = scan$1();
    var list = [];
    var i;
    for (i = 0; i < sc.cards.length; i++) {
      var cd = sc.cards[i];
      if (cd.focus || !inZone(cd.rect)) continue;
      list.push({
        el: cd.view,
        rect: cd.rect,
        kind: 'card'
      });
    }
    for (i = 0; i < sc.buttons.length; i++) {
      if (sc.buttons[i].focus || !inZone(sc.buttons[i].rect)) continue;
      list.push({
        el: sc.buttons[i].el,
        rect: sc.buttons[i].rect,
        kind: 'button'
      });
    }
    // открыто меню плагина — сидит на вкладках, плитках и кнопках меню
    var menu = document.querySelector('.activity--active .lpet-menu');
    if (menu) {
      var ms = menu.querySelectorAll('.selector');
      for (i = 0; i < ms.length && list.length < 40; i++) {
        var mr = rectOf(ms[i]);
        if (!mr || mr.width < 40 || !inZone(mr) || ms[i].classList.contains('focus')) continue;
        list.push({
          el: ms[i],
          rect: mr,
          kind: 'button'
        });
      }
    }
    // открыта карточка фильма — постер тоже место
    var poster = document.querySelector('.activity--active .full-start-new__poster, .activity--active .full-start__poster');
    if (poster) {
      var pr = rectOf(poster);
      if (pr && inZone(pr) && pr.width > 40) list.push({
        el: poster,
        rect: pr,
        kind: 'card'
      });
    }
    return list;
  }
  function pcx(p) {
    return p.rect.left + p.rect.width / 2;
  }
  function nearestPerch(list, x, y, exceptEl) {
    var best = null;
    var bs = Infinity;
    for (var i = 0; i < list.length; i++) {
      if (list[i].el === exceptEl) continue;
      var sc = Math.abs(pcx(list[i]) - x) + Math.abs(list[i].rect.top - y) * 1.5;
      if (sc < bs) {
        bs = sc;
        best = list[i];
      }
    }
    return best;
  }
  function perchTarget(p, x) {
    var w = p.rect.width;
    var relX = w < 70 ? w / 2 : clamp(x - p.rect.left, w * 0.2, w * 0.8);
    return {
      x: p.rect.left + relX,
      y: p.rect.top,
      el: p.el,
      relX: relX,
      dy: 0,
      kind: p.kind
    };
  }

  // Куда приземлиться рядом с X: ближайший баннер (в режиме «баннеры») или пол
  function floorTarget(x, a) {
    if (homeOn()) {
      var list = perches();
      var p = nearestPerch(list, x, a ? a.y : viewport().h * 0.5);
      if (p) return perchTarget(p, x);
    }
    return {
      x: x,
      y: floorY()
    };
  }

  // Вернуться на «базовую» поверхность (баннер или пол)
  function descend(a, x) {
    if (homeOn()) {
      if (onHome(a)) return [];
      if (!a.anchor && a.surface !== 'air' && !perches().length) return [];
      var hx = x != null ? x : a.x;
      return [{
        anim: 'crouch',
        dur: 160
      }, {
        jump: function jump(b) {
          return floorTarget(hx, b);
        }
      }];
    }
    if (!a.anchor && a.surface !== 'air') return [];
    var tx = x != null ? x : clamp(a.x + rand(-80, 80), 40, vw$4() - 40);
    return [{
      anim: 'crouch',
      dur: 160
    }, {
      jump: function jump() {
        return floorTarget(tx);
      }
    }];
  }

  // Следующий прыжок по пути к X: соседний баннер в том же ряду (иногда через один),
  // а если цель в другом ряду — прыжок прямо на неё. null — уже на месте.
  function nextHop(b, x) {
    var list = perches();
    if (!list.length) return null;
    var cur = b.anchor ? b.anchor.el : null;
    var goal = nearestPerch(list, x, b.y);
    if (!goal || goal.el === cur) return null;
    var next = goal;
    if (cur && Math.abs(goal.rect.top - b.y) < 40) {
      var dir = pcx(goal) > b.x ? 1 : -1;
      var ahead = [];
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        if (p.el === cur || Math.abs(p.rect.top - b.y) > 40) continue;
        var d = (pcx(p) - b.x) * dir;
        if (d > 0 && d <= (pcx(goal) - b.x) * dir + 1) ahead.push({
          p: p,
          d: d
        });
      }
      ahead.sort(function (u, v) {
        return u.d - v.d;
      });
      if (ahead.length) next = ahead.length > 2 && chance(0.3) ? ahead[1].p : ahead[0].p; // перепрыгнуть через баннер
    }
    return perchTarget(next, next === goal ? x : pcx(next) + rand(-0.2, 0.2) * next.rect.width);
  }
  function travel(a, x, run) {
    if (!homeOn() || !a.anchor && !perches().length) {
      var f = descend(a, null);
      f.push({
        walk: x,
        anim: run ? 'run' : 'walk'
      });
      return f;
    }
    var s = [];
    if (a.anchor && !onHome(a)) s = s.concat(descend(a, a.x));
    for (var i = 0; i < 7; i++) {
      s.push({
        jump: function jump(b) {
          return nextHop(b, x);
        },
        h: run ? 26 * (a.ps / 4) : null
      });
      if (!run) s.push({
        until: function until(b) {
          return b.stepT > 180 || !b.anchor;
        },
        anim: 'sit',
        max: 400
      });
    }
    s.push({
      walk: x,
      anim: run ? 'run' : 'walk'
    });
    return s;
  }

  // Дойти до X (по баннерам или по полу)
  function goFloor(a, x, run) {
    return travel(a, x, run);
  }

  // Цель-якорь на элементе: точка на верхней кромке (dy=0) или ниже (dy>0)
  function onEl(el, rect, frac, dy, kind) {
    var relX = rect.width * frac;
    return {
      x: rect.left + relX,
      y: rect.top + (dy || 0),
      el: el,
      relX: relX,
      dy: dy || 0,
      kind: kind || 'card'
    };
  }

  // Подойти к элементу и запрыгнуть на него
  function climbOnto(a, el, rect, frac, kind, dy) {
    var t = onEl(el, rect, frac, dy, kind);
    var s = [];
    if (a.anchor && a.anchor.el === el) return s;
    // с пола подходим ближе, с другого постера прыгаем сразу
    if (!a.anchor) s.push({
      walk: clamp(t.x + (a.x < t.x ? -60 : 60) * (a.ps / 4), 30, vw$4() - 30)
    });
    s.push({
      anim: 'crouch',
      dur: 220
    });
    s.push({
      jump: t
    });
    return s;
  }
  function pickCard(c, filter) {
    var list = [];
    for (var i = 0; i < c.scan.cards.length; i++) {
      var cd = c.scan.cards[i];
      if (cd.focus && !c.allowFocused) continue; // не мешаем выбранной карточке
      if (filter && !filter(cd)) continue;
      list.push(cd);
    }
    return pick(list);
  }
  function above(a) {
    return a.headY() - 6 * a.ps;
  }
  function sayStep(id, ms) {
    return {
      call: function call(a) {
        bubble(id, a.headX(), above(a) - 10, ms || 2000);
      }
    };
  }
  function soundStep(name) {
    return {
      call: function call(a) {
        a.world.sound(name, a);
      }
    };
  }
  var M = function M(c) {
    return c.mischief;
  };

  // ---------- Базовые ----------

  registerBehavior('idle_sit', {
    weight: function weight(c) {
      return 6 + c.traits.lazy * 6;
    },
    build: function build(a) {
      return [{
        anim: 'sit',
        dur: randInt(3000, 8000)
      }];
    }
  });
  registerBehavior('wander', {
    weight: function weight(c) {
      return c.settings.allowRoam ? 9 + c.e.curiosity * 0.05 + c.energy * 0.04 : 0;
    },
    build: function build(a) {
      if (homeOn() && onHome(a) && chance(0.55)) {
        // перейти на соседний баннер (1–2 прыжка) и осмотреться
        var w = a.anchor && rectOf(a.anchor.el);
        var step = w ? w.width * (chance(0.7) ? 1 : 2) : 200;
        var dir = a.x < vw$4() * 0.2 ? 1 : a.x > vw$4() * 0.8 ? -1 : chance(0.5) ? 1 : -1;
        var hs = travel(a, clamp(a.x + dir * step, 30, vw$4() - 30));
        hs.push({
          anim: pick(['idle', 'sniff', 'sit']),
          dur: randInt(900, 2600)
        });
        return hs;
      }
      var r = a.surfaceRange();
      var x = rand(r[0], r[1]);
      var s = [{
        walk: x
      }];
      if (chance(0.5)) s.push({
        anim: 'idle',
        dur: randInt(800, 2500)
      });
      if (chance(0.3)) s.push({
        anim: 'sniff',
        dur: 1200
      });
      return s;
    }
  });
  registerBehavior('zoomies', {
    weight: function weight(c) {
      return c.settings.allowRoam ? c.e.playful > 55 && c.energy > 40 ? 4 + c.e.playful * 0.06 : 0 : 0;
    },
    build: function build(a) {
      var w = vw$4();
      if (homeOn() && perches().length > 2) {
        // носится по баннерам: быстрые прыжки туда-сюда, иногда сальто
        var z = descend(a);
        for (var k = 0; k < randInt(4, 7); k++) {
          z.push({
            jump: function jump(b) {
              var list = perches();
              var p = pick(list.filter(function (q) {
                return !b.anchor || q.el !== b.anchor.el;
              }).sort(function (u, v) {
                return Math.abs(u.rect.left - b.x) - Math.abs(v.rect.left - b.x);
              }).slice(0, 4));
              return p ? perchTarget(p, p.rect.left + p.rect.width * rand(0.3, 0.7)) : null;
            },
            h: rand(30, 60) * (a.ps / 4),
            flip: chance(0.2)
          });
        }
        z.push({
          anim: 'happy',
          dur: 900
        });
        return z;
      }
      var s = descend(a);
      for (var i = 0; i < 3; i++) s.push({
        walk: rand(w * 0.1, w * 0.9),
        anim: 'run'
      });
      s.push({
        anim: 'happy',
        dur: 900
      });
      return s;
    }
  });
  registerBehavior('nap', {
    weight: function weight(c) {
      return c.sleepy > 55 ? (c.sleepy - 40) * 0.35 : 0;
    },
    build: function build(a, c) {
      // любимое место — постер, иначе пол
      var s = [];
      if (c.settings.allowClimb && chance(0.6)) {
        var cd = pickCard(c);
        if (cd) s = s.concat(climbOnto(a, cd.view, cd.rect, rand(0.3, 0.7)));
      }
      s.push({
        anim: 'yawn',
        dur: 1300
      });
      s.push({
        anim: 'sleep',
        dur: randInt(15000, 40000),
        tick: zzzTick
      });
      s.push({
        anim: 'sit',
        dur: 1200
      });
      return s;
    }
  });
  function zzzTick(a, t) {
    if (!a._zt || t - a._zt > 1800 || t < a._zt) {
      a._zt = t;
      pop('zzz', a.headX() + 8 * a.facing, above(a) + 6, {
        motion: 'zzz',
        life: 2200
      });
    }
  }
  registerBehavior('look_focus', {
    // Любопытство: подходит к выбранному пользователем элементу и смотрит на него
    weight: function weight(c) {
      return c.focus ? 3 + c.e.curiosity * 0.08 : 0;
    },
    build: function build(a, c) {
      var f = c.focus;
      if (!f) return null;
      var tx = f.rect.left + f.rect.width / 2;
      var s = goFloor(a, clamp(tx + (a.x < tx ? -40 : 40), 30, vw$4() - 30));
      s.push({
        face: function face(b) {
          return tx > b.x ? 1 : -1;
        }
      });
      s.push({
        anim: 'peek',
        dur: 1800
      });
      if (chance(0.4)) s.push(sayStep('question', 1600));
      return s;
    }
  });

  // ---------- Постеры и элементы интерфейса ----------

  registerBehavior('climb_card', {
    weight: function weight(c) {
      return c.settings.allowClimb && c.scan.cards.length ? 6 + c.e.curiosity * 0.05 : 0;
    },
    build: function build(a, c) {
      var cd = pickCard(c);
      if (!cd) return null;
      var s = climbOnto(a, cd.view, cd.rect, rand(0.25, 0.75));
      s.push({
        anim: pick(['sit', 'idle', 'lie']),
        dur: randInt(3000, 9000)
      });
      if (chance(0.4)) s.push({
        walk: function walk(b) {
          var r = b.surfaceRange();
          return rand(r[0], r[1]);
        }
      });
      s.push({
        anim: 'sit',
        dur: randInt(1500, 4000)
      });
      return s;
    }
  });
  registerBehavior('scratch_card', {
    weight: function weight(c) {
      return c.settings.allowScratch && c.scan.cards.length ? (c.species === 'cat' ? 3 : 1) * M(c) * (1 + c.traits.mischief) + c.e.anger * 0.05 : 0;
    },
    build: function build(a, c) {
      var cd = pickCard(c, function (x) {
        return !x.poster || chance(0.5);
      });
      if (!cd) return null;
      var left = chance(0.5);
      var r = cd.rect;
      // повиснуть сбоку постера, встав на задние лапы
      var t = onEl(cd.view, r, left ? 0.02 : 0.98, r.height * 0.8, 'cling');
      t.relX = left ? -6 * a.ps : r.width + 6 * a.ps;
      t.x = r.left + t.relX;
      var s = descend(a);
      s.push({
        walk: clamp(t.x + (left ? -50 : 50), 30, vw$4() - 30)
      });
      s.push({
        jump: t
      });
      s.push({
        face: left ? 1 : -1
      });
      s.push(soundStep('scratch'));
      s.push({
        anim: 'scratch',
        dur: 1800,
        tick: function tick(b, tt) {
          if (!b._st || tt - b._st > 600 || tt < b._st) {
            b._st = tt;
            pop('dust', b.x + (left ? 14 : -14) * b.ps, b.headY() + 6 * b.ps, {
              motion: 'drop',
              life: 700
            });
          }
        }
      });
      s.push({
        call: function call() {
          scratchMarks(cd.view);
        }
      });
      s.push({
        anim: 'happy',
        dur: 800
      });
      s = s.concat([{
        anim: 'crouch',
        dur: 150
      }, {
        jump: function jump(b) {
          return floorTarget(clamp(b.x + (left ? -50 : 50), 30, vw$4() - 30), b);
        }
      }]);
      return s;
    }
  });
  registerBehavior('hide_behind', {
    weight: function weight(c) {
      return c.scan.cards.length ? 2 + c.traits.mischief * 3 + c.e.fear * 0.1 + c.e.playful * 0.02 : 0;
    },
    build: function build(a, c) {
      var cd = pickCard(c);
      if (!cd) return null;
      return hideSteps(a, cd, randInt(4000, 9000), false);
    }
  });
  function hideSteps(a, cd, ms, scared) {
    var r = cd.rect;
    var left = chance(0.5);
    // ноги у нижнего края постера, тело — «за» постером, видна только голова
    var relX = left ? 7 * a.ps : r.width - 7 * a.ps;
    var t = {
      x: r.left + relX,
      y: r.bottom - 2,
      el: cd.view,
      relX: relX,
      dy: r.height - 2,
      kind: 'hide'
    };
    var s = descend(a);
    s.push({
      walk: clamp(t.x + (left ? -70 : 70), 30, vw$4() - 30),
      anim: scared ? 'run' : 'walk'
    });
    s.push({
      jump: t,
      h: 20
    });
    s.push({
      face: left ? -1 : 1
    });
    s.push({
      call: function call(b) {
        var rr = rectOf(cd.view) || r;
        b.clip = {
          side: left ? 'right' : 'left',
          x: left ? rr.left : rr.right,
          el: cd.view
        };
      }
    });
    s.push({
      anim: scared ? 'scared' : 'peek',
      dur: ms,
      tick: scared ? sweatTick : null
    });
    if (!scared && chance(0.6)) s.push(sayStep('exclaim', 1200));
    s.push({
      call: function call(b) {
        b.clip = null;
      }
    });
    s.push({
      anim: 'crouch',
      dur: 150
    });
    s.push({
      jump: function jump(b) {
        return floorTarget(clamp(b.x + (left ? -60 : 60), 30, vw$4() - 30), b);
      }
    });
    if (!scared) s.push({
      anim: 'happy',
      dur: 900
    });
    return s;
  }
  function sweatTick(a, t) {
    if (!a._sw || t - a._sw > 900 || t < a._sw) {
      a._sw = t;
      pop('sweat', a.headX() - 6 * a.facing, above(a) + 10, {
        motion: 'drop',
        life: 900
      });
    }
  }
  registerBehavior('peek_edge', {
    // Выглядывает из-за края экрана
    weight: function weight(c) {
      return c.settings.allowRoam && !homeOn() ? 1.5 + c.traits.mischief * 2 : 0;
    },
    build: function build(a) {
      var left = a.x < vw$4() / 2;
      var edge = left ? 0 : vw$4();
      var s = goFloor(a, left ? 20 : vw$4() - 20, true);
      s.push({
        call: function call(b) {
          b.x = left ? -8 * b.ps : vw$4() + 8 * b.ps;
          b.facing = left ? 1 : -1;
          b.clip = {
            side: left ? 'left' : 'right',
            x: edge
          };
        }
      });
      s.push({
        wait: 1500,
        anim: 'idle'
      });
      s.push({
        walk: left ? 4 * a.ps : vw$4() - 4 * a.ps,
        speed: 40
      });
      s.push({
        anim: 'peek',
        dur: 2500
      });
      s.push({
        call: function call(b) {
          b.clip = null;
        }
      });
      s.push({
        walk: left ? 80 : vw$4() - 80
      });
      return s;
    }
  });
  registerBehavior('jump_button', {
    weight: function weight(c) {
      return c.settings.allowClimb && c.scan.buttons.length ? 4 + c.e.playful * 0.04 : 0;
    },
    build: function build(a, c) {
      var list = [];
      for (var i = 0; i < c.scan.buttons.length; i++) if (!c.scan.buttons[i].focus) list.push(c.scan.buttons[i]);
      var b = pick(list);
      if (!b) return null;
      var s = climbOnto(a, b.el, b.rect, 0.5, 'button');
      s.push({
        anim: 'happy',
        dur: 700
      });
      s.push({
        anim: 'sit',
        dur: randInt(2500, 6000)
      });
      if (list.length > 1 && chance(0.5)) {
        var b2 = pick(list);
        if (b2 !== b) s = s.concat([{
          anim: 'crouch',
          dur: 160
        }, {
          jump: function jump() {
            var r = rectOf(b2.el);
            return r ? onEl(b2.el, r, 0.5, 0, 'button') : null;
          }
        }, {
          anim: 'sit',
          dur: 2500
        }]);
      }
      s = s.concat(descend(a));
      return s;
    }
  });
  registerBehavior('play_title', {
    weight: function weight(c) {
      return c.settings.allowTitles && (c.scan.titles.length || c.scan.cards.length) ? 2.5 * M(c) + c.e.playful * 0.03 : 0;
    },
    build: function build(a, c) {
      var title = null;
      var tr = null;
      if (c.scan.titles.length && chance(0.7)) {
        title = c.scan.titles[0].el;
        tr = c.scan.titles[0].rect;
      } else {
        var cd = pickCard(c, function (x) {
          return !!x.title;
        });
        if (!cd || !cd.title) return null;
        title = cd.title;
        tr = title.getBoundingClientRect();
        if (tr.width < 10) return null;
      }
      var t = {
        x: tr.left + Math.min(tr.width, 300) * rand(0.2, 0.8),
        y: tr.top,
        el: title,
        relX: Math.min(tr.width, 300) * rand(0.2, 0.8),
        dy: 0,
        kind: 'title'
      };
      var s = descend(a);
      s.push({
        walk: clamp(t.x - 60, 30, vw$4() - 30)
      });
      s.push({
        anim: 'crouch',
        dur: 260
      });
      s.push({
        jump: t
      });
      for (var i = 0; i < 3; i++) {
        s.push({
          anim: 'scratch',
          dur: 500
        });
        s.push({
          call: function call() {
            poke(title, 'lpet-wobble', 700);
          }
        });
      }
      s.push({
        anim: 'happy',
        dur: 900
      });
      s = s.concat([{
        anim: 'crouch',
        dur: 150
      }, {
        jump: function jump(b) {
          return floorTarget(clamp(b.x + 40, 30, vw$4() - 30), b);
        }
      }]);
      return s;
    }
  });
  registerBehavior('nudge_card', {
    weight: function weight(c) {
      return c.settings.allowNudge && c.scan.cards.length ? 2 * M(c) * (0.5 + c.traits.mischief) : 0;
    },
    build: function build(a, c) {
      var cd = pickCard(c, function (x) {
        return !x.poster;
      });
      if (!cd) return null;
      var r = cd.rect;
      var left = chance(0.5);
      var t = {
        x: 0,
        y: 0,
        el: cd.view,
        relX: left ? -5 * a.ps : r.width + 5 * a.ps,
        dy: r.height * 0.85,
        kind: 'cling'
      };
      t.x = r.left + t.relX;
      t.y = r.top + t.dy;
      var s = descend(a);
      s.push({
        walk: clamp(t.x + (left ? -50 : 50), 30, vw$4() - 30)
      });
      s.push({
        jump: t,
        h: 30
      });
      s.push({
        face: left ? 1 : -1
      });
      s.push({
        anim: 'crouch',
        dur: 400
      });
      s.push({
        call: function call() {
          poke(cd.view, left ? 'lpet-nudge-r' : 'lpet-nudge-l', 700);
        }
      });
      s.push({
        anim: 'scratch',
        dur: 600
      });
      s.push({
        anim: 'happy',
        dur: 700
      });
      s = s.concat([{
        anim: 'crouch',
        dur: 150
      }, {
        jump: function jump(b) {
          return floorTarget(clamp(b.x + (left ? -50 : 50), 30, vw$4() - 30), b);
        }
      }]);
      return s;
    }
  });

  // ---------- Потребности и чувства ----------

  registerBehavior('ask_attention', {
    weight: function weight(c) {
      return (c.e.love > 30 || c.traits.affection > 0.6) && c.sinceTouchMin > 25 ? 3 + c.traits.affection * 4 : 0;
    },
    build: function build(a) {
      var s = goFloor(a, vw$4() * rand(0.35, 0.65));
      s.push({
        face: 'center'
      });
      s.push(soundStep('ask'));
      s.push(sayStep('heart', 2200));
      s.push({
        anim: 'beg',
        dur: 3500
      });
      s.push({
        anim: 'sit',
        dur: 2000
      });
      return s;
    }
  });
  registerBehavior('hungry', {
    weight: function weight(c) {
      return c.hunger > 60 ? (c.hunger - 50) * 0.3 : 0;
    },
    build: function build(a) {
      var s = goFloor(a, vw$4() * rand(0.3, 0.7));
      s.push(soundStep('ask'));
      s.push(sayStep('bowl', 2600));
      s.push({
        anim: 'beg',
        dur: 3000
      });
      s.push({
        anim: 'sad',
        dur: 2500
      });
      return s;
    }
  });
  registerBehavior('offended', {
    weight: function weight(c) {
      return c.e.resentment > 30 ? c.e.resentment * 0.25 : 0;
    },
    build: function build(a) {
      var s = goFloor(a, rand(60, vw$4() - 60));
      s.push(sayStep('anger', 1800));
      s.push({
        anim: 'back',
        dur: randInt(6000, 12000)
      });
      return s;
    }
  });
  registerBehavior('sad_mood', {
    weight: function weight(c) {
      return c.mood < 35 ? (40 - c.mood) * 0.25 : 0;
    },
    build: function build() {
      return [{
        anim: 'sad',
        dur: randInt(4000, 8000)
      }];
    }
  });
  registerBehavior('angry_mood', {
    weight: function weight(c) {
      return c.e.anger > 35 ? c.e.anger * 0.15 : 0;
    },
    build: function build(a, c) {
      return [soundStep(c.species === 'cat' ? 'hiss' : 'bark'), {
        anim: c.species === 'cat' ? 'hiss' : 'bark',
        dur: 1600
      }, {
        anim: 'idle',
        dur: 1000
      }];
    }
  });

  // ---------- Жанровые сценки ----------

  function targetCardCenter(c, a) {
    var cd = pickCard(c);
    if (!cd) return null;
    return {
      cd: cd,
      x: cd.rect.left + cd.rect.width / 2,
      y: cd.rect.top + cd.rect.height * 0.4
    };
  }
  registerBehavior('shootout', {
    genre: 'action',
    weight: function weight(c) {
      return c.scan.cards.length ? 6 * c.genreStrength : 0;
    },
    build: function build(a, c) {
      var tg = targetCardCenter(c);
      if (!tg) return null;
      var s = goFloor(a, clamp(tg.x + (a.x < tg.x ? -220 : 220) * (a.ps / 4), 40, vw$4() - 40));
      s.push({
        face: function face(b) {
          return tg.x > b.x ? 1 : -1;
        }
      });
      s.push(sayStep('exclaim', 900));
      s.push({
        anim: 'shoot',
        dur: 2200,
        tick: function tick(b, t) {
          if (!b._sh || t - b._sh > 280 || t < b._sh) {
            b._sh = t;
            var px = b.x + 20 * b.ps * b.facing;
            var py = b.y - 12 * b.ps;
            b.world.sound('pew', b);
            pop('flash', px, py, {
              motion: 'flash',
              life: 250
            });
            projectile('pellet', px, py, tg.x + rand(-20, 20), tg.y + rand(-30, 30), 260);
            setTimeout(function () {
              pop('star', tg.x + rand(-25, 25), tg.y + rand(-30, 30), {
                motion: 'flash',
                life: 400
              });
              poke(tg.cd.view, 'lpet-hit', 300);
            }, 260);
          }
        }
      });
      s.push({
        anim: 'jump',
        dur: 300,
        tick: function tick(b) {
          b.rot = 360 * b.facing * Math.min(1, (b.stepT || 0) / 300);
        }
      });
      s.push({
        call: function call(b) {
          b.rot = 0;
        }
      });
      s.push({
        anim: 'happy',
        dur: 900
      });
      return s;
    }
  });
  registerBehavior('combat_roll', {
    genre: 'action',
    weight: function weight(c) {
      return 3 * c.genreStrength;
    },
    build: function build(a) {
      var w = vw$4();
      var x1 = clamp(a.x + (a.x < w / 2 ? 1 : -1) * rand(150, 300), 40, w - 40);
      var s = descend(a);
      s.push({
        anim: 'run',
        dur: 300
      });
      s.push({
        jump: floorTarget(x1),
        flip: true,
        h: 50
      });
      s.push({
        anim: 'crouch',
        dur: 300
      });
      s.push({
        anim: 'shoot',
        dur: 900
      });
      return s;
    }
  });
  registerBehavior('karate', {
    genre: 'action',
    weight: function weight(c) {
      return 2.5 * c.genreStrength;
    },
    build: function build() {
      return [{
        anim: 'scratch',
        dur: 1500,
        tick: function tick(b, t) {
          if (!b._k || t - b._k > 500 || t < b._k) {
            b._k = t;
            pop('exclaim', b.headX() + 14 * b.facing, above(b), {
              motion: 'flash',
              life: 400
            });
          }
        }
      }, {
        anim: 'happy',
        dur: 600
      }];
    }
  });
  registerBehavior('dance', {
    genre: 'comedy',
    weight: function weight(c) {
      return 6 * c.genreStrength + (c.e.joy > 60 ? 1 : 0);
    },
    build: function build(a) {
      var s = descend(a);
      s.push(soundStep('happy'));
      s.push({
        anim: 'dance',
        dur: 4200,
        tick: function tick(b, t) {
          if (!b._n || t - b._n > 600 || t < b._n) {
            b._n = t;
            pop('note', b.headX() + rand(-20, 20), above(b), {
              motion: 'float',
              life: 1400
            });
          }
        }
      });
      s.push({
        anim: 'happy',
        dur: 800
      });
      return s;
    }
  });
  registerBehavior('pratfall', {
    genre: 'comedy',
    weight: function weight(c) {
      return 4 * c.genreStrength;
    },
    build: function build(a) {
      var s = goFloor(a, clamp(a.x + rand(-200, 200), 40, vw$4() - 40), true);
      s.push({
        call: function call(b) {
          burst('star', b.headX(), above(b) + 10, 3, {
            spread: 20,
            motion: 'orbit',
            life: 1600
          });
          b.world.sound('bonk', b);
        }
      });
      s.push({
        anim: 'fall',
        dur: 2200
      });
      s.push({
        anim: 'crouch',
        dur: 300
      });
      s.push({
        anim: 'happy',
        dur: 900
      });
      return s;
    }
  });
  registerBehavior('silly_jump', {
    genre: 'comedy',
    weight: function weight(c) {
      return 3 * c.genreStrength + c.e.playful * 0.02;
    },
    build: function build(a) {
      var s = descend(a);
      for (var i = 0; i < 3; i++) {
        s.push({
          anim: 'crouch',
          dur: 150
        });
        s.push({
          jump: function jump(b) {
            return floorTarget(clamp(b.x + rand(-60, 60), 30, vw$4() - 30), b);
          },
          h: 70
        });
      }
      s.push({
        anim: 'happy',
        dur: 900
      });
      return s;
    }
  });
  registerBehavior('hide_scared', {
    genre: 'horror',
    weight: function weight(c) {
      return c.scan.cards.length ? 6 * c.genreStrength + c.e.fear * 0.05 : 0;
    },
    build: function build(a, c) {
      var cd = pickCard(c);
      if (!cd) return null;
      var s = [{
        call: function call(b) {
          b.world.sound('yelp', b);
        }
      }, sayStep('exclaim', 900)];
      return s.concat(hideSteps(a, cd, randInt(5000, 9000), true));
    }
  });
  registerBehavior('tremble', {
    genre: 'horror',
    weight: function weight(c) {
      return 4 * c.genreStrength;
    },
    build: function build() {
      return [{
        anim: 'scared',
        dur: 3500,
        tick: sweatTick
      }, {
        anim: 'peek',
        dur: 1500
      }];
    }
  });
  registerBehavior('startle', {
    genre: 'horror',
    weight: function weight(c) {
      return 3 * c.genreStrength;
    },
    build: function build(a) {
      return [sayStep('exclaim', 1000), soundStep('yelp'), {
        jump: function jump(b) {
          return floorTarget(clamp(b.x - 40 * b.facing, 30, vw$4() - 30), b);
        },
        h: 90
      }, {
        anim: 'scared',
        dur: 1800,
        tick: sweatTick
      }];
    }
  });
  registerBehavior('portal', {
    genre: 'scifi',
    weight: function weight(c) {
      return 5 * c.genreStrength;
    },
    build: function build(a) {
      var x2 = clamp(vw$4() - a.x + rand(-100, 100), 60, vw$4() - 60);
      var s = descend(a);
      s.push({
        call: function call(b) {
          prop('portal', b.x + 30 * b.facing, b.y - 14 * b.ps, 2600, 'lpet-portal', {
            scale: b.ps + 1
          });
          b.world.sound('warp', b);
        }
      });
      s.push({
        anim: 'peek',
        dur: 600
      });
      s.push({
        walk: function walk(b) {
          return b.x + 30 * b.facing;
        }
      });
      s.push({
        anim: 'jump',
        dur: 500,
        tick: function tick(b, t) {
          b.squash = Math.max(0.05, 1 - t / 500);
          b.dirty = true;
        }
      });
      s.push({
        call: function call(b) {
          b.hidden = true;
          b.squash = 1;
          b.x = x2;
          b.y = floorY();
          prop('portal', x2, b.y - 14 * b.ps, 1800, 'lpet-portal', {
            scale: b.ps + 1
          });
        }
      });
      s.push({
        wait: 500
      });
      s.push({
        call: function call(b) {
          b.hidden = false;
          b.squash = 0.1;
        }
      });
      s.push({
        anim: 'jump',
        dur: 400,
        tick: function tick(b, t) {
          b.squash = Math.min(1, 0.1 + t / 400);
          b.dirty = true;
        }
      });
      s.push({
        call: function call(b) {
          b.squash = 1;
          burst('sparkle', b.headX(), above(b), 4, {
            spread: 30
          });
        }
      });
      s.push({
        anim: 'happy',
        dur: 1000
      });
      return s;
    }
  });
  registerBehavior('jetpack', {
    genre: 'scifi',
    weight: function weight(c) {
      return 3.5 * c.genreStrength;
    },
    build: function build(a) {
      var s = descend(a);
      var x1 = clamp(a.x + rand(-300, 300), 60, vw$4() - 60);
      var hy = floorY() - rand(120, 260) * (a.ps / 4);
      var flame = function flame(b, t) {
        if (!b._f || t - b._f > 120 || t < b._f) {
          b._f = t;
          pop('flame', b.x - 8 * b.ps * b.facing, b.y - 6 * b.ps, {
            motion: 'drop',
            life: 400
          });
        }
      };
      s.push(soundStep('warp'));
      s.push({
        jump: {
          x: a.x + (x1 - a.x) * 0.3,
          y: hy
        },
        dur: 900,
        h: 10
      });
      s.push({
        anim: 'jump',
        dur: 1500,
        tick: function tick(b, t) {
          flame(b, t);
          b.x += (x1 - b.x) * 0.02;
          b.y = hy + Math.sin(t / 200) * 6;
          b.dirty = true;
        }
      });
      s.push({
        jump: function jump() {
          return floorTarget(x1);
        },
        dur: 800,
        h: 0
      });
      s.push({
        anim: 'happy',
        dur: 800
      });
      return s;
    }
  });
  registerBehavior('raygun', {
    genre: 'scifi',
    weight: function weight(c) {
      return c.scan.cards.length ? 3 * c.genreStrength : 0;
    },
    build: function build(a, c) {
      var tg = targetCardCenter(c);
      if (!tg) return null;
      var s = goFloor(a, clamp(tg.x + (a.x < tg.x ? -200 : 200) * (a.ps / 4), 40, vw$4() - 40));
      s.push({
        face: function face(b) {
          return tg.x > b.x ? 1 : -1;
        }
      });
      s.push({
        anim: 'zap',
        dur: 1800,
        tick: function tick(b, t) {
          if (!b._z || t - b._z > 450 || t < b._z) {
            b._z = t;
            b.world.sound('zap', b);
            projectile('sparkle', b.x + 18 * b.ps * b.facing, b.y - 16 * b.ps, tg.x, tg.y, 300);
            setTimeout(function () {
              poke(tg.cd.view, 'lpet-zap', 500);
            }, 300);
          }
        }
      });
      s.push({
        anim: 'happy',
        dur: 900
      });
      return s;
    }
  });
  registerBehavior('romantic', {
    genre: 'romance',
    weight: function weight(c) {
      return 6 * c.genreStrength + c.e.love * 0.04;
    },
    build: function build() {
      return [{
        anim: 'love',
        dur: 4500,
        tick: function tick(b, t) {
          if (!b._h || t - b._h > 700 || t < b._h) {
            b._h = t;
            pop('heart', b.headX() + rand(-16, 16), above(b), {
              motion: 'float',
              life: 1800
            });
          }
        }
      }, {
        anim: 'sit',
        dur: 1500
      }];
    }
  });
  registerBehavior('sad_sigh', {
    genre: 'romance',
    weight: function weight(c) {
      return 2.5 * c.genreStrength + c.e.sadness * 0.05;
    },
    build: function build() {
      return [{
        call: function call(b) {
          pop('cloud', b.headX(), above(b) - 14, {
            motion: 'hover',
            life: 4200
          });
        }
      }, {
        anim: 'sad',
        dur: 4000
      }, {
        anim: 'sit',
        dur: 1200
      }];
    }
  });
  registerBehavior('hug_poster', {
    genre: 'romance',
    weight: function weight(c) {
      return c.scan.cards.length && c.settings.allowClimb ? 3 * c.genreStrength : 0;
    },
    build: function build(a, c) {
      var cd = pickCard(c);
      if (!cd) return null;
      var s = climbOnto(a, cd.view, cd.rect, 0.5);
      s.push({
        anim: 'love',
        dur: 3000,
        tick: function tick(b, t) {
          if (!b._h2 || t - b._h2 > 800 || t < b._h2) {
            b._h2 = t;
            pop('heart', b.headX(), above(b), {
              life: 1600
            });
          }
        }
      });
      return s.concat(descend(a));
    }
  });

  // ---------- Игры с игрушками ----------

  function toyPlay(a, toyId, kind) {
    if (homeOn() && perches().length > 1) return toyPlayHome(a, toyId, kind);
    var w = vw$4();
    var fy = floorY();
    var s = descend(a);
    var toyEl = null;
    var tx = clamp(a.x + (a.x < w / 2 ? 1 : -1) * rand(200, 380) * (a.ps / 4), 50, w - 50);
    s.push({
      call: function call(b) {
        b.world.sound('pop', b);
      }
    });
    if (kind === 'laser') {
      for (var i = 0; i < 4; i++) {
        (function () {
          var lx = rand(60, w - 60);
          s.push({
            call: function call(b) {
              if (toyEl) removeEl(toyEl);
              toyEl = prop('toy_laser', lx, fy - 4, 1800, 'lpet-laser');
            }
          });
          s.push({
            walk: lx,
            anim: 'run'
          });
          s.push({
            anim: 'scratch',
            dur: 500
          });
        })();
      }
    } else {
      s.push({
        call: function call(b) {
          toyEl = prop(toyId, b.x, b.y - 10 * b.ps, 9000, 'lpet-toy');
          moveProp(toyEl, tx, fy - 6, 600);
        }
      });
      s.push({
        walk: tx - 20,
        anim: 'run'
      });
      if (kind === 'bat') {
        for (var j = 0; j < 3; j++) {
          (function () {
            var nx = clamp(tx + rand(-120, 120), 40, w - 40);
            s.push({
              anim: 'scratch',
              dur: 450
            });
            s.push({
              call: function call() {
                moveProp(toyEl, nx, fy - 6, 400);
                tx = nx;
              }
            });
            s.push({
              walk: function walk() {
                return tx - 15;
              },
              anim: 'run'
            });
          })();
        }
      } else if (kind === 'fetch') {
        var back = a.x;
        s.push({
          anim: 'sniff',
          dur: 400
        });
        s.push({
          call: function call() {
            removeEl(toyEl);
            toyEl = null;
          }
        });
        s.push({
          walk: back,
          anim: 'run'
        });
        s.push({
          call: function call(b) {
            toyEl = prop(toyId, b.x + 14 * b.facing, b.y - 6, 1500, 'lpet-toy');
          }
        });
        s.push({
          face: 'center'
        });
      } else {
        s.push({
          anim: 'scratch',
          dur: 600
        });
        s.push({
          call: function call() {
            var nx = clamp(tx + rand(-200, 200), 40, w - 40);
            moveProp(toyEl, nx, fy - 6, 500);
            tx = nx;
          }
        });
        s.push({
          walk: function walk() {
            return tx - 15;
          },
          anim: 'run'
        });
      }
    }
    s.push({
      call: function call() {
        if (toyEl) removeEl(toyEl);
      }
    });
    s.push({
      anim: 'happy',
      dur: 1200
    });
    return s;
  }
  registerBehavior('play_toy_self', {
    weight: function weight(c) {
      return c.e.playful > 45 ? 2 + c.e.playful * 0.04 : 0;
    },
    build: function build(a, c) {
      return toyPlay(a, c.toy.id, c.toy.play);
    }
  });

  // ---------- Совместное (несколько питомцев) ----------
  // Сценарии строятся сразу для двоих: инициатор a и партнёр p (его сценарий запускает world).

  var SOCIAL = {
    chase: function chase(a, p) {
      var w = vw$4();
      var sa = descend(a);
      var sp = descend(p);
      for (var i = 0; i < 3; i++) {
        var x = rand(60, w - 60);
        sa.push({
          walk: x,
          anim: 'run'
        });
        sp.push({
          walk: clamp(x + (i % 2 ? 60 : -60), 30, w - 30),
          anim: 'run'
        });
      }
      sa.push({
        anim: 'happy',
        dur: 1000
      });
      sp.push({
        anim: 'happy',
        dur: 1000
      });
      return {
        a: sa,
        p: sp,
        friendship: 3
      };
    },
    sleep_together: function sleep_together(a, p) {
      var x = rand(120, vw$4() - 120);
      var sa = goFloor(a, x - 16 * a.ps);
      var sp = goFloor(p, x + 16 * p.ps);
      sa.push({
        face: 1
      });
      sp.push({
        face: -1
      });
      var d = randInt(15000, 30000);
      sa.push({
        anim: 'sleep',
        dur: d,
        tick: zzzTick
      });
      sp.push({
        anim: 'sleep',
        dur: d
      });
      return {
        a: sa,
        p: sp,
        friendship: 4
      };
    },
    sniff: function sniff(a, p) {
      var sa = goFloor(a, clamp(p.x - 22 * a.ps, 30, vw$4() - 30));
      sa.push({
        face: 1
      });
      sa.push({
        anim: 'sniff',
        dur: 1600
      });
      sa.push({
        call: function call(b) {
          pop('heart', (b.x + p.x) / 2, above(b));
        }
      });
      var sp = [{
        face: -1
      }, {
        anim: 'idle',
        dur: 1600
      }, {
        anim: 'happy',
        dur: 800
      }];
      return {
        a: sa,
        p: sp,
        friendship: 2
      };
    },
    play_wrestle: function play_wrestle(a, p) {
      var x = clamp((a.x + p.x) / 2, 80, vw$4() - 80);
      var sa = goFloor(a, x - 14 * a.ps);
      var sp = goFloor(p, x + 14 * p.ps);
      sa.push({
        face: 1
      });
      sp.push({
        face: -1
      });
      sa.push({
        anim: 'scratch',
        dur: 1400
      });
      sp.push({
        anim: 'scratch',
        dur: 1400
      });
      sa.push({
        call: function call(b) {
          burst('dust', x, b.y - 10, 3, {
            spread: 30,
            life: 700
          });
        }
      });
      sa.push({
        anim: 'fall',
        dur: 1200
      });
      sp.push({
        anim: 'happy',
        dur: 1200
      });
      return {
        a: sa,
        p: sp,
        friendship: 3
      };
    },
    conflict: function conflict(a, p) {
      var sa = goFloor(a, clamp(p.x - 30 * a.ps, 30, vw$4() - 30));
      sa.push({
        face: 1
      });
      sa.push({
        call: function call(b) {
          b.world.sound(b.pet.species === 'cat' ? 'hiss' : 'bark', b);
          pop('anger', b.headX(), above(b));
        }
      });
      sa.push({
        anim: a.pet.species === 'cat' ? 'hiss' : 'bark',
        dur: 1500
      });
      var sp = [{
        face: -1
      }, {
        anim: p.pet.species === 'cat' ? 'hiss' : 'bark',
        dur: 1500
      }, {
        anim: 'scared',
        dur: 500
      }, {
        walk: clamp(p.x + 150, 30, vw$4() - 30),
        anim: 'run'
      }, {
        anim: 'back',
        dur: 3000
      }];
      sa.push({
        anim: 'back',
        dur: 2500
      });
      return {
        a: sa,
        p: sp,
        friendship: -4
      };
    },
    groom: function groom(a, p) {
      var sa = goFloor(a, clamp(p.x - 18 * a.ps, 30, vw$4() - 30));
      sa.push({
        face: 1
      });
      sa.push({
        anim: 'love',
        dur: 2500,
        tick: function tick(b, t) {
          if (!b._g || t - b._g > 800 || t < b._g) {
            b._g = t;
            pop('heart', (b.x + p.x) / 2, above(b));
          }
        }
      });
      var sp = [{
        face: -1
      }, {
        anim: 'pet',
        dur: 2500
      }];
      return {
        a: sa,
        p: sp,
        friendship: 5
      };
    }
  };

  // ---------- Игрушка на баннерах ----------
  // Игрушка прыгает по верхушкам постеров, питомец скачет следом.
  function toyPlayHome(a, toyId, kind) {
    var s = descend(a);
    var toyEl = null;
    var spot = null;
    function nextSpot(b) {
      var list = perches().filter(function (q) {
        return !b.anchor || q.el !== b.anchor.el;
      });
      list.sort(function (u, v) {
        return Math.abs(pcx(u) - b.x) + Math.abs(u.rect.top - b.y) - Math.abs(pcx(v) - b.x) - Math.abs(v.rect.top - b.y);
      });
      var p = pick(list.slice(0, 3));
      return p ? perchTarget(p, pcx(p) + rand(-0.25, 0.25) * p.rect.width) : null;
    }
    s.push({
      call: function call(b) {
        b.world.sound('pop', b);
      }
    });
    var rounds = kind === 'laser' ? 5 : kind === 'bat' ? 4 : 3;
    for (var i = 0; i < rounds; i++) {
      s.push({
        call: function call(b) {
          spot = nextSpot(b);
          if (!spot) return;
          if (kind === 'laser') {
            if (toyEl) removeEl(toyEl);
            toyEl = prop('toy_laser', spot.x, spot.y - 4, 2200, 'lpet-laser');
          } else {
            if (!toyEl) toyEl = prop(toyId, b.x + 10 * b.ps * b.facing, b.y - 6 * b.ps, 12000, 'lpet-toy');
            moveProp(toyEl, spot.x, spot.y - 5 * b.ps, 450);
          }
        }
      });
      s.push({
        anim: 'crouch',
        dur: kind === 'laser' ? 260 : 420
      });
      s.push({
        jump: function jump() {
          return spot;
        },
        h: 40
      });
      s.push({
        anim: kind === 'laser' ? 'scratch' : pick(['scratch', 'happy', 'crouch']),
        dur: 500
      });
    }
    if (kind === 'fetch') s.push({
      call: function call() {
        if (toyEl) removeEl(toyEl);
        toyEl = null;
      }
    }, {
      anim: 'hold',
      dur: 1500
    });
    s.push({
      call: function call() {
        if (toyEl) removeEl(toyEl);
      }
    });
    s.push({
      anim: 'happy',
      dur: 1100
    });
    return s;
  }

  // ---------- Жизнь на баннерах ----------

  registerBehavior('go_home', {
    // оказался на полу (упал, новый экран) — забирается обратно на ближайший баннер
    weight: function weight(c) {
      return homeOn() && !c.anchored && c.scan.cards.length + c.scan.buttons.length ? 60 : 0;
    },
    build: function build(a) {
      var s = [{
        anim: 'sniff',
        dur: randInt(300, 900)
      }, {
        face: function face(b) {
          return floorTarget(b.x, b).x > b.x ? 1 : -1;
        }
      }, {
        anim: 'crouch',
        dur: 260
      }];
      s.push({
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      });
      s.push({
        anim: 'sit',
        dur: randInt(600, 1500)
      });
      return s;
    }
  });
  registerBehavior('hop_banners', {
    // прогулка по баннерам: несколько прыжков, иногда через баннер, остановки «по делу»
    weight: function weight(c) {
      return homeOn() && c.anchored ? 9 + c.energy * 0.05 + c.e.playful * 0.03 : 0;
    },
    build: function build(a) {
      var s = [];
      var n = randInt(2, 5);
      for (var i = 0; i < n; i++) {
        s.push({
          anim: 'crouch',
          dur: randInt(140, 260)
        });
        s.push({
          jump: function jump(b) {
            var list = perches();
            var cur = b.anchor ? b.anchor.el : null;
            var row = list.filter(function (p) {
              return p.el !== cur && Math.abs(p.rect.top - b.y) < 40;
            });
            var dir = b.facing || 1;
            if (b.x < vw$4() * 0.15) dir = 1;
            if (b.x > vw$4() * 0.85) dir = -1;
            var ahead = row.filter(function (p) {
              return (pcx(p) - b.x) * dir > 0;
            }).sort(function (u, v) {
              return Math.abs(pcx(u) - b.x) - Math.abs(pcx(v) - b.x);
            });
            var p = ahead.length ? ahead.length > 1 && chance(0.3) ? ahead[1] : ahead[0] : null;
            if (!p || chance(0.2)) {
              // в соседний ряд (вверх/вниз)
              var other = list.filter(function (q) {
                return q.el !== cur && Math.abs(q.rect.top - b.y) >= 40;
              }).sort(function (u, v) {
                return Math.abs(pcx(u) - b.x) + Math.abs(u.rect.top - b.y) * 0.5 - Math.abs(pcx(v) - b.x) - Math.abs(v.rect.top - b.y) * 0.5;
              });
              if (other.length) p = other[0];
            }
            if (!p) return null;
            return perchTarget(p, pcx(p) + rand(-0.25, 0.25) * p.rect.width);
          },
          flip: chance(0.08)
        });
        s.push(pick([{
          anim: 'sit',
          dur: randInt(500, 1800)
        }, {
          anim: 'sniff',
          dur: 900
        }, {
          anim: 'idle',
          dur: randInt(600, 1400)
        }, {
          walk: function walk(b) {
            var r = b.surfaceRange();
            return rand(r[0], r[1]);
          }
        }, {
          anim: 'peek',
          dur: 1000
        }]));
      }
      return s;
    }
  });
  registerBehavior('patrol', {
    // обход: туда-сюда по экрану с делами на каждой остановке
    weight: function weight(c) {
      return homeOn() && c.anchored ? 5 + c.e.curiosity * 0.05 : 0;
    },
    build: function build(a) {
      var s = [];
      var w = vw$4();
      var goRight = a.x < w / 2;
      var stops = randInt(2, 4);
      for (var i = 0; i < stops; i++) {
        var x = goRight ? rand(w * 0.65, w * 0.92) : rand(w * 0.08, w * 0.35);
        goRight = !goRight;
        s = s.concat(travel(a, x, chance(0.3)));
        s.push(pick([sayStep('question', 1200), {
          anim: 'sniff',
          dur: 1200
        }, {
          anim: 'scratch',
          dur: 900,
          tick: function tick(b, t) {
            if (!b._ps || t - b._ps > 400 || t < b._ps) {
              b._ps = t;
              if (b.anchor) poke(b.anchor.el, 'lpet-wobble', 500);
            }
          }
        }, {
          anim: 'yawn',
          dur: 1200
        }, {
          call: function call(b) {
            b.world.sound(b.pet.species === 'cat' ? 'ask' : 'bark', b);
          }
        }, {
          anim: 'lie',
          dur: 2500
        }]));
        s.push({
          anim: 'sit',
          dur: randInt(700, 1800)
        });
      }
      return s;
    }
  });
  registerBehavior('button_tour', {
    // перебегает по кнопкам («Ещё», кнопки карточки), трогает их лапой
    weight: function weight(c) {
      return c.settings.allowClimb && c.scan.buttons.length ? 3 + c.e.playful * 0.04 : 0;
    },
    build: function build(a, c) {
      var list = c.scan.buttons.filter(function (b) {
        return !b.focus;
      });
      if (!list.length) return null;
      var s = descend(a);
      var n = Math.min(list.length, randInt(1, 3));
      for (var i = 0; i < n; i++) {
        (function (bt) {
          s.push({
            anim: 'crouch',
            dur: 200
          });
          s.push({
            jump: function jump() {
              var r = rectOf(bt.el);
              return r ? onEl(bt.el, r, 0.5, 0, 'button') : null;
            }
          });
          s.push({
            anim: 'scratch',
            dur: 600
          });
          s.push({
            call: function call(b) {
              poke(bt.el, 'lpet-wobble', 700);
              b.world.sound('bonk', b);
            }
          });
          s.push({
            anim: 'sit',
            dur: randInt(800, 2000)
          });
        })(pick(list));
      }
      return s;
    }
  });

  // ---------- Иконки шапки ----------

  // Точка под иконкой: питомец стоит на задних лапах, передними достаёт до иконки
  function underIcon(a, ic) {
    var r = rectOf(ic.el) || ic.rect;
    return {
      x: r.left + r.width / 2,
      y: r.bottom + 24 * a.ps,
      el: ic.el,
      relX: r.width / 2,
      dy: r.height + 24 * a.ps,
      kind: 'cling'
    };
  }
  function iconPick(c, preferOwn) {
    var list = c.scan.icons || [];
    if (!list.length) return null;
    if (preferOwn) for (var i = 0; i < list.length; i++) if (list[i].own) return list[i];
    return pick(list);
  }
  registerBehavior('head_icons', {
    // играет с иконками шапки: тянется, бьёт лапой, перебирает соседние
    weight: function weight(c) {
      return c.settings.allowClimb && c.scan.icons && c.scan.icons.length ? 3 + c.e.curiosity * 0.04 + c.e.playful * 0.03 : 0;
    },
    build: function build(a, c) {
      var ic = iconPick(c, false);
      if (!ic) return null;
      var s = travel(a, ic.rect.left + ic.rect.width / 2, true);
      var n = randInt(1, 3);
      var list = c.scan.icons.slice().sort(function (u, v) {
        return u.rect.left - v.rect.left;
      });
      var idx = list.indexOf(ic);
      for (var i = 0; i < n && idx >= 0 && idx < list.length; i++) {
        (function (cur) {
          s.push({
            anim: 'crouch',
            dur: 220
          });
          s.push({
            jump: function jump(b) {
              return underIcon(b, cur);
            },
            h: 30
          });
          s.push({
            anim: 'scratch',
            dur: 1100,
            tick: function tick(b, t) {
              if (!b._hi || t - b._hi > 360 || t < b._hi) {
                b._hi = t;
                poke(cur.el, 'lpet-wobble', 600);
              }
            }
          });
          if (chance(0.4)) s.push(sayStep(pick(['question', 'exclaim', 'heart']), 1200));
        })(list[idx]);
        idx += chance(0.5) ? 1 : -1;
      }
      s.push({
        anim: 'crouch',
        dur: 160
      });
      s.push({
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      });
      return s;
    }
  });

  // ---------- «Тащит в зубах» ----------
  // fx.grab() делает визуальную копию: настоящая кнопка остаётся на месте (полупрозрачной) и работает.

  function carryPhase(a, run) {
    // унести подальше по баннерам и похвастаться
    var w = vw$4();
    var x = a.x < w / 2 ? rand(w * 0.55, w * 0.9) : rand(w * 0.1, w * 0.45);
    var s = travel(a, x, run);
    s.push({
      face: 'center'
    });
    s.push({
      anim: 'hold',
      dur: randInt(1800, 3200)
    });
    return s;
  }
  registerBehavior('steal_icon', {
    // утаскивает иконку из шапки (часто — свою, иконку плагина) и потом возвращает на место
    weight: function weight(c) {
      return c.settings.allowClimb && c.scan.icons && c.scan.icons.length ? (5 + c.traits.mischief * 5 + c.e.playful * 0.04) * (c.mischief || 1) : 0;
    },
    build: function build(a, c) {
      var ic = iconPick(c, chance(0.45));
      if (!ic) return null;
      var s = travel(a, ic.rect.left + ic.rect.width / 2, true);
      s.push({
        anim: 'crouch',
        dur: 220
      });
      s.push({
        jump: function jump(b) {
          return underIcon(b, ic);
        },
        h: 30
      });
      s.push({
        anim: 'scratch',
        dur: 700,
        tick: function tick(b, t) {
          if (!b._si || t - b._si > 300 || t < b._si) {
            b._si = t;
            poke(ic.el, 'lpet-wobble', 500);
          }
        }
      });
      if (canStash(ic.el) && chance(0.6)) return s.concat(houseTail(a, ic.el, 12));
      s.push({
        call: function call(b) {
          b.carry = grab(ic.el, {
            maxW: 12 * b.ps,
            maxMs: 30000
          });
          b.world.sound('pop', b);
        }
      });
      s.push({
        anim: 'crouch',
        dur: 160
      });
      s.push({
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      });
      s = s.concat(carryPhase(a, true));
      if (chance(0.5)) s.push({
        anim: 'dance',
        dur: 1500
      });
      s = s.concat(travel(a, ic.rect.left + ic.rect.width / 2, false));
      s.push({
        anim: 'crouch',
        dur: 200
      });
      s.push({
        jump: function jump(b) {
          return underIcon(b, ic);
        },
        h: 30
      });
      s.push({
        call: function call(b) {
          if (b.carry) {
            release(b.carry, true);
            b.carry = null;
          }
          pop('sparkle', ic.rect.left + ic.rect.width / 2, ic.rect.bottom, {
            life: 900
          });
        }
      });
      s.push({
        anim: 'happy',
        dur: 900
      });
      s.push({
        anim: 'crouch',
        dur: 160
      });
      s.push({
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      });
      return s;
    }
  });
  function titleTargets(c) {
    var list = [];
    var i;
    for (i = 0; i < c.scan.titles.length; i++) list.push(c.scan.titles[i]);
    for (i = 0; i < c.scan.cards.length; i++) {
      var t = c.scan.cards[i].title;
      if (t && !c.scan.cards[i].focus) {
        var r = t.getBoundingClientRect();
        if (r.width > 20 && r.top < viewport().h - 20) list.push({
          el: t,
          rect: r,
          card: true
        });
      }
    }
    return list;
  }
  registerBehavior('bite_title', {
    // кусает название, срывает его, треплет и роняет (название «прирастает» обратно)
    weight: function weight(c) {
      return c.settings.allowTitles && titleTargets(c).length ? (5 + c.traits.mischief * 5 + c.e.anger * 0.05) * (c.mischief || 1) : 0;
    },
    build: function build(a, c) {
      var tt = pick(titleTargets(c));
      if (!tt) return null;
      var tw = Math.min(tt.rect.width, 260);
      var relX = tw * rand(0.15, 0.6);
      var s = travel(a, tt.rect.left + relX, true);
      s.push({
        anim: 'crouch',
        dur: 220
      });
      s.push({
        jump: function jump() {
          var r = rectOf(tt.el);
          return r ? {
            x: r.left + relX,
            y: r.top + 2,
            el: tt.el,
            relX: relX,
            dy: 2,
            kind: 'title'
          } : null;
        }
      });
      for (var i = 0; i < 2; i++) {
        s.push({
          anim: 'eat',
          dur: 600
        });
        s.push({
          call: function call(b) {
            poke(tt.el, 'lpet-wobble', 600);
            b.world.sound(b.pet.species === 'cat' ? 'hiss' : 'bark', b);
          }
        });
      }
      s.push({
        call: function call(b) {
          b.carry = grab(tt.el, {
            maxW: 34 * b.ps,
            maxMs: 25000
          });
          pop('dust', b.x, b.y, {
            motion: 'drop',
            life: 700
          });
        }
      });
      s.push({
        anim: 'crouch',
        dur: 160
      });
      s.push({
        jump: function jump(b) {
          return floorTarget(b.x + (chance(0.5) ? 120 : -120), b);
        }
      });
      // треплет добычу
      s.push({
        anim: 'angry',
        dur: 1400,
        tick: function tick(b) {
          b.sway = Math.sin((b.stepT || 0) / 50) * 12;
        }
      });
      s.push({
        call: function call(b) {
          b.sway = 0;
        }
      });
      s = s.concat(carryPhase(a, true));
      s.push({
        call: function call(b) {
          if (b.carry) {
            drop(b.carry);
            b.carry = null;
          }
          b.world.sound('bonk', b);
        }
      });
      s.push({
        anim: chance(0.5) ? 'happy' : 'sit',
        dur: 1200
      });
      return s;
    }
  });
  registerBehavior('carry_button', {
    // берёт в зубы кнопку («Ещё», кнопку карточки), переносит и возвращает
    weight: function weight(c) {
      return c.settings.allowClimb && c.scan.buttons.length ? (3.5 + c.traits.mischief * 4) * (c.mischief || 1) : 0;
    },
    build: function build(a, c) {
      var bt = pick(c.scan.buttons.filter(function (b) {
        return !b.focus;
      }));
      if (!bt) return null;
      var s = travel(a, bt.rect.left + bt.rect.width / 2, true);
      s.push({
        anim: 'crouch',
        dur: 200
      });
      s.push({
        jump: function jump() {
          var r = rectOf(bt.el);
          return r ? onEl(bt.el, r, 0.5, 0, 'button') : null;
        }
      });
      s.push({
        anim: 'eat',
        dur: 700
      });
      if (canStash(bt.el)) return s.concat(houseTail(a, bt.el, 24));
      s.push({
        call: function call(b) {
          b.carry = grab(bt.el, {
            maxW: 24 * b.ps,
            maxMs: 25000
          });
        }
      });
      s = s.concat(carryPhase(a, false));
      s = s.concat(travel(a, bt.rect.left + bt.rect.width / 2, true));
      s.push({
        call: function call(b) {
          if (b.carry) {
            release(b.carry, true);
            b.carry = null;
          }
        }
      });
      s.push({
        anim: 'happy',
        dur: 900
      });
      return s;
    }
  });

  // Цель прыжка на конкретный элемент (постер открытого фильма и т.п.)
  function perchOn(el, x) {
    var r = rectOf(el);
    if (!r) return null;
    return perchTarget({
      el: el,
      rect: r,
      kind: 'card'
    }, x == null ? r.left + r.width / 2 : x);
  }

  // ---------- Спокойные ситуации ----------

  registerBehavior('groom', {
    // умывается: сидит и «облизывает лапу»
    weight: function weight(c) {
      return 7;
    },
    build: function build(a) {
      return [{
        anim: 'sit',
        dur: 500
      }, {
        anim: 'sit',
        dur: randInt(2000, 3500),
        tick: function tick(b, t) {
          b.squash = 1 + Math.sin(t / 90) * 0.035;
          b.rot = Math.sin(t / 180) * 4 * b.facing;
          b.dirty = true;
        }
      }, {
        call: function call(b) {
          b.squash = 1;
          b.rot = 0;
        }
      }, {
        anim: 'sit',
        dur: 800
      }];
    }
  });
  registerBehavior('stretch', {
    // потягивается: вытягивается вперёд, потом зевает
    weight: function weight(c) {
      return 5 + (c.sleepy > 40 ? 4 : 0);
    },
    build: function build(a) {
      return [{
        anim: 'crouch',
        dur: 900,
        tick: function tick(b, t) {
          b.squash = 0.9 + Math.min(1, t / 600) * 0.05;
          b.dirty = true;
        }
      }, {
        call: function call(b) {
          b.squash = 1;
        }
      }, {
        anim: 'yawn',
        dur: 1200
      }, {
        anim: 'sit',
        dur: 1200
      }];
    }
  });
  registerBehavior('watch_focus', {
    // следит за тем, что выбирает пользователь
    weight: function weight(c) {
      return c.focus ? 8 : 0;
    },
    build: function build(a) {
      var look = function look(b) {
        var f = focused$1();
        if (f) b.facing = f.rect.left + f.rect.width / 2 > b.x ? 1 : -1;
        b.dirty = true;
      };
      var s = [{
        call: look
      }, {
        anim: 'sit',
        dur: 1500
      }, {
        call: look
      }, {
        anim: 'sit',
        dur: 1500
      }];
      if (chance(0.4)) s.push({
        call: function call(b) {
          bubble(chance(0.5) ? 'heart' : 'question', b.headX(), b.headY() - 30, 1300);
        }
      }, {
        anim: 'happy',
        dur: 700
      });
      s.push({
        call: look
      }, {
        anim: 'sit',
        dur: 1800
      });
      return s;
    }
  });
  registerBehavior('knead', {
    // мнёт баннер лапками, как подушку, и укладывается
    weight: function weight(c) {
      return c.anchored && c.species === 'cat' ? 6 : 0;
    },
    build: function build(a) {
      return [{
        anim: 'crouch',
        dur: 1800,
        tick: function tick(b, t) {
          b.squash = 1 + (Math.floor(t / 220) % 2 ? 0.04 : -0.03);
          b.dirty = true;
        }
      }, {
        call: function call(b) {
          b.squash = 1;
          pop('heart', b.headX(), b.headY() - 10, {
            life: 900
          });
        }
      }, {
        anim: 'lie',
        dur: randInt(3000, 6000)
      }];
    }
  });
  registerBehavior('bug_hunt', {
    // заметил «мошку» на баннере: следит, подкрадывается, прыгает
    weight: function weight(c) {
      return 4 + c.e.playful * 0.04;
    },
    build: function build(a) {
      var bx = 0;
      var by = 0;
      return [{
        call: function call(b) {
          bx = b.x + 40 * b.ps * b.facing;
          by = b.y - 30 * b.ps;
          pop('sparkle', bx, by, {
            life: 2600
          });
        }
      }, {
        anim: 'sit',
        dur: 600
      }, {
        anim: 'crouch',
        dur: 1400,
        tick: function tick(b, t) {
          b.rot = Math.sin(t / 60) * 2;
          b.dirty = true;
        }
      }, {
        call: function call(b) {
          b.rot = 0;
        }
      }, {
        jump: function jump(b) {
          return {
            x: b.x + 6 * b.ps * b.facing,
            y: b.y,
            el: b.anchor ? b.anchor.el : null,
            relX: b.anchor ? b.anchor.dx + 6 * b.ps * b.facing : 0,
            dy: 0,
            kind: b.anchor ? b.anchor.kind : null
          };
        },
        h: 50
      }, {
        call: function call(b) {
          bubble(chance(0.5) ? 'question' : 'exclaim', b.headX(), b.headY() - 30, 1000);
        }
      }, {
        anim: 'sit',
        dur: 1200
      }];
    }
  });
  registerBehavior('bring_poster', {
    // приносит «подарок»: снимает постер с баннера и тащит в зубах к тому, что выбрал пользователь
    weight: function weight(c) {
      return 0;
    },
    build: function build(a, c) {
      var cards = c.scan.cards.filter(function (cd) {
        return !cd.focus && inZone(cd.rect);
      });
      if (!cards.length) return null;
      var cd = pick(cards);
      var img = cd.view.querySelector('img') || cd.view;
      var home = cd.rect.left + cd.rect.width / 2;
      var s = travel(a, home, true);
      s.push({
        anim: 'crouch',
        dur: 200
      });
      s.push({
        jump: function jump(b) {
          var r = rectOf(cd.view);
          return r ? onEl(cd.view, r, 0.5, 0, 'card') : null;
        }
      });
      s.push({
        anim: 'eat',
        dur: 800,
        tick: function tick(b, t) {
          if (!b._bp || t - b._bp > 300 || t < b._bp) {
            b._bp = t;
            poke(cd.view, 'lpet-wobble', 400);
          }
        }
      });
      s.push({
        call: function call(b) {
          b.carry = grab(img, {
            maxW: 22 * b.ps,
            maxMs: 30000
          });
          b.world.sound('pop', b);
        }
      });
      s.push({
        call: function call(b) {
          var f = focused$1();
          b._giftX = f ? f.rect.left + f.rect.width / 2 : vw$4() / 2;
        }
      });
      s.push({
        anim: 'walk',
        dur: 1
      });
      s.push({
        call: function call(b) {
          var steps = travel(b, b._giftX, false);
          steps.push({
            face: 'center'
          }, {
            call: function call(bb) {
              label(t('pet_m_present'), bb.headX(), bb.headY() - 34, 2600);
              burst('heart', bb.headX(), bb.headY(), 3);
            }
          }, {
            anim: 'hold',
            dur: 2600
          }, {
            anim: 'happy',
            dur: 900
          });
          steps.push({
            call: function call(bb) {
              if (bb.carry) {
                release(bb.carry, true);
                bb.carry = null;
              }
            }
          }, {
            anim: 'sit',
            dur: 1200
          });
          b.script.splice.apply(b.script, [b.step + 1, 0].concat(steps));
        }
      });
      return s;
    }
  });

  // ---------- Домик: утащить вещь к себе ----------
  // Хвост сценария: вещь в зубы (оригинал полностью пропадает), спуск на пол, бег к домику,
  // вещь заезжает в домик. Вернуть — кнопка «Вернуть вещи» (см. stash.js).
  function houseTail(a, el, maxW) {
    var s = [];
    s.push({
      call: function call(b) {
        want(true);
        b.carry = grab(el, {
          maxW: (maxW || 20) * b.ps,
          maxMs: 45000
        });
        b.world.sound('pop', b);
      }
    });
    s.push({
      anim: 'crouch',
      dur: 160
    });
    s.push({
      jump: function jump(b) {
        return {
          x: b.x,
          y: floorY()
        };
      }
    });
    if (spot().head) return s.concat(enterHeadIcon());
    s.push({
      walk: function walk(b) {
        return spot().x - 16 * b.ps;
      },
      anim: 'run'
    });
    s.push({
      face: 1
    });
    s.push({
      anim: 'crouch',
      dur: 350
    });
    s.push({
      call: function call(b) {
        var sp = spot();
        if (b.carry) {
          stow(b.carry, sp.x, sp.y, function (orig) {
            return add(orig);
          });
          b.carry = null;
        }
        setTimeout(function () {
          want(false);
        }, 600);
      }
    });
    s.push({
      wait: 450,
      anim: 'sit'
    });
    s.push({
      face: -1
    });
    s.push({
      call: function call(b) {
        var g = isGrumpy(b.pet);
        label(t(g ? 'pet_mine_g' : 'pet_mine'), b.headX(), b.headY() - 30, 2400);
        burst('sparkle', b.headX(), b.headY(), 3);
      }
    });
    s.push({
      anim: isGrumpy(a.pet) ? 'angry' : 'dance',
      dur: 1300
    });
    s.push({
      anim: 'sit',
      dur: 1200
    });
    return s;
  }

  // Заносит добычу в свой домик — иконку Lampa Pet в шапке: бежит под иконку, подпрыгивает,
  // «протискивается» внутрь вместе с вещью (уменьшается и пропадает), внутри возится
  // (иконка трясётся), потом выглядывает и спрыгивает вниз.
  function enterHeadIcon(a) {
    var s = [];
    var hiRect = function hiRect() {
      var sp = spot();
      return sp.head ? sp.rect : null;
    };
    s.push({
      walk: function walk(b) {
        var r = hiRect();
        return r ? r.left + r.width / 2 : b.x;
      },
      anim: 'run'
    });
    s.push({
      anim: 'crouch',
      dur: 300
    });
    s.push({
      jump: function jump(b) {
        var sp = spot();
        if (!sp.head) return {
          x: b.x,
          y: floorY()
        };
        var r = sp.rect;
        // зависает прямо под входом (без якоря — иконка в шапке не «поверхность»)
        return {
          x: r.left + r.width / 2,
          y: r.bottom + 22 * b.ps
        };
      },
      h: 30
    });
    s.push({
      call: function call(b) {
        b.anchor = null;
      }
    });
    // заходит внутрь: тянется к иконке и «втягивается»
    s.push({
      anim: 'scratch',
      dur: 550,
      tick: function tick(b, tt) {
        var sp = spot();
        if (sp.head && (!b._hp || tt - b._hp > 260 || tt < b._hp)) {
          b._hp = tt;
          poke(sp.el, 'lpet-wobble', 300);
        }
      }
    });
    s.push({
      call: function call(b) {
        var sp = spot();
        if (b.carry) {
          stow(b.carry, sp.x, sp.y, function (orig) {
            return add(orig);
          });
          b.carry = null;
        }
        b._enterY = b.y;
      }
    });
    s.push({
      anim: 'jump',
      dur: 420,
      tick: function tick(b, tt) {
        var k = Math.min(1, tt / 420);
        var sp = spot();
        b.squash = 1 - k * 0.6;
        b.el.style.opacity = String(1 - k);
        if (sp.head) b.y = b._enterY - (b._enterY - (sp.rect.top + sp.rect.height * 0.8)) * k;
        b.dirty = true;
      }
    });
    // внутри: иконка трясётся, вылетают искорки
    s.push({
      anim: 'sit',
      dur: 1500,
      tick: function tick(b, tt) {
        b.el.style.opacity = '0';
        var sp = spot();
        if (sp.head && (!b._hq || tt - b._hq > 350 || tt < b._hq)) {
          b._hq = tt;
          poke(sp.el, 'lpet-wobble', 340);
          pop(chance(0.5) ? 'sparkle' : 'heart', sp.x, sp.y - 4, {
            life: 900,
            spread: 10
          });
        }
      }
    });
    // выглядывает и спрыгивает
    s.push({
      call: function call(b) {
        var sp = spot();
        b.anchor = null;
        if (sp.head) {
          b.x = sp.x;
          b.y = sp.rect.bottom + 18 * b.ps;
        }
        b.el.style.opacity = '1';
        b.squash = 1;
        b.dirty = true;
        setTimeout(function () {
          want(false);
        }, 300);
      }
    });
    s.push({
      jump: function jump(b) {
        return {
          x: b.x + 30 * b.ps * (b.x > viewport().w / 2 ? -1 : 1),
          y: floorY()
        };
      }
    });
    s.push({
      face: 'center'
    });
    s.onDone = null;
    return s;
  }

  // Утащить конкретный элемент (кнопку/постер/иконку) — для мести после тряски и т.п.
  function stealToHouse(a, el, kind) {
    var r = rectOf(el);
    if (!r || !canStash(el)) return null;
    var s = travel(a, r.left + r.width / 2, true);
    s.push({
      anim: 'crouch',
      dur: 200
    });
    if (kind === 'icon') s.push({
      jump: function jump(b) {
        return underIcon(b, {
          el: el,
          rect: r
        });
      },
      h: 30
    });else s.push({
      jump: function jump(b) {
        var rr = rectOf(el);
        return rr ? onEl(el, rr, 0.5, 0, kind === 'card' ? 'card' : 'button') : null;
      }
    });
    s.push({
      anim: 'scratch',
      dur: 600,
      tick: function tick(b, tt) {
        if (!b._st || tt - b._st > 250 || tt < b._st) {
          b._st = tt;
          poke(el, 'lpet-wobble', 400);
        }
      }
    });
    return s.concat(houseTail(a, el, kind === 'card' ? 22 : 20));
  }
  registerBehavior('tear_poster', {
    // рвёт постер: прыгает на карточку, дерёт когтями, летят клочки; вредина иногда утаскивает постер в домик
    weight: function weight(c) {
      if (c.species !== 'cat' || !c.settings.allowClimb || !c.scan.cards.length) return 0;
      return (2 + c.traits.mischief * 4 + c.e.anger * 0.05) * (c.mischief || 1) * (isGrumpy(c.pet) ? 2.5 : 1);
    },
    build: function build(a, c) {
      var cards = c.scan.cards.filter(function (cd) {
        return !cd.focus && inZone(cd.rect);
      });
      if (!cards.length) return null;
      var cd = pick(cards);
      var s = travel(a, cd.rect.left + cd.rect.width / 2, true);
      s.push({
        anim: 'crouch',
        dur: 220
      });
      s.push({
        jump: function jump(b) {
          var r = rectOf(cd.view);
          return r ? onEl(cd.view, r, 0.5, 0, 'card') : null;
        }
      });
      s.push({
        call: function call(b) {
          pop('anger', b.headX(), b.headY() - 10);
          b.world.sound(b.pet.species === 'cat' ? 'hiss' : 'bark', b);
        }
      });
      s.push({
        anim: 'scratch',
        dur: 1500,
        tick: function tick(b, tt) {
          if (!b._tp || tt - b._tp > 380 || tt < b._tp) {
            b._tp = tt;
            var im = cd.view.querySelector('.card__img');
            if (im) poke(im, 'lpet-shake', 300);
            var r = rectOf(cd.view);
            if (r) shreds(r.left + r.width / 2, r.top + r.height * 0.4, 3);
          }
        }
      });
      s.push({
        call: function call() {
          scratchMarks(cd.view);
        }
      });
      var img = cd.view.querySelector('.card__img') || cd.view.querySelector('img');
      if (img && isGrumpy(a.pet) && chance(0.5) && canStash(img)) return s.concat(houseTail(a, img, 22));
      s.push({
        call: function call(b) {
          if (isGrumpy(b.pet)) label(t('pet_tear_g'), b.headX(), b.headY() - 30, 2200);
        }
      });
      s.push({
        anim: 'happy',
        dur: 900
      }, {
        anim: 'sit',
        dur: 1000
      });
      return s;
    }
  });

  // Библиотека движений: 100 коротких «номеров» питомца.
  // Каждое движение — последовательность фаз: поза спрайта + траектория (смещение, поворот,
  // растяжение) + эффекты. Движения визуальные: питомец остаётся на своей поверхности
  // (смещение ox/oy не меняет точку опоры), поэтому ничего не перекрывает и не ломает.
  //
  // Фаза: [поза, длительность мс, траектория, сила, эффект, частота эффекта мс]
  // Теги движения влияют на выбор: happy, playful, lazy, curious, angry, sleepy, silly, cat, dog, grumpy.

  var PI$1 = Math.PI;

  // ---------- Траектории (k — прогресс фазы 0..1, ms — время фазы, a — сила) ----------
  var MOT = {
    none: function none() {},
    bob: function bob(b, k, ms, a) {
      b.oy = -Math.abs(Math.sin(ms / 140)) * a;
    },
    hop: function hop(b, k, ms, a) {
      b.oy = -Math.sin(k * PI$1) * a;
      b.sy = 1 + Math.sin(k * PI$1) * 0.08;
      b.sx = 2 - b.sy;
    },
    hops: function hops(b, k, ms, a) {
      b.oy = -Math.abs(Math.sin(k * PI$1 * 3)) * a;
    },
    bounce: function bounce(b, k, ms, a) {
      b.oy = -Math.abs(Math.sin(k * PI$1 * 5)) * a * (1 - k * 0.6);
    },
    spin: function spin(b, k, ms, a) {
      b.rot = 360 * k * (a || 1);
      b.oy = -Math.sin(k * PI$1) * 6;
    },
    flip: function flip(b, k, ms, a) {
      b.rot = -360 * k;
      b.oy = -Math.sin(k * PI$1) * (a || 26);
    },
    wiggle: function wiggle(b, k, ms, a) {
      b.rot = Math.sin(ms / 70) * a;
    },
    shake: function shake(b, k, ms, a) {
      b.ox = Math.sin(ms / 28) * a;
    },
    shiver: function shiver(b, k, ms, a) {
      b.ox = Math.sin(ms / 18) * a;
      b.oy = Math.cos(ms / 23) * a * 0.5;
    },
    sway: function sway(b, k, ms, a) {
      b.rot = Math.sin(ms / 260) * a;
    },
    lean: function lean(b, k, ms, a) {
      b.rot = Math.sin(k * PI$1) * a;
    },
    tilt: function tilt(b, k, ms, a) {
      b.rot = a * Math.min(1, k * 4) * (k > 0.8 ? (1 - k) * 5 : 1);
    },
    stretch: function stretch(b, k, ms, a) {
      var s = Math.sin(k * PI$1) * a;
      b.sx = 1 + s;
      b.sy = 1 - s * 0.6;
    },
    tall: function tall(b, k, ms, a) {
      var s = Math.sin(k * PI$1) * a;
      b.sy = 1 + s;
      b.sx = 1 - s * 0.5;
    },
    squish: function squish(b, k, ms, a) {
      var s = Math.abs(Math.sin(ms / 160)) * a;
      b.sy = 1 - s;
      b.sx = 1 + s;
    },
    pulse: function pulse(b, k, ms, a) {
      var s = 1 + Math.sin(ms / 120) * a;
      b.sx = s;
      b.sy = s;
    },
    float: function float(b, k, ms, a) {
      b.oy = -a - Math.sin(ms / 300) * a * 0.5;
    },
    sink: function sink(b, k, ms, a) {
      b.sy = 1 - k * a;
      b.sx = 1 + k * a * 0.4;
    },
    rise: function rise(b, k, ms, a) {
      b.sy = 1 - (1 - k) * a;
      b.sx = 1 + (1 - k) * a * 0.4;
    },
    dash: function dash(b, k, ms, a) {
      b.ox = Math.sin(k * PI$1) * a;
    },
    back: function back(b, k, ms, a) {
      b.ox = -Math.sin(k * PI$1) * a;
    },
    pace: function pace(b, k, ms, a) {
      b.ox = Math.sin(k * PI$1 * 2) * a;
      b.facing = Math.cos(k * PI$1 * 2) > 0 ? b._f0 : -b._f0;
    },
    roll: function roll(b, k, ms, a) {
      b.rot = 360 * k;
      b.ox = (k - 0.5) * a;
      b.oy = -Math.sin(k * PI$1) * 4;
    },
    wobble: function wobble(b, k, ms, a) {
      b.rot = Math.sin(ms / 90) * a * (1 - k);
    },
    nod: function nod(b, k, ms, a) {
      b.rot = Math.max(0, Math.sin(ms / 110)) * a;
    },
    peek: function peek(b, k, ms, a) {
      b.sy = 0.6 + Math.sin(k * PI$1) * 0.4;
      b.oy = 0;
    },
    vanish: function vanish(b, k) {
      b.alpha = 1 - k;
    },
    appear: function appear(b, k) {
      b.alpha = k;
    },
    orbit: function orbit(b, k, ms, a) {
      b.ox = Math.cos(k * PI$1 * 2) * a;
      b.oy = -Math.abs(Math.sin(k * PI$1 * 2)) * a * 0.5;
    },
    zigzag: function zigzag(b, k, ms, a) {
      b.ox = Math.sin(k * PI$1 * 4) * a;
      b.oy = -Math.abs(Math.sin(k * PI$1 * 8)) * 5;
    },
    moon: function moon(b, k, ms, a) {
      b.ox = -k * a;
      b.oy = -Math.abs(Math.sin(ms / 160)) * 2;
    },
    headbang: function headbang(b, k, ms, a) {
      b.rot = (Math.sin(ms / 90) > 0 ? 1 : -0.3) * a;
    },
    sneeze: function sneeze(b, k, ms, a) {
      b.rot = k < 0.7 ? -k * a : a * 1.5 * (1 - k) * 3;
      b.ox = k > 0.7 ? -(1 - k) * 12 : 0;
    },
    hiccup: function hiccup(b, k, ms, a) {
      b.oy = ms % 700 < 90 ? -a : 0;
    },
    loaf: function loaf(b, k, ms, a) {
      b.sy = 1 - a;
      b.sx = 1 + a * 0.6;
    },
    tremble: function tremble(b, k, ms, a) {
      b.ox = (Math.random() - 0.5) * a;
      b.oy = (Math.random() - 0.5) * a * 0.4;
    },
    kick: function kick(b, k, ms, a) {
      b.rot = Math.sin(ms / 50) * a;
      b.oy = -2;
    }
  };

  // ---------- 100 движений ----------
  // [id, теги, фазы, реплика (ключ lang, необяз.)]
  function P$3(pose, ms, mot, a, fxId, every) {
    return [pose, ms, mot || 'none', a || 0, fxId || null, every || 0];
  }
  var MOVES = [['zoomies', 'playful happy', [P$3('crouch', 300, 'squish', 0.1), P$3('run', 1600, 'zigzag', 60, 'dust', 260), P$3('land', 300, 'wobble', 8)]], ['tail_chase', 'playful silly cat dog', [P$3('run', 1800, 'spin', 3, 'sparkle', 500), P$3('sit', 600, 'wobble', 10, 'question', 0)]], ['backflip', 'playful happy', [P$3('crouch', 350, 'sink', 0.2), P$3('jump', 650, 'flip', 34, 'star', 300), P$3('land', 300, 'squish', 0.15)]], ['frontflip', 'playful', [P$3('crouch', 300, 'sink', 0.15), P$3('jump', 600, 'spin', 1), P$3('happy', 600, 'hop', 6)]], ['happy_dance', 'happy', [P$3('dance', 2000, 'bounce', 10, 'note', 400)]], ['shuffle', 'happy silly', [P$3('dance', 1600, 'pace', 14, 'note', 500)]], ['moonwalk', 'silly happy', [P$3('walk', 1800, 'moon', 40, 'sparkle', 700), P$3('happy', 500, 'spin', 1)]], ['headbang', 'silly happy', [P$3('dance', 1500, 'headbang', 14, 'note', 350)]], ['robot', 'silly', [P$3('idle', 400, 'tilt', 12), P$3('idle', 400, 'tilt', -12), P$3('sit', 400, 'squish', 0.1), P$3('idle', 500, 'tall', 0.12)]], ['wave', 'happy social', [P$3('beg', 1400, 'sway', 8, 'heart', 600)]], ['bow', 'happy social', [P$3('crouch', 700, 'lean', -14), P$3('sit', 600, 'none')]], ['curtsy', 'happy', [P$3('crouch', 500, 'sink', 0.15), P$3('happy', 600, 'rise', 0.15, 'sparkle', 400)]], ['stretch_long', 'lazy sleepy', [P$3('crouch', 1200, 'stretch', 0.22), P$3('yawn', 1000, 'tall', 0.06)]], ['big_yawn', 'sleepy lazy', [P$3('yawn', 1500, 'tall', 0.1, 'zzz', 900)]], ['loaf', 'lazy cat', [P$3('lie', 2500, 'loaf', 0.12)]], ['melt', 'lazy sleepy', [P$3('lie', 1800, 'sink', 0.25), P$3('lie', 1200, 'none', 0, 'zzz', 700)]], ['roll_over', 'playful happy', [P$3('lie', 400, 'none'), P$3('fall', 900, 'roll', 16, 'heart', 450), P$3('lie', 700, 'wiggle', 5)]], ['belly_up', 'happy lazy', [P$3('fall', 1800, 'wiggle', 6, 'heart', 600)]], ['wiggle_butt', 'playful cat', [P$3('crouch', 1300, 'wiggle', 6), P$3('jump', 450, 'hop', 22), P$3('land', 250, 'none')]], ['pounce_air', 'playful curious', [P$3('crouch', 700, 'wiggle', 5), P$3('jump', 450, 'hop', 28), P$3('scratch', 600, 'kick', 10, 'sparkle', 300)]], ['bat_air', 'playful cat', [P$3('scratch', 1300, 'kick', 12, 'dust', 350)]], ['bunny_kicks', 'playful cat', [P$3('fall', 1500, 'kick', 18, 'dust', 300), P$3('lie', 500, 'none')]], ['knead', 'happy cat', [P$3('sit', 1800, 'squish', 0.05, 'heart', 700)]], ['groom_face', 'lazy cat', [P$3('scratch', 1400, 'nod', 8)]], ['groom_back', 'lazy cat', [P$3('lie', 1500, 'tilt', -18), P$3('sit', 400, 'none')]], ['scratch_ear', 'silly cat dog', [P$3('scratch', 1400, 'shake', 2.5, 'dust', 400)]], ['sneeze', 'silly', [P$3('idle', 900, 'sneeze', 12), P$3('scared', 250, 'hop', 8, 'sweat', 0)]], ['hiccups', 'silly', [P$3('sit', 2600, 'hiccup', 7, 'question', 1300)]], ['head_tilt', 'curious', [P$3('idle', 1400, 'tilt', 16, 'question', 0)]], ['double_tilt', 'curious', [P$3('idle', 700, 'tilt', 15), P$3('idle', 700, 'tilt', -15, 'question', 0)]], ['sniff_around', 'curious dog', [P$3('sniff', 1800, 'pace', 18, 'dust', 500)]], ['peekaboo', 'playful silly', [P$3('lie', 600, 'peek', 0), P$3('peek', 900, 'hop', 5, 'exclaim', 0), P$3('happy', 500, 'none')]], ['hide_paws', 'silly', [P$3('back', 1400, 'shiver', 1.5), P$3('peek', 700, 'none', 0, 'question', 0)]], ['shiver', 'scared', [P$3('scared', 1500, 'shiver', 3, 'sweat', 500)]], ['puff_up', 'angry grumpy cat', [P$3('hiss', 1200, 'pulse', 0.06, 'anger', 450)]], ['stomp', 'angry grumpy', [P$3('angry', 1400, 'hops', 6, 'anger', 500)]], ['tantrum', 'angry grumpy', [P$3('fall', 1600, 'kick', 20, 'anger', 300), P$3('angry', 500, 'none')]], ['grumble', 'angry grumpy', [P$3('back', 1600, 'sway', 4, 'anger', 700)]], ['side_eye', 'grumpy curious', [P$3('idle', 400, 'none'), P$3('back', 900, 'tilt', 6), P$3('idle', 600, 'none', 0, 'anger', 0)]], ['pout', 'grumpy sad', [P$3('sad', 1800, 'sink', 0.06)]], ['sad_sigh', 'sad', [P$3('sad', 1400, 'sink', 0.08, 'tear', 0), P$3('sit', 500, 'rise', 0.08)]], ['cheer', 'happy', [P$3('happy', 1400, 'hops', 18, 'star', 350)]], ['victory', 'happy', [P$3('beg', 800, 'tall', 0.12, 'star', 300), P$3('dance', 900, 'spin', 1)]], ['jump_joy', 'happy', [P$3('jump', 500, 'hop', 30, 'heart', 0), P$3('happy', 400, 'none'), P$3('jump', 500, 'hop', 22, 'heart', 0)]], ['heart_burst', 'happy social', [P$3('love', 1500, 'pulse', 0.05, 'heart', 220)]], ['blow_kiss', 'happy social', [P$3('love', 1000, 'lean', 10, 'heart', 300), P$3('happy', 400, 'none')]], ['shy', 'social', [P$3('love', 1200, 'sway', 5), P$3('back', 700, 'none', 0, 'heart', 0)]], ['beg_spin', 'happy dog', [P$3('beg', 700, 'none'), P$3('beg', 900, 'spin', 1, 'sparkle', 400)]], ['play_bow', 'playful dog', [P$3('crouch', 900, 'lean', -10), P$3('jump', 400, 'hop', 18), P$3('happy', 400, 'none')]], ['bark_bark', 'dog angry', [P$3('bark', 600, 'hop', 5, 'exclaim', 0), P$3('bark', 600, 'hop', 5)]], ['howl', 'dog sad silly', [P$3('beg', 1800, 'tall', 0.1, 'note', 450)]], ['tail_wag', 'happy dog', [P$3('happy', 1600, 'wiggle', 7, 'heart', 700)]], ['dig', 'dog curious', [P$3('scratch', 1600, 'shake', 2, 'dust', 200)]], ['zoom_circle', 'playful', [P$3('run', 1600, 'orbit', 34, 'dust', 300)]], ['twirl', 'happy', [P$3('dance', 900, 'spin', 2, 'sparkle', 300)]], ['spin_slow', 'silly', [P$3('idle', 1600, 'spin', 1)]], ['dizzy', 'silly', [P$3('run', 900, 'spin', 3), P$3('fall', 900, 'wobble', 14, 'star', 300)]], ['tumble', 'silly playful', [P$3('fall', 900, 'roll', 30, 'dust', 300), P$3('sit', 500, 'wobble', 8)]], ['slip_recover', 'silly', [P$3('scared', 300, 'lean', 25), P$3('fall', 400, 'none', 0, 'sweat', 0), P$3('happy', 500, 'hop', 6)]], ['tiptoe', 'curious silly', [P$3('walk', 1600, 'dash', 26), P$3('sit', 400, 'none')]], ['sneak', 'curious cat', [P$3('crouch', 1800, 'dash', 30), P$3('peek', 500, 'none', 0, 'exclaim', 0)]], ['scout', 'curious', [P$3('idle', 500, 'tall', 0.12), P$3('idle', 600, 'tilt', 10), P$3('idle', 600, 'tilt', -10, 'question', 0)]], ['periscope', 'curious silly', [P$3('beg', 1300, 'tall', 0.22), P$3('sit', 400, 'none')]], ['meditate', 'lazy', [P$3('sit', 2200, 'float', 6, 'sparkle', 700)]], ['levitate', 'silly', [P$3('sit', 1800, 'float', 12, 'sparkle', 450), P$3('land', 300, 'none')]], ['nap_short', 'sleepy lazy', [P$3('lie', 500, 'sink', 0.1), P$3('sleep', 2400, 'none', 0, 'zzz', 800), P$3('yawn', 600, 'none')]], ['nod_off', 'sleepy', [P$3('sit', 2000, 'nod', 10, 'zzz', 1000), P$3('scared', 250, 'hop', 6, 'exclaim', 0)]], ['sleep_twitch', 'sleepy', [P$3('sleep', 2400, 'tremble', 2, 'zzz', 900)]], ['dream', 'sleepy', [P$3('sleep', 2600, 'none', 0, 'cloud', 900)]], ['wake_stretch', 'sleepy', [P$3('yawn', 800, 'tall', 0.1), P$3('crouch', 900, 'stretch', 0.18), P$3('happy', 400, 'hop', 6)]], ['shake_off', 'silly', [P$3('idle', 900, 'shake', 4, 'dust', 200)]], ['wet_dog_shake', 'dog silly', [P$3('idle', 1000, 'shiver', 5, 'sweat', 150)]], ['chew', 'lazy', [P$3('eat', 1500, 'squish', 0.04)]], ['lick_lips', 'happy', [P$3('eat', 900, 'nod', 5, 'heart', 0)]], ['hungry_look', 'sad', [P$3('beg', 1600, 'sway', 4, 'question', 700)]], ['catch_fly', 'playful curious', [P$3('idle', 600, 'tilt', 12, 'dust', 0), P$3('jump', 400, 'hop', 26), P$3('eat', 600, 'none', 0, 'exclaim', 0)]], ['chase_sparkle', 'playful', [P$3('run', 1300, 'zigzag', 40, 'sparkle', 250), P$3('jump', 400, 'hop', 20)]], ['star_gaze', 'curious lazy', [P$3('beg', 1600, 'tilt', -8, 'star', 600)]], ['sing', 'happy silly', [P$3('beg', 1800, 'sway', 7, 'note', 300)]], ['drummer', 'silly happy', [P$3('scratch', 1500, 'hops', 4, 'note', 250)]], ['guitar', 'silly happy', [P$3('sit', 1600, 'headbang', 8, 'note', 280)]], ['conductor', 'silly', [P$3('beg', 1600, 'sway', 12, 'note', 400)]], ['jumping_jacks', 'playful silly', [P$3('jump', 1600, 'hops', 14, 'sweat', 700)]], ['pushups', 'silly', [P$3('crouch', 1600, 'squish', 0.12, 'sweat', 700)]], ['yoga', 'lazy silly', [P$3('crouch', 800, 'stretch', 0.25), P$3('beg', 900, 'tall', 0.15, 'sparkle', 0)]], ['ninja', 'playful silly', [P$3('crouch', 500, 'sink', 0.2), P$3('jump', 500, 'flip', 30), P$3('crouch', 500, 'none', 0, 'flash', 0)]], ['superhero', 'happy silly', [P$3('jump', 500, 'hop', 20), P$3('jump', 900, 'float', 18, 'star', 300), P$3('land', 300, 'none')]], ['statue', 'silly', [P$3('beg', 1800, 'none'), P$3('happy', 300, 'hop', 4)]], ['mime_box', 'silly', [P$3('beg', 700, 'dash', 6), P$3('beg', 700, 'back', 6), P$3('idle', 500, 'none', 0, 'question', 0)]], ['bubble_blow', 'silly happy', [P$3('sit', 1600, 'pulse', 0.04, 'cloud', 500)]], ['magic_trick', 'silly', [P$3('beg', 500, 'none'), P$3('idle', 400, 'vanish'), P$3('idle', 300, 'none', 0, 'sparkle', 0), P$3('happy', 500, 'appear')]], ['teleport', 'silly', [P$3('crouch', 300, 'vanish', 0, 'portal', 0), P$3('idle', 300, 'appear', 0, 'sparkle', 0)]], ['shadow_box', 'angry playful', [P$3('angry', 1400, 'dash', 8, 'flash', 350)]], ['karate_chop', 'angry silly', [P$3('beg', 400, 'tall', 0.1), P$3('scratch', 400, 'lean', 20, 'flash', 0), P$3('happy', 400, 'none')]], ['proud_pose', 'happy grumpy', [P$3('sit', 1500, 'tall', 0.1, 'sparkle', 600)]], ['ignore_you', 'grumpy', [P$3('back', 2200, 'none', 0, 'anger', 1100)]], ['judge_you', 'grumpy curious', [P$3('idle', 1800, 'tilt', -6), P$3('sit', 400, 'none')]], ['knock_air', 'grumpy cat silly', [P$3('scratch', 600, 'lean', 14), P$3('idle', 600, 'none', 0, 'exclaim', 0), P$3('scratch', 500, 'lean', 14)]], ['purr_motor', 'happy cat', [P$3('love', 1800, 'shiver', 0.8, 'heart', 500)]], ['cuddle_self', 'lazy happy', [P$3('lie', 1800, 'squish', 0.05, 'heart', 800)]]];

  // ---------- Свои анимации для каждого движения (мини-язык) ----------
  // '@fps вид e=глаза m=рот ea=уши t=хвост hx/hy=голова by/bx=тело p=лапы sh=дрожь lg=ноги pr=предмет bl tr to br'
  // кадры через '|' (каждый наследует предыдущий), фазы через '||'
  var EYE = {
    o: 'open',
    c: 'closed',
    h: 'happy',
    d: 'dizzy',
    l: 'heart',
    w: 'wide',
    a: 'angry',
    s: 'sad'
  };
  var MOUTH = {
    o: 'open',
    s: 'smile',
    n: 'none'
  };
  var EAR = {
    u: 'up',
    d: 'down',
    b: 'back'
  };
  var KINDS$1 = {
    stand: 1,
    jump: 1,
    sit: 1,
    lie: 1,
    sleep: 1,
    rear: 1,
    fall: 1,
    back: 1
  };
  var LEGS = {
    w1: [[2, 0], [-1, 1], [-2, 0], [1, 1]],
    w2: [[-1, 0], [2, 0], [1, 0], [-2, 0]],
    up: [[1, 2], [0, 2], [-1, 2], [0, 2]],
    kf: [[3, 2], [1, 0], [-1, 0], [0, 0]],
    kb: [[1, 0], [0, 0], [-3, 2], [-1, 0]],
    wide: [[3, 0], [2, 0], [-3, 0], [-2, 0]],
    tip: [[0, 1], [0, 1], [0, 1], [0, 1]],
    lift: [[2, 3], [0, 0], [0, 0], [0, 0]],
    cr: [[1, -1], [1, -1], [-1, -1], [-1, -1]]
  };
  var NUM = {
    t: 'tail',
    hx: 'hdx',
    hy: 'hdy',
    by: 'by',
    bx: 'bx',
    p: 'paws',
    sh: 'shake',
    br: 'breathe'
  };
  var FLAG = {
    bl: 'blush',
    tr: 'tear',
    to: 'tongue'
  };
  function parseAnim(src) {
    var fps = 4;
    var cur = {};
    var frames = src.split('|').map(function (fr) {
      var o = {};
      for (var k in cur) o[k] = cur[k];
      fr.trim().split(/\s+/).forEach(function (tk) {
        if (!tk) return;
        if (tk.charAt(0) === '@') {
          fps = +tk.slice(1);
          return;
        }
        if (KINDS$1[tk]) {
          o.kind = tk;
          return;
        }
        if (FLAG[tk]) {
          o[FLAG[tk]] = true;
          return;
        }
        if (tk.charAt(0) === '-' && FLAG[tk.slice(1)]) {
          o[FLAG[tk.slice(1)]] = false;
          return;
        }
        var eq = tk.indexOf('=');
        if (eq < 0) throw new Error('anim token ' + tk);
        var key = tk.slice(0, eq);
        var v = tk.slice(eq + 1);
        if (key === 'e') o.eyes = EYE[v] || v;else if (key === 'm') o.mouth = MOUTH[v] || v;else if (key === 'ea') o.ears = EAR[v] || v;else if (key === 'lg') o.legs = v === '-' ? null : LEGS[v];else if (key === 'pr') o.prop = v === '-' ? null : v;else if (NUM[key]) o[NUM[key]] = +v;else throw new Error('anim key ' + key);
      });
      cur = o;
      return o;
    });
    return {
      fps: fps,
      frames: frames
    };
  }
  var SPECS = {
    zoomies: "by=2 lg=cr e=w ea=b t=30 | by=3 t=40 || @10 lg=w1 e=w m=o ea=b t=-10 to | lg=up by=-2 t=-14 | lg=w2 by=0 t=-10 | lg=up by=-2 t=-14 || e=d m=o lg=wide by=1 | t=12 sh=1",
    tail_chase: "@10 lg=w1 e=w m=s t=60 hx=-2 | lg=w2 t=80 | lg=up by=-1 t=70 || sit e=d m=o ea=d t=20 | hy=1 t=-10",
    backflip: "by=3 lg=cr e=c ea=b t=-20 | by=4 || @8 jump e=c m=o ea=b t=35 | e=h t=50 || lg=wide by=2 e=h m=s t=30 | by=0 t=40",
    frontflip: "by=2 lg=kb e=a t=10 hy=1 || @8 jump e=w m=o ea=b t=-20 hy=2 | e=c || rear p=4 e=h m=o t=50 | p=3 sh=1",
    happy_dance: "@8 rear p=3 e=h m=s t=40 sh=-1 | p=4 sh=1 by=-1 | p=5 sh=0 by=0 | p=4 by=-1 sh=-1",
    shuffle: "@8 lg=wide e=h m=s t=20 sh=-1 | lg=w1 sh=1 t=-10 | lg=wide sh=-1 t=20 bl | lg=w2 sh=1 t=-10 -bl",
    moonwalk: "@6 lg=kb e=c m=s pr=shades t=10 | lg=w2 | lg=kf | lg=w1 || rear p=4 e=w m=o pr=shades t=40",
    headbang: "@10 lg=wide e=c m=o ea=b hy=3 pr=headphones t=50 | hy=-2 ea=u t=-10",
    robot: "lg=tip e=w m=n hx=2 t=0 | hx=-2 || lg=tip e=w m=n hx=-2 hy=2 | hy=-1 || sit p=2 e=w m=n hy=1 || rear p=5 e=w m=o t=0",
    wave: "@4 sit p=1 e=h m=s t=30 hx=1 | p=2 t=10 hx=-1 bl",
    bow: "by=2 lg=kf hy=3 e=c ea=d t=-5 || sit e=h m=s t=20 bl",
    curtsy: "by=2 lg=kb hy=2 e=c m=s pr=flower t=10 || rear p=3 e=h m=s pr=flower bl t=25",
    stretch_long: "@3 by=3 lg=kf e=c m=o ea=b t=40 | by=4 hy=2 || lg=kb e=c m=o to t=10 | hy=-2",
    big_yawn: "@3 sit e=c m=o ea=d hy=-2 | hy=-3 to br=1",
    loaf: "@2 lie e=c m=n t=0 br=1 | br=0 e=h",
    melt: "@3 lie e=s m=o ea=d hy=2 | hy=3 t=-10 || @2 sleep e=c m=o to | -to",
    roll_over: "lie e=h m=s ea=b t=20 || @6 fall e=h m=o p=1 to | p=0 || lie e=l m=s bl hx=1 t=30 | t=50",
    belly_up: "@3 fall e=l m=s p=1 bl t=20 | p=0 t=40",
    wiggle_butt: "@8 by=3 lg=cr e=w ea=b t=20 bx=-1 | bx=1 t=-20 || jump e=w m=o ea=b t=40 || lg=lift e=a m=s t=30 by=1",
    pounce_air: "@8 by=4 lg=cr e=a t=50 sh=-1 | sh=1 || jump e=a m=o ea=b t=10 || @8 rear p=1 e=w m=o pr=yarn | p=2",
    bat_air: "@10 rear p=1 e=w m=s pr=feather t=30 | p=2 sh=1 | p=0 sh=0 e=a",
    bunny_kicks: "@10 fall e=a m=o p=1 pr=yarn | p=0 sh=1 || lie e=h m=s pr=yarn bl",
    knead: "@4 sit p=1 e=c m=s ea=d to t=10 | p=2 by=1",
    groom_face: "@6 sit p=1 e=c m=o to hx=-1 | p=2 hy=1",
    groom_back: "@4 lie e=c m=o to hx=-3 hy=-2 | hx=-4 || sit e=h m=n t=40",
    scratch_ear: "@10 sit p=2 e=c m=o ea=d hx=2 sh=1 | sh=-1 ea=b",
    sneeze: "@4 lg=tip e=c m=o hy=-3 | hy=-4 ea=b || lg=wide e=w m=o ea=b sh=2 hy=2",
    hiccups: "@4 sit e=w m=o ea=b | e=c m=n by=-1 ea=u bl",
    head_tilt: "@3 e=w m=n hx=2 hy=1 t=15 | ea=b",
    double_tilt: "sit e=w hx=2 hy=1 || sit e=w hx=-2 hy=-1 m=o",
    sniff_around: "@6 lg=w1 hy=3 e=c m=n pr=magnifier t=20 | lg=w2 hy=4",
    peekaboo: "lie e=c ea=d hy=2 || rear p=4 e=w m=o || sit p=1 e=h m=s bl",
    hide_paws: "@6 sit p=2 e=c m=n ea=d sh=1 | sh=-1 || sit p=1 e=w m=n ea=d",
    shiver: "@10 lg=cr by=2 e=w m=n ea=d t=-30 tr sh=1 | sh=-1",
    puff_up: "@6 lg=tip by=-3 e=a m=o ea=b t=60 br=1 | br=0 sh=1",
    stomp: "@8 lg=kf e=a m=n ea=b t=-10 | lg=- by=1 sh=1",
    tantrum: "@10 fall e=a m=o p=1 sh=1 | p=0 sh=-1 || sit e=a m=n ea=b t=-20 p=2",
    grumble: "@3 back ea=b t=-10 | t=-20 sh=1",
    side_eye: "sit hx=1 || sit e=a hx=-2 hy=1 ea=b || sit e=a m=n hx=2 t=-15",
    pout: "@2 sit e=s m=n ea=d hy=2 t=-20 bl | hy=3",
    sad_sigh: "@2 lie e=s m=o ea=d tr | m=n || sit e=s ea=d tr",
    cheer: "@8 rear p=5 e=h m=o pr=flag t=50 | p=4 by=-2",
    victory: "rear p=5 e=h m=s pr=trophy t=30 br=1 || @8 rear p=4 e=c m=o pr=trophy",
    jump_joy: "jump e=h m=o t=50 || sit p=1 e=l m=s bl || jump e=l m=o ea=b t=30",
    heart_burst: "@4 sit p=2 e=l m=s pr=heart bl br=1 | br=0",
    blow_kiss: "sit p=1 e=c m=o hx=2 bl || sit e=l m=s bl t=40",
    shy: "@3 sit e=c m=s bl ea=d hy=2 hx=-1 | hx=-2 || back ea=d t=10 bl",
    beg_spin: "sit p=1 e=w m=o to pr=bone || @6 rear p=3 e=h m=s pr=bone",
    play_bow: "by=2 lg=kf e=h m=o to t=60 || jump e=h m=o to ea=b || lg=wide e=h m=s t=50 bl",
    bark_bark: "@6 lg=wide e=a m=o hy=-1 | m=n || @6 lg=kf e=w m=o hy=-2 | m=n",
    howl: "@3 rear e=c m=o hy=-3 hx=1 ea=b t=-5 | hy=-4 tr",
    tail_wag: "@8 e=h m=s to t=40 lg=w1 | t=-20",
    dig: "@10 by=2 lg=kf hy=3 e=a m=n t=40 | lg=cr",
    zoom_circle: "@10 jump e=w m=o to t=-20 | e=h",
    twirl: "@8 rear p=5 e=c m=s pr=umbrella t=20 | p=4 sh=1",
    spin_slow: "@3 e=c m=s lg=tip t=10 | t=30",
    dizzy: "@10 lg=w2 e=d m=o t=30 || @4 fall e=d m=o to sh=1 | sh=-1 -to",
    tumble: "@8 fall e=c m=o | p=1 e=w || sit e=d m=s hy=1",
    slip_recover: "lg=up by=-2 e=w m=o ea=b || fall e=w m=o tr || sit p=1 e=h m=s bl hx=1",
    tiptoe: "@4 lg=tip by=-2 e=w m=n t=40 | lg=w1 || sit e=c m=s",
    sneak: "@4 lg=w1 by=3 e=a m=n ea=b t=-30 | lg=w2 || lg=tip e=w m=o hx=2",
    scout: "rear e=w pr=binoc hx=1 || rear e=w pr=binoc hx=-2 || rear e=w pr=binoc hx=2 m=o",
    periscope: "@3 rear p=5 e=w m=n by=-2 hy=-3 | hx=2 | hx=-2 || sit e=h",
    meditate: "@2 sit p=1 e=c m=n br=1 t=0 | br=0",
    levitate: "@3 sit p=2 e=c m=s t=30 | t=10 br=1 || lg=wide e=w m=o",
    nap_short: "lie e=c m=n pr=pillow || @2 sleep e=c m=o pr=pillow | m=n br=1 || sit e=c m=o hy=-2 pr=pillow",
    nod_off: "@2 sit e=c m=n hy=3 ea=d | hy=0 || lg=wide e=w m=o",
    sleep_twitch: "@6 sleep e=c m=n t=10 sh=1 | t=-5 sh=0 | t=20",
    dream: "@2 sleep e=c m=s pr=mask bl | br=1",
    wake_stretch: "sit e=c m=o hy=-2 || by=3 lg=kf e=c m=o ea=b || lg=wide e=h m=s t=30",
    shake_off: "@12 lg=wide e=c m=n ea=b sh=2 | sh=-2 ea=d",
    wet_dog_shake: "@12 lg=wide e=c m=o to ea=d sh=2 hx=2 | sh=-2 hx=-2",
    chew: "@6 lie e=h m=o pr=bone | m=n",
    lick_lips: "@4 sit e=h m=o to | -to m=s",
    hungry_look: "@3 sit p=1 e=w m=n pr=bowl hy=1 | p=2 tr",
    catch_fly: "sit e=w hx=2 hy=-2 m=n || jump e=w m=o || sit e=c m=s to",
    chase_sparkle: "@10 lg=w1 e=l m=o t=20 | lg=up by=-2 || jump e=l m=s",
    star_gaze: "@2 sit p=1 e=w m=o hy=-3 pr=telescope | hy=-2",
    sing: "@4 rear p=5 e=c m=o pr=mic t=20 | e=h",
    drummer: "@10 sit p=1 e=a m=s pr=sticks | p=2",
    guitar: "@6 sit p=1 e=c m=o pr=guitar hy=1 | p=2 hy=-1",
    conductor: "@4 rear p=3 e=c m=n pr=baton | p=4",
    jumping_jacks: "@6 jump e=h m=o pr=headband | rear p=5",
    pushups: "@4 by=3 lg=kf e=a m=n pr=headband | by=0",
    yoga: "@2 by=2 lg=kb e=c m=s t=60 || rear p=5 e=c m=n br=1",
    ninja: "by=3 lg=cr e=a pr=ninjaband || jump e=a m=n pr=ninjaband || lg=wide by=2 e=a pr=ninjaband t=-20",
    superhero: "jump e=w m=s pr=cape || @4 jump e=h m=s pr=cape t=40 | t=20 || lg=wide e=a m=s pr=cape",
    statue: "rear p=5 e=c m=n t=0 || sit e=h m=o hy=-1",
    mime_box: "rear p=2 e=w m=n || rear p=1 e=s m=n || sit p=2 e=w m=o",
    bubble_blow: "@3 sit p=1 e=h m=o pr=bubblewand bl | m=n",
    magic_trick: "rear p=4 e=w m=s pr=wand || rear p=5 e=c pr=wand || sit e=w m=o pr=wand || rear p=3 e=h m=s pr=wand bl",
    teleport: "by=2 lg=cr e=c m=n ea=b || jump e=w m=o",
    shadow_box: "@8 rear p=1 e=a m=n pr=gloves | p=2 sh=1",
    karate_chop: "rear p=5 e=a m=n pr=karate || lg=kf e=a m=o pr=karate hy=1 || sit e=h m=s pr=karate",
    proud_pose: "@2 sit e=c m=s pr=crown hy=-2 br=1 t=40 | br=0",
    ignore_you: "@2 back ea=d t=-10 pr=headphones | t=10",
    judge_you: "@2 e=a m=n pr=glasses hy=1 | hx=1 || sit e=a pr=glasses",
    knock_air: "rear p=2 e=a m=s hx=2 || sit e=w m=o || rear p=1 e=a m=s",
    purr_motor: "@6 lie e=c m=s bl sh=1 | sh=0 br=1",
    cuddle_self: "@3 lie e=l m=s pr=teddy bl | br=1"
  };

  // у каждого движения свои кадры: mv_<id>, mv_<id>_2 … по фазам
  for (var mi = 0; mi < MOVES.length; mi++) {
    var spec = SPECS[MOVES[mi][0]];
    if (!spec) continue;
    var parts = spec.split('||');
    for (var pi = 0; pi < parts.length && pi < MOVES[mi][2].length; pi++) {
      var an = 'mv_' + MOVES[mi][0] + (pi ? '_' + (pi + 1) : '');
      registerAnim(an, parseAnim(parts[pi]));
      MOVES[mi][2][pi][0] = an;
    }
  }
  var BY_ID = {};
  for (var i = 0; i < MOVES.length; i++) BY_ID[MOVES[i][0]] = MOVES[i];
  function count$2() {
    return MOVES.length;
  }
  function has(id) {
    return !!BY_ID[id];
  }

  // Шаги сценария для движения
  function build$4(a, id) {
    var m = BY_ID[id];
    if (!m) return null;
    var steps = [{
      call: function call(b) {
        b._f0 = b.facing;
      }
    }];
    m[2].forEach(function (ph) {
      var pose = ph[0];
      var dur = ph[1];
      var mot = MOT[ph[2]] || MOT.none;
      var amp = ph[3] * (ph[2] === 'spin' || ph[2] === 'flip' ? 1 : a.ps / 4);
      if (ph[2] === 'spin') amp = ph[3];
      var fxId = ph[4];
      var every = ph[5];
      steps.push({
        anim: pose,
        dur: dur,
        tick: function tick(b, ms) {
          var k = Math.min(1, ms / dur);
          b.ox = 0;
          b.oy = 0;
          b.sx = 1;
          b.sy = 1;
          b.rot = 0;
          mot(b, k, ms, amp);
          if (fxId) {
            if (every) {
              if (!b._mv || ms - b._mv > every || ms < b._mv) {
                b._mv = ms;
                pop(fxId, b.headX(), b.headY() - 6 * b.ps / 4, {
                  spread: 14,
                  life: 1300
                });
              }
            } else if (!b._mv1 || ms < b._mv1) {
              b._mv1 = ms + 1;
              pop(fxId, b.headX(), b.headY() - 6 * b.ps / 4, {
                life: 1300
              });
            }
          }
          b.dirty = true;
        }
      });
      steps.push({
        call: function call(b) {
          b.ox = 0;
          b.oy = 0;
          b.sx = 1;
          b.sy = 1;
          b.rot = 0;
          b.alpha = 1;
          b._mv = 0;
          b._mv1 = 0;
          if (b._f0) b.facing = b._f0;
        }
      });
    });
    return steps;
  }

  // Выбор движения по настроению и характеру
  function pickFor(c, tagHint) {
    var p = c.pet;
    var e = c.e || {};
    var tr = c.traits || {};
    var grumpy = !!c.grumpy;
    var list = [];
    for (var i = 0; i < MOVES.length; i++) {
      var m = MOVES[i];
      var tags = m[1];
      if (tags.indexOf('cat') !== -1 && tags.indexOf('dog') === -1 && p.species !== 'cat') continue;
      if (tags.indexOf('dog') !== -1 && tags.indexOf('cat') === -1 && p.species !== 'dog') continue;
      var w = 1;
      if (tags.indexOf('happy') !== -1) w += (e.joy || 0) / 30;
      if (tags.indexOf('playful') !== -1) w += (e.playful || 0) / 30 + (tr.playful || 0) * 2;
      if (tags.indexOf('lazy') !== -1) w += (tr.lazy || 0) * 2 + (c.sleepy || 0) / 40;
      if (tags.indexOf('sleepy') !== -1) w += (c.sleepy || 0) / 25;
      if (tags.indexOf('curious') !== -1) w += (tr.curious || 0) * 2;
      if (tags.indexOf('angry') !== -1) w += (e.anger || 0) / 20 + (grumpy ? 2 : 0);
      if (tags.indexOf('grumpy') !== -1) w += grumpy ? 4 : 0;
      if (tags.indexOf('sad') !== -1) w += (e.sadness || 0) / 20;
      if (tags.indexOf('silly') !== -1) w += 1 + (tr.mischief || 0);
      if (tags.indexOf('social') !== -1) w += (tr.social || 0) * 2;
      list.push({
        id: m[0],
        w: w
      });
    }
    return weighted(list, function (x) {
      return x.w;
    }).id;
  }

  // Взаимодействия питомца с элементами Lampa: 26 видов объектов × 100 действий = 2600 сочетаний.
  // Питомец сам случайно выбирает видимый объект на экране и действие (по характеру),
  // подходит/запрыгивает к нему и выполняет номер: анимация + эффекты + реплика.
  // Объект Lampa меняется только визуально и временно (подсветка/фильтр на ~1 с через наш CSS-класс);
  // ничего не нажимается, разметка и навигация Lampa не трогаются.


  // ---------- Объекты (проверенные классы Lampa) ----------
  // big — достаточно широкий, чтобы на нём лечь/танцевать
  var TARGETS = [{
    id: 'poster',
    sel: '.card .card__view',
    big: 1
  }, {
    id: 'title',
    sel: '.card__title'
  }, {
    id: 'vote',
    sel: '.card__vote'
  }, {
    id: 'quality',
    sel: '.card__quality'
  }, {
    id: 'type',
    sel: '.card__type'
  }, {
    id: 'age',
    sel: '.card__age'
  }, {
    id: 'fullposter',
    sel: '.full-start-new__poster, .full-start__poster',
    big: 1
  }, {
    id: 'fulltitle',
    sel: '.full-start-new__title',
    big: 1
  }, {
    id: 'fbutton',
    sel: '.full-start__button'
  }, {
    id: 'rate',
    sel: '.full-start__rate'
  }, {
    id: 'tag',
    sel: '.full-start__tag'
  }, {
    id: 'descr',
    sel: '.full-descr__text',
    big: 1
  }, {
    id: 'person',
    sel: '.full-person'
  }, {
    id: 'rowtitle',
    sel: '.items-line__title'
  }, {
    id: 'more',
    sel: '.items-line__more'
  }, {
    id: 'clock',
    sel: '.head__time'
  }, {
    id: 'headtitle',
    sel: '.head__title'
  }, {
    id: 'search',
    sel: '.head .open--search'
  }, {
    id: 'settings',
    sel: '.head .open--settings'
  }, {
    id: 'notice',
    sel: '.head .notice--icon'
  }, {
    id: 'torrent',
    sel: '.torrent-item',
    big: 1
  }, {
    id: 'episode',
    sel: '.full-episode, .card-episode',
    big: 1
  }, {
    id: 'review',
    sel: '.full-review',
    big: 1
  }, {
    id: 'sbutton',
    sel: '.simple-button'
  }, {
    id: 'timeline',
    sel: '.time-line'
  }, {
    id: 'menuitem',
    sel: '.wrap__left .menu__item'
  }];

  // ---------- Действия ----------
  // tr — черты/эмоции, которые повышают шанс; big — только на широких объектах; el — эффект на объекте
  var ACTIONS = [{
    id: 'sniff',
    tr: 'curious'
  }, {
    id: 'lick',
    tr: 'glutton',
    el: 'wet'
  }, {
    id: 'bite',
    tr: 'angry',
    el: 'flash'
  }, {
    id: 'scratch',
    tr: 'angry',
    el: 'flash'
  }, {
    id: 'nudge',
    tr: 'mischief',
    el: 'flash'
  }, {
    id: 'sit',
    tr: 'lazy'
  }, {
    id: 'sleep',
    tr: 'lazy',
    big: 1
  }, {
    id: 'dance',
    tr: 'playful',
    big: 1
  }, {
    id: 'guard',
    tr: 'angry'
  }, {
    id: 'admire',
    tr: 'affection',
    el: 'glow'
  }, {
    id: 'measure',
    tr: 'curious',
    big: 1
  }, {
    id: 'knock',
    tr: 'mischief',
    el: 'flash'
  }, {
    id: 'roll',
    tr: 'playful',
    big: 1
  }, {
    id: 'peek',
    tr: 'curious'
  }, {
    id: 'selfie',
    tr: 'social',
    el: 'glow'
  }, {
    id: 'kiss',
    tr: 'affection',
    el: 'pink'
  }, {
    id: 'call',
    tr: 'social'
  }, {
    id: 'hug',
    tr: 'affection',
    el: 'pink'
  }, {
    id: 'tail',
    tr: 'playful'
  }, {
    id: 'paw',
    tr: 'curious',
    el: 'glow'
  },
  // ниже — номера из библиотеки движений, направленные на предмет
  {
    id: 'karate',
    tr: 'angry',
    el: 'flash',
    mv: 'karate_chop'
  }, {
    id: 'box',
    tr: 'angry',
    el: 'flash',
    mv: 'shadow_box'
  }, {
    id: 'ninja',
    tr: 'mischief',
    mv: 'ninja'
  }, {
    id: 'hero',
    tr: 'social',
    el: 'glow',
    mv: 'superhero'
  }, {
    id: 'guitar',
    tr: 'playful',
    mv: 'guitar'
  }, {
    id: 'drum',
    tr: 'playful',
    el: 'flash',
    mv: 'drummer'
  }, {
    id: 'sing',
    tr: 'social',
    mv: 'sing'
  }, {
    id: 'conduct',
    tr: 'social',
    mv: 'conductor'
  }, {
    id: 'yoga',
    tr: 'lazy',
    big: 1,
    mv: 'yoga'
  }, {
    id: 'meditate',
    tr: 'lazy',
    el: 'glow',
    mv: 'meditate'
  }, {
    id: 'pushups',
    tr: 'playful',
    big: 1,
    mv: 'pushups'
  }, {
    id: 'jacks',
    tr: 'playful',
    mv: 'jumping_jacks'
  }, {
    id: 'backflip',
    tr: 'playful',
    mv: 'backflip'
  }, {
    id: 'frontflip',
    tr: 'playful',
    mv: 'frontflip'
  }, {
    id: 'moonwalk',
    tr: 'social',
    big: 1,
    mv: 'moonwalk'
  }, {
    id: 'robot',
    tr: 'playful',
    mv: 'robot'
  }, {
    id: 'headbang',
    tr: 'playful',
    el: 'flash',
    mv: 'headbang'
  }, {
    id: 'shuffle',
    tr: 'playful',
    big: 1,
    mv: 'shuffle'
  }, {
    id: 'tailchase',
    tr: 'playful',
    mv: 'tail_chase'
  }, {
    id: 'statue',
    tr: 'lazy',
    mv: 'statue'
  }, {
    id: 'mime',
    tr: 'mischief',
    mv: 'mime_box'
  }, {
    id: 'magic',
    tr: 'curious',
    el: 'glow',
    mv: 'magic_trick'
  }, {
    id: 'teleport',
    tr: 'mischief',
    el: 'glow',
    mv: 'teleport'
  }, {
    id: 'levitate',
    tr: 'curious',
    el: 'glow',
    mv: 'levitate'
  }, {
    id: 'bubbles',
    tr: 'playful',
    mv: 'bubble_blow'
  }, {
    id: 'stargaze',
    tr: 'curious',
    mv: 'star_gaze'
  }, {
    id: 'catchfly',
    tr: 'curious',
    mv: 'catch_fly'
  }, {
    id: 'sparkle',
    tr: 'curious',
    el: 'glow',
    mv: 'chase_sparkle'
  }, {
    id: 'knead',
    tr: 'affection',
    big: 1,
    mv: 'knead'
  }, {
    id: 'groom',
    tr: 'lazy',
    mv: 'groom_face'
  }, {
    id: 'earscratch',
    tr: 'lazy',
    mv: 'scratch_ear'
  }, {
    id: 'sneeze',
    tr: 'curious',
    el: 'wet',
    mv: 'sneeze'
  }, {
    id: 'hiccup',
    tr: 'playful',
    mv: 'hiccups'
  }, {
    id: 'yawn',
    tr: 'lazy',
    mv: 'big_yawn'
  }, {
    id: 'stretch',
    tr: 'lazy',
    big: 1,
    mv: 'stretch_long'
  }, {
    id: 'loaf',
    tr: 'lazy',
    big: 1,
    mv: 'loaf'
  }, {
    id: 'melt',
    tr: 'lazy',
    big: 1,
    mv: 'melt'
  }, {
    id: 'belly',
    tr: 'affection',
    big: 1,
    el: 'pink',
    mv: 'belly_up'
  }, {
    id: 'wiggle',
    tr: 'playful',
    mv: 'wiggle_butt'
  }, {
    id: 'pounce',
    tr: 'playful',
    el: 'flash',
    mv: 'pounce_air'
  }, {
    id: 'bat',
    tr: 'playful',
    el: 'flash',
    mv: 'bat_air'
  }, {
    id: 'kicks',
    tr: 'angry',
    big: 1,
    el: 'flash',
    mv: 'bunny_kicks'
  }, {
    id: 'dig',
    tr: 'curious',
    big: 1,
    mv: 'dig'
  }, {
    id: 'wetshake',
    tr: 'mischief',
    el: 'wet',
    mv: 'wet_dog_shake'
  }, {
    id: 'chew',
    tr: 'glutton',
    mv: 'chew'
  }, {
    id: 'licklips',
    tr: 'glutton',
    mv: 'lick_lips'
  }, {
    id: 'hungry',
    tr: 'glutton',
    mv: 'hungry_look'
  }, {
    id: 'beg',
    tr: 'glutton',
    mv: 'beg_spin'
  }, {
    id: 'playbow',
    tr: 'playful',
    mv: 'play_bow'
  }, {
    id: 'howl',
    tr: 'social',
    mv: 'howl'
  }, {
    id: 'bark',
    tr: 'social',
    el: 'flash',
    mv: 'bark_bark'
  }, {
    id: 'wave',
    tr: 'social',
    mv: 'wave'
  }, {
    id: 'bow',
    tr: 'social',
    mv: 'bow'
  }, {
    id: 'curtsy',
    tr: 'social',
    mv: 'curtsy'
  }, {
    id: 'blowkiss',
    tr: 'affection',
    el: 'pink',
    mv: 'blow_kiss'
  }, {
    id: 'shy',
    tr: 'affection',
    el: 'pink',
    mv: 'shy'
  }, {
    id: 'heart',
    tr: 'affection',
    el: 'pink',
    mv: 'heart_burst'
  }, {
    id: 'cheer',
    tr: 'social',
    el: 'glow',
    mv: 'cheer'
  }, {
    id: 'victory',
    tr: 'playful',
    el: 'glow',
    mv: 'victory'
  }, {
    id: 'jumpjoy',
    tr: 'playful',
    mv: 'jump_joy'
  }, {
    id: 'proud',
    tr: 'social',
    el: 'glow',
    mv: 'proud_pose'
  }, {
    id: 'ignore',
    tr: 'angry',
    mv: 'ignore_you'
  }, {
    id: 'judge',
    tr: 'angry',
    mv: 'judge_you'
  }, {
    id: 'sideeye',
    tr: 'angry',
    mv: 'side_eye'
  }, {
    id: 'pout',
    tr: 'affection',
    mv: 'pout'
  }, {
    id: 'sigh',
    tr: 'lazy',
    mv: 'sad_sigh'
  }, {
    id: 'tantrum',
    tr: 'angry',
    el: 'flash',
    mv: 'tantrum'
  }, {
    id: 'stomp',
    tr: 'angry',
    el: 'flash',
    mv: 'stomp'
  }, {
    id: 'grumble',
    tr: 'angry',
    mv: 'grumble'
  }, {
    id: 'puff',
    tr: 'angry',
    mv: 'puff_up'
  }, {
    id: 'shiver',
    tr: 'curious',
    mv: 'shiver'
  }, {
    id: 'hidepaws',
    tr: 'affection',
    mv: 'hide_paws'
  }, {
    id: 'peekaboo',
    tr: 'playful',
    mv: 'peekaboo'
  }, {
    id: 'sneak',
    tr: 'mischief',
    mv: 'sneak'
  }, {
    id: 'periscope',
    tr: 'curious',
    mv: 'periscope'
  }, {
    id: 'dream',
    tr: 'lazy',
    big: 1,
    mv: 'dream'
  }, {
    id: 'purr',
    tr: 'affection',
    el: 'pink',
    mv: 'purr_motor'
  }, {
    id: 'dizzy',
    tr: 'playful',
    mv: 'dizzy'
  }, {
    id: 'slip',
    tr: 'playful',
    mv: 'slip_recover'
  }, {
    id: 'tumble',
    tr: 'playful',
    mv: 'tumble'
  }];
  var BY_T = {};
  var BY_A = {};
  TARGETS.forEach(function (x) {
    BY_T[x.id] = x;
  });
  ACTIONS.forEach(function (x) {
    BY_A[x.id] = x;
  });
  function count$1() {
    return TARGETS.length * ACTIONS.length;
  }

  // ---------- Поиск объектов на экране ----------
  function visibleEl(el) {
    if (!el || !el.getBoundingClientRect) return null;
    if (el.classList.contains('focus') || el.classList.contains('lpet-stolen') || el.closest('.lpet-menu')) return null;
    var r = el.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    if (r.width < 10 || r.height < 8) return null;
    if (r.left < 4 || r.right > vw - 4 || r.top < 2 || r.bottom > vh * 0.92) return null;
    // не перекрыт ли объект другим слоем (открытое меню, модалка)
    var hit = document.elementFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 12));
    if (hit && hit !== el && !el.contains(hit) && !(hit.closest && hit.closest('.lpet-layer'))) return null;
    return r;
  }
  function touchList() {
    var out = [];
    available().forEach(function (g) {
      g.list.forEach(function (it) {
        out.push({
          el: it.el,
          rect: it.rect,
          name: t('pet_tg_' + g.t.id)
        });
      });
    });
    return out;
  }
  function available() {
    var out = [];
    for (var i = 0; i < TARGETS.length; i++) {
      var tg = TARGETS[i];
      var els = document.querySelectorAll(tg.sel);
      var ok = [];
      for (var j = 0; j < els.length && ok.length < 12; j++) {
        var r = visibleEl(els[j]);
        if (r) ok.push({
          el: els[j],
          rect: r
        });
      }
      if (ok.length) out.push({
        t: tg,
        list: ok
      });
    }
    return out;
  }

  // ---------- Подход к объекту ----------
  function topZone(r) {
    return r.top < (window.innerHeight || 720) * 0.14;
  }
  function approach(el) {
    return [{
      anim: 'crouch',
      dur: 150
    }, {
      jump: function jump(b) {
        var r = rectOf(el) || el.getBoundingClientRect();
        // шапка: стоит под объектом и тянется вверх; остальное — запрыгивает сверху
        if (topZone(r)) {
          // высокий объект у верха экрана (большой постер) — стоит на его нижнем краю
          if (r.height > 60 * b.ps / 4 && r.bottom < window.innerHeight * 0.85) return {
            x: r.left + Math.min(r.width * 0.7, r.width - 14 * b.ps / 4),
            y: r.bottom - 2
          };
          return {
            x: r.left + r.width / 2,
            y: r.bottom + 22 * b.ps
          };
        }
        var w = r.width;
        var relX = w < 70 ? w / 2 : clamp(b.x - r.left, w * 0.25, w * 0.75);
        return {
          x: r.left + relX,
          y: r.top,
          el: el,
          relX: relX,
          dy: 0,
          kind: 'card'
        };
      }
    }, {
      call: function call(b) {
        var r = el.getBoundingClientRect();
        if (topZone(r)) b.anchor = null;
      }
    }];
  }

  // ---------- Эффекты ----------
  function elFx(el, kind, ms) {
    if (!kind) return {
      call: function call() {}
    };
    return {
      call: function call() {
        poke(el, 'lpet-hl--' + kind, ms || 1100);
      }
    };
  }
  function pops(id, n, every) {
    return function (b, ms) {
      if (!b._ip || ms < b._ip || ms - b._ip > (every || 400)) {
        b._ip = ms;
        if (n-- > 0) pop(id, b.headX() + rand(-6, 6) * b.ps / 4, b.headY() - 4 * b.ps / 4, {
          spread: 10,
          life: 1300
        });
      }
    };
  }
  function wob(kind, amp) {
    return function (b, ms) {
      b.ox = 0;
      b.oy = 0;
      b.sx = 1;
      b.sy = 1;
      b.rot = 0;
      if (kind === 'shake') b.ox = Math.sin(ms / 30) * amp;else if (kind === 'bob') b.oy = -Math.abs(Math.sin(ms / 130)) * amp;else if (kind === 'lean') b.rot = Math.sin(ms / 220) * amp;else if (kind === 'stretch') {
        var s = Math.sin(Math.min(1, ms / 900) * Math.PI) * 0.25;
        b.sx = 1 + s;
        b.sy = 1 - s * 0.5;
      } else if (kind === 'tall') {
        var u = Math.sin(Math.min(1, ms / 900) * Math.PI) * 0.22;
        b.sy = 1 + u;
        b.sx = 1 - u * 0.4;
      } else if (kind === 'squish') {
        var q = Math.abs(Math.sin(ms / 150)) * 0.12;
        b.sy = 1 - q;
        b.sx = 1 + q;
      } else if (kind === 'roll') {
        b.rot = ms / 2.5 % 360;
      }
      b.dirty = true;
    };
  }

  // свои кадры для 20 основных действий
  var IA_ANIMS = {
    ia_sniff: "@6 lg=w1 hy=3 e=c m=n t=30 hx=2 | hy=4 lg=w2",
    ia_sniff2: "sit e=w m=o hx=2 hy=1",
    ia_lick: "@6 lg=kf e=c m=o to hy=2 hx=2 | hy=3 hx=3",
    ia_bite: "@8 lg=wide e=a m=o ea=b hx=3 hy=1 sh=1 | m=n sh=-1",
    ia_bite2: "@4 sit e=h m=o to | m=s",
    ia_scratch: "@10 rear p=2 e=a m=n ea=b hx=2 | p=1 sh=1 | p=0 sh=-1",
    ia_nudge: "@6 lg=kf hx=3 hy=2 e=c m=s t=20 | lg=w1",
    ia_nudge2: "sit p=1 e=w m=o t=40",
    ia_sit: "@2 sit e=h m=s t=20 br=1 | br=0 t=-10",
    ia_sleep: "lie e=c m=n pr=nightcap",
    ia_sleep2: "@2 sleep e=c m=n pr=nightcap | br=1",
    ia_guard: "@6 lg=wide by=-2 e=a m=o ea=b t=50 pr=shield | sh=1",
    ia_guard_dog: "@6 lg=kf e=a m=o pr=shield hy=-1 | m=n",
    ia_admire: "@3 sit p=2 e=l m=o bl hy=-1 hx=2 | hx=3",
    ia_measure: "@3 lg=tip by=-3 e=w m=n pr=ruler | hy=-2",
    ia_measure2: "rear p=5 e=w m=o pr=ruler",
    ia_knock: "rear p=1 e=w m=s hx=2",
    ia_knock2: "sit e=w m=n hx=2",
    ia_peek: "@3 lg=tip by=-2 e=w m=n hx=3 | hx=2",
    ia_peek2: "sit p=2 e=w m=n hx=3 ea=d",
    ia_selfie: "rear p=5 e=h m=s pr=camera bl",
    ia_kiss: "@3 sit e=c m=o hx=3 bl t=30 | m=s",
    ia_call_cat: "@4 sit e=c m=o pr=megaphone hy=-2 | m=n",
    ia_call_dog: "@4 lg=wide e=w m=o pr=megaphone | m=n",
    ia_hug: "@3 rear p=4 e=c m=s bl hx=2 t=40 | p=5 br=1",
    ia_paw: "@4 sit p=1 e=w m=s hx=2 t=20 | p=2 hx=3"
  };
  for (var ian in IA_ANIMS) registerAnim(ian, parseAnim(IA_ANIMS[ian]));
  function step(anim, dur, a, b2) {
    return {
      anim: anim,
      dur: dur,
      tick: function tick(b, ms) {
        if (a) a(b, ms);
        if (b2) b2(b, ms);
      }
    };
  }
  var RESET = {
    call: function call(b) {
      b.ox = 0;
      b.oy = 0;
      b.sx = 1;
      b.sy = 1;
      b.rot = 0;
      b._ip = 0;
    }
  };
  function mv(a, id) {
    return has(id) ? build$4(a, id) || [] : [];
  }

  // Сценарий самого действия (после подхода)
  function actionSteps(a, act, el, grumpy) {
    var cat = a.pet.species === 'cat';
    switch (act.id) {
      case 'sniff':
        return [step('ia_sniff', 1500, pops('question', 1)), step('ia_sniff2', 600, wob('bob', 2))];
      case 'lick':
        return [elFx(el, 'wet', 1600), step('ia_lick', 1500, pops('sweat', 3, 450), wob('bob', 1.5))];
      case 'bite':
        return [step('crouch', 260), elFx(el, 'flash', 700), step('ia_bite', 900, pops('anger', 2), wob('shake', 3)), step('ia_bite2', 700)];
      case 'scratch':
        return [elFx(el, 'flash', 1300), step('ia_scratch', 1500, pops('scratch', 2, 600), wob('shake', 1.5))];
      case 'nudge':
        return [step('crouch', 300), elFx(el, 'flash', 600), step('ia_nudge', 600, function (b, ms) {
          b.ox = Math.sin(Math.min(1, ms / 600) * Math.PI) * 10 * b.ps / 4;
          b.dirty = true;
        }), step('ia_nudge2', 700, pops('exclaim', 1))];
      case 'sit':
        return [step('ia_sit', 2600, wob('lean', 2))];
      case 'sleep':
        return [step('ia_sleep', 700), step('ia_sleep2', 3800, pops('zzz', 3, 1200))];
      case 'dance':
        return mv(a, pick(['happy_dance', 'shuffle', 'moonwalk', 'robot', 'headbang']));
      case 'guard':
        return grumpy || cat ? [step('ia_guard', 2100, wob('squish'), pops('anger', 2))] : [step('ia_guard_dog', 2000, pops('exclaim', 2))];
      case 'admire':
        return [elFx(el, 'glow', 1800), step('ia_admire', 1900, pops('heart', 3, 550))];
      case 'measure':
        return [step('ia_measure', 1000, wob('stretch')), step('ia_measure2', 900, wob('tall')), step('ia_measure2', 500, pops('question', 1))];
      case 'knock':
        return [step('ia_knock', 300), elFx(el, 'flash', 300), step('ia_knock2', 260), step('ia_knock', 300), elFx(el, 'flash', 300), step('ia_knock2', 260), step('ia_knock', 300), elFx(el, 'flash', 300), step('ia_nudge2', 600)];
      case 'roll':
        return mv(a, pick(['roll_over', 'belly_up', 'tumble']));
      case 'peek':
        return [step('ia_peek', 900, wob('tall')), step('ia_peek', 700, wob('lean', 6)), step('ia_peek2', 400)];
      case 'selfie':
        return [step('ia_selfie', 500), elFx(el, 'glow', 900), {
          call: function call(b) {
            pop('flash', b.headX(), b.headY() - 10, {
              life: 500
            });
          }
        }].concat(mv(a, 'proud_pose'));
      case 'kiss':
        return [elFx(el, 'pink', 1500), step('ia_kiss', 1400, pops('heart', 2, 600), wob('lean', 4))];
      case 'call':
        return [step(cat ? 'ia_call_cat' : 'ia_call_dog', 1300, pops('note', 3, 400), wob('bob', 2))];
      case 'hug':
        return [elFx(el, 'pink', 2000), step('ia_hug', 2100, pops('heart', 2, 900), wob('squish'))];
      case 'tail':
        return mv(a, pick(['tail_wag', 'wiggle_butt']));
      case 'paw':
        return [elFx(el, 'glow', 900), step('ia_paw', 1200, pops('sparkle', 2, 500)), step('ia_paw', 400)];
    }
    if (act.mv) {
      var s = [];
      if (act.el) s.push(elFx(el, act.el, 1200));
      s = s.concat(mv(a, act.mv));
      s.push(step('sit', 500));
      return s;
    }
    return [step('sit', 1000)];
  }

  // ---------- Реплики ----------
  function cap(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }
  function line(act, tg, grumpy) {
    var name = t('pet_tg_' + tg.id);
    var key = 'pet_ia_' + act.id + (grumpy && chance(0.7) ? '_g' : '') + '_' + (1 + Math.floor(Math.random() * 3));
    var s = t(key);
    if (s === key) s = t('pet_ia_' + act.id + '_1');
    return s.split('{T}').join(cap(name)).split('{t}').join(name);
  }

  // ---------- Выбор ----------
  function actWeight(act, c, grumpy) {
    var tr = c.traits || {};
    var e = c.e || {};
    var w = 1;
    if (act.tr === 'angry') w += (e.anger || 0) / 25 + (grumpy ? 2.5 : 0) + (tr.mischief || 0);else if (act.tr === 'affection') w += (tr.affection || 0) * 3 + (e.love || 0) / 30 - (grumpy ? 0.6 : 0);else if (act.tr === 'lazy') w += (tr.lazy || 0) * 3 + (c.sleepy || 0) / 30;else if (act.tr === 'playful') w += (tr.playful || 0) * 3 + (e.playful || 0) / 30;else if (act.tr === 'curious') w += (tr.curious || 0) * 3 + (e.curiosity || 0) / 40;else if (act.tr === 'mischief') w += (tr.mischief || 0) * 3;else if (act.tr === 'social') w += (tr.social || 0) * 3;else if (act.tr === 'glutton') w += (tr.glutton || 0) * 2 + (c.hunger || 0) / 40;
    return Math.max(0.2, w);
  }

  // Случайное взаимодействие с тем, что сейчас на экране
  function build$3(a, c, forceT, forceA) {
    var grumpy = isGrumpy(a.pet);
    var av = available();
    if (forceT) av = av.filter(function (x) {
      return x.t.id === forceT;
    });
    if (!av.length) return null;
    var g = pick(av);
    var it = g.list.length > 1 ? pick(g.list) : g.list[0];
    var big = g.t.big || it.rect.width > 120;
    var acts = ACTIONS.filter(function (x) {
      return (!x.big || big) && (!forceA || x.id === forceA);
    });
    if (!acts.length) return null;
    var act = weighted(acts, function (x) {
      return actWeight(x, c || {}, grumpy);
    });
    var s = approach(it.el);
    s.push({
      face: chance(0.5) ? 1 : -1
    });
    s.push({
      call: function call(b) {
        label(line(act, g.t, grumpy), b.headX(), b.headY() - 34 * b.ps / 4, 2600);
      }
    });
    s = s.concat(actionSteps(a, act, it.el, grumpy));
    s.push(RESET);
    // иногда — добавочный комментарий об объекте
    if (chance(0.35)) {
      s.push({
        call: function call(b) {
          var k = 'pet_tc_' + g.t.id;
          var v = t(k);
          if (v !== k) label(v, b.headX(), b.headY() - 34 * b.ps / 4, 2200);
        }
      }, step('sit', 1600));
    }
    s._ia = g.t.id + ':' + act.id;
    return s;
  }

  // «Образы» популярных фильмов и сериалов.
  // Питомец узнаёт известный фильм по названию на карточке (.card__title), на странице фильма
  // (.full-start-new__title) или в фокусе пульта — и изображает его: павутина и подъём, плащ и
  // планирование, световой меч, молот... Названия читаются только из DOM Lampa, ничего не
  // отправляется и не меняется: эффекты рисуются в слое питомца.
  // Здесь же: «звезда на красной дорожке» (ряд популярного), «кинокритик» (рейтинг карточки)
  // и «трогаю всё подряд» (обход нескольких объектов на экране).

  var PI = Math.PI;

  // ---------- Помощники ----------
  function ht(b) {
    return Math.max(20, b.y - b.headY());
  }
  function vw$3() {
    return window.innerWidth || 1280;
  }
  function vh$1() {
    return window.innerHeight || 720;
  }
  function S$1(b) {
    return b.ps / 4;
  }
  var LINES = [];
  function mkLine(x0, y0, x1, y1, cls) {
    var l = line$1(x0, y0, x1, y1, cls);
    if (l) {
      LINES.push(l);
      setTimeout(function () {
        removeLine(l);
      }, 15000);
    }
    return l;
  }
  function clearLines() {
    for (var i = 0; i < LINES.length; i++) removeLine(LINES[i]);
    LINES = [];
  }
  function reset(b) {
    b.ox = 0;
    b.oy = 0;
    b.sx = 1;
    b.sy = 1;
    b.rot = 0;
    b.alpha = 1;
  }
  var CLEAN$2 = {
    call: function call(b) {
      clearLines();
      reset(b);
      b._fp = 0;
      b._fl = null;
    }
  };

  // поза с покадровой функцией fn(b, ms, k)
  function P$2(anim, dur, fn) {
    return {
      anim: anim,
      dur: dur,
      tick: function tick(b, ms) {
        b.ox = 0;
        b.oy = 0;
        b.sx = 1;
        b.sy = 1;
        b.rot = 0;
        if (fn) fn(b, ms, Math.min(1, ms / dur));
        b.dirty = true;
      }
    };
  }
  // частица каждые every мс
  function every$1(b, ms, ev, f) {
    if (!b._fp || ms < b._fp || ms - b._fp > ev) {
      b._fp = ms;
      f();
    }
  }
  function popHead(id, b, opts) {
    pop(id, b.headX(), b.headY() - 6 * S$1(b), {
      spread: 14,
      life: 1300
    });
  }
  function say$4(key, ms) {
    return {
      call: function call(b) {
        label(t(key), b.headX(), b.headY() - 34 * S$1(b), ms || 2600);
      }
    };
  }
  function air() {
    return {
      call: function call(b) {
        b.anchor = null;
        b.clip = null;
        b._y0 = b.y;
        b._x0 = b.x;
      }
    };
  }
  function down() {
    return [CLEAN$2, {
      anim: 'crouch',
      dur: 100
    }, {
      jump: function jump(b) {
        return floorTarget(clamp(b.x, 30, vw$3() - 30), b);
      }
    }];
  }
  function pokeEl(el, kind, ms) {
    return {
      call: function call() {
        if (el) poke(el, 'lpet-hl--' + kind, ms || 900);
      }
    };
  }
  function rectC(el) {
    if (!el || !el.getBoundingClientRect) return null;
    var r = el.getBoundingClientRect();
    if (!r.width) return null;
    return {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2
    };
  }
  // цель снарядов: объект или точка впереди
  function aim(b, el) {
    return rectC(el) || {
      x: clamp(b.x + b.facing * 220 * S$1(b), 20, vw$3() - 20),
      y: b.headY() - 10
    };
  }
  function shoot(icon, b, el, ms) {
    var p = aim(b, el);
    projectile(icon, b.headX(), b.headY() + 4 * S$1(b), p.x + rand(-10, 10), p.y + rand(-10, 10), ms || 420);
  }

  // ---------- Свои кадры для образов ----------
  var AN$2 = {
    spider: ['rear p=5 e=w m=n pr=heromask t=20 hx=1', '@8 rear p=4 e=a m=n pr=heromask t=10 | p=5 by=-1', '@3 lg=up e=h m=s pr=heromask t=-30 | t=-40'],
    mission: ['@3 fall e=w m=n pr=shades p=1 | p=0', 'lg=wide e=a m=s pr=shades'],
    batman: ['by=2 lg=cr e=a m=n pr=cape t=-20', '@6 jump e=a m=n pr=cape t=10 | t=30'],
    superman: ['rear p=5 e=a m=s pr=cape br=1', '@4 jump e=a m=s pr=cape lg=up t=-40 | t=-30'],
    potter: ['@6 rear p=4 e=a m=o pr=wand | p=5', 'sit e=h m=s pr=glasses bl'],
    starwars: ['@8 rear p=4 e=a m=n pr=saber | p=5 | p=3', 'by=2 lg=kf e=a m=o pr=saber'],
    thor: ['rear p=5 e=a m=o pr=hammer', '@8 lg=wide by=2 e=a m=o pr=hammer sh=1 | sh=-1'],
    ironman: ['@6 jump e=a m=n lg=up t=-30 | t=-20'],
    hulk: ['@8 lg=wide by=-2 e=a m=o ea=b sh=1 br=1 | sh=-1', '@6 rear p=5 e=a m=o sh=1 | sh=-1'],
    captain: ['rear p=1 e=a m=s pr=shield', 'rear p=5 e=w m=o'],
    frozen: ['@6 rear p=5 e=c m=o t=30 | p=4 e=h', '@2 sit e=h m=s bl br=1'],
    lionking: ['rear p=5 e=c m=o hy=-3 t=30 br=1', 'sit e=h m=s hy=-1'],
    titanic: ['@2 rear p=5 e=c m=s bl t=40 | t=20'],
    jurassic: ['@6 lg=kf e=a m=o ea=b t=40 hy=-2 | lg=kb t=50', 'rear e=a m=o ea=b'],
    matrix: ['@2 lg=wide e=w m=o pr=shades | m=n'],
    fast: ['@12 lg=w1 e=a m=s pr=shades t=-30 to | lg=up by=-2 | lg=w2 by=0', 'lg=wide by=1 e=h m=s pr=shades sh=1'],
    pirates: ['@4 rear p=4 e=a m=s pr=sword hx=1 | p=5', '@3 pr=pirhat e=d m=s lg=w1 t=20 | lg=w2'],
    shrek: ['@2 lie e=h m=s to br=1 | -to', 'lg=wide e=a m=o ea=b hy=-1'],
    joker: ['@6 rear p=4 e=h m=o t=40 sh=1 | p=5 sh=-1 | p=3 by=-1'],
    kong: ['@8 rear p=1 e=a m=o br=1 | p=2', '@4 lg=wide e=a m=o hy=-2 ea=b | sh=1'],
    minions: ['@8 jump e=w m=s pr=goggles | rear p=5 e=h m=o'],
    panda: ['@6 rear p=5 e=a m=n pr=karate | p=1 | p=2', '@2 sit p=1 e=c m=n pr=karate br=1'],
    ghost: ['@4 lg=kf e=w m=o ea=b | sh=1'],
    terminator: ['@2 lg=tip e=a m=n pr=shades hx=1 | hx=-1', 'rear p=5 e=a m=n pr=shades'],
    topgun: ['@6 jump e=a m=s pr=shades lg=up t=-40'],
    sherlock: ['@4 lg=w1 hy=2 e=a m=n pr=magnifier t=-10 | lg=w2', 'sit p=1 e=c m=s hx=1 pr=glasses'],
    dune: ['@3 lg=w1 e=c m=n t=-10 ea=d | lg=w2', '@8 jump e=w m=o ea=b'],
    stranger: ['@4 e=w m=o ea=b sh=1 | sh=-1', 'e=w m=n ea=d tr'],
    squid: ['@6 lg=w1 e=w m=n t=0 | lg=w2', 'lg=w1 e=w m=n tr'],
    wednesday: ['@4 rear p=2 e=a m=n hx=2 | p=0 hx=-2 | p=1 hy=1'],
    witcher: ['@8 rear p=4 e=a m=n pr=sword | p=5 | p=3', 'by=2 lg=kf e=a m=n pr=sword'],
    thrones: ['@2 sit e=c m=s pr=crown br=1 | br=0'],
    avatar: ['@6 jump e=w m=o t=40 lg=up', 'sit e=h m=s bl'],
    pokemon: ['@8 lg=wide e=a m=s bl sh=1 | sh=-1'],
    deadpool: ['@6 rear p=5 e=h m=s pr=heart bl | p=4', '@8 rear p=4 e=a m=o pr=sword | p=5'],
    barbie: ['@6 rear p=3 e=l m=s bl pr=flower | p=4'],
    toystory: ['@4 lg=tip e=w m=s t=10 | lg=w1', 'fall e=w m=n'],
    star: ['@4 rear p=3 e=h m=s bl t=30 | p=4'],
    critic_hi: ['@6 rear p=4 e=h m=o | p=5'],
    critic_lo: ['@2 sit e=d m=n ea=d | e=c'],
    tap: ['@8 rear p=1 e=w m=s | p=2']
  };
  for (var ak$2 in AN$2) {
    for (var ai = 0; ai < AN$2[ak$2].length; ai++) registerAnim('fm_' + ak$2 + (ai ? '_' + (ai + 1) : ''), parseAnim(AN$2[ak$2][ai]));
  }
  function N(id, n) {
    return 'fm_' + id + (n ? '_' + (n + 1) : '');
  }

  // ---------- Образы ----------
  // kw — части названий (укр/рус/англ), сравниваются по целым словам
  var FILMS = [{
    id: 'spider',
    kw: ['человек-паук', 'людина-павук', 'spider-man', 'spiderman', 'паутина', 'паук', 'павук'],
    run: function run(a, el) {
      var web = null;
      return [say$4('fm_spider'), air(), P$2(N('spider'), 500, function (b, ms, k) {
        if (!web) {
          b._wx = b.x;
          b._wy = Math.max(8, b.y - vh$1() * 0.5);
          web = mkLine(b.headX(), b.headY(), b.headX(), b.headY(), 'lpet-line--web');
          pop('flash', b._wx, b._wy, {
            life: 700
          });
        }
        setLine(web, b.headX(), b.headY(), b.headX() + (b._wx - b.headX()) * k, b.headY() + (b._wy - b.headY()) * k);
      }), P$2(N('spider', 1), 1600, function (b, ms, k) {
        var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        var top = Math.min(b._y0, b._wy + ht(b) + 4);
        b.y = b._y0 + (top - b._y0) * e;
        b.ox = Math.sin(ms / 70) * 1.5;
        setLine(web, b._wx, b._wy, b.headX(), b.headY());
      }), say$4('fm_spider2', 2400), P$2(N('spider', 2), 2400, function (b, ms) {
        b.y = b._wy + ht(b) * 0.6;
        b.rot = 180 + Math.sin(ms / 300) * 10;
        b.x = b._wx + Math.sin(ms / 300) * 6 * S$1(b);
        setLine(web, b._wx, b._wy, b.x, b.y);
      })].concat(down());
    }
  }, {
    id: 'mission',
    kw: ['миссия невыполнима', 'місія нездійсненна', 'mission: impossible', 'mission impossible'],
    run: function run(a) {
      var rope = null;
      return [say$4('fm_mission'), air(), P$2(N('mission', 1), 400, function (b, ms, k) {
        b.alpha = 1 - k;
      }), P$2(N('mission'), 2600, function (b, ms, k) {
        var low = b._y0 - ht(b) * 1.2;
        var y = k < 0.6 ? 10 + (low - 10) * (k / 0.6) : k < 0.8 ? low : low - (low - 10) * ((k - 0.8) / 0.2);
        b.alpha = 1;
        b.y = y;
        b.rot = 180;
        b.x = b._x0 + Math.sin(ms / 400) * 4 * S$1(b);
        if (!rope) rope = mkLine(b._x0, 0, b.x, y, 'lpet-line--rope');
        setLine(rope, b._x0, 0, b.x, y);
      }), {
        call: function call(b) {
          clearLines();
          b.y = b._y0;
          b.x = b._x0;
          b.rot = 0;
        }
      }, P$2(N('mission', 1), 900, function (b, ms, k) {
        b.alpha = k;
      })].concat(CLEAN$2);
    }
  }, {
    id: 'batman',
    kw: ['бэтмен', 'бетмен', 'batman', 'темный рыцарь', 'темний лицар', 'the dark knight', 'dark knight'],
    run: function run(a) {
      return [P$2(N('batman'), 1600, function (b, ms) {
        b.sy = 0.96;
      }), say$4('fm_batman'), air(), P$2(N('batman', 1), 600, function (b, ms, k) {
        b.y = b._y0 - Math.sin(k * PI / 2) * 50 * S$1(b);
      }), P$2(N('batman', 1), 1800, function (b, ms, k) {
        b.x = clamp(b._x0 + b.facing * k * 160 * S$1(b), 20, vw$3() - 20);
        b.y = b._y0 - 50 * S$1(b) + k * 30 * S$1(b);
        b.rot = Math.sin(ms / 200) * 6;
      })].concat(down());
    }
  }, {
    id: 'superman',
    kw: ['супермен', 'superman', 'человек из стали', 'людина зі сталі', 'man of steel'],
    run: function run(a) {
      return [P$2(N('superman'), 900, function (b, ms, k) {
        b.sy = 1 + Math.sin(k * PI) * 0.1;
      }), say$4('fm_superman'), air(), P$2(N('superman', 1), 900, function (b, ms, k) {
        b.y = b._y0 - Math.sin(k * PI / 2) * Math.min(vh$1() * 0.35, b._y0 - ht(b) - 10);
      }), P$2(N('superman', 1), 1500, function (b, ms, k) {
        b.x = clamp(b._x0 + Math.sin(k * PI * 2) * 60 * S$1(b), 20, vw$3() - 20);
        b.oy = Math.sin(ms / 250) * 4;
        every$1(b, ms, 250, function () {
          pop('sparkle', b.x - b.facing * 14 * S$1(b), b.y - 6 * S$1(b), {
            life: 800
          });
        });
      }), P$2(N('superman', 1), 700, function (b, ms, k) {
        b.y = b._y0 - (1 - k) * Math.min(vh$1() * 0.35, b._y0 - ht(b) - 10);
      })].concat(down());
    }
  }, {
    id: 'potter',
    kw: ['гарри поттер', 'гаррі поттер', 'harry potter', 'фантастические твари', 'фантастичні звірі', 'fantastic beasts', 'хогвартс', 'hogwarts'],
    run: function run(a, el) {
      return [say$4('fm_potter'), P$2(N('potter'), 1400, function (b, ms) {
        every$1(b, ms, 300, function () {
          shoot('sparkle', b, el, 500);
        });
      }), pokeEl(el, 'glow', 1200), P$2(N('potter', 1), 1200, function (b, ms) {
        every$1(b, ms, 400, function () {
          popHead('sparkle', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'starwars',
    kw: ['звёздные войны', 'звездные войны', 'зоряні війни', 'star wars', 'мандалорец', 'мандалорець', 'mandalorian', 'андор', 'andor', 'джедай', 'jedi', 'скайуокер', 'скайвокер', 'skywalker', 'асока', 'ahsoka'],
    run: function run(a, el) {
      return [say$4('fm_starwars'), P$2(N('starwars'), 1600, function (b, ms) {
        b.rot = Math.sin(ms / 120) * 12;
        every$1(b, ms, 400, function () {
          pop('flash', b.headX() + b.facing * 14 * S$1(b), b.headY(), {
            life: 400
          });
        });
      }), P$2(N('starwars', 1), 800, function (b, ms, k) {
        b.ox = Math.sin(k * PI) * 18 * S$1(b);
      }), pokeEl(el, 'flash', 600)].concat(CLEAN$2);
    }
  }, {
    id: 'thor',
    kw: ['мстители', 'месники', 'avengers', 'тор', 'thor', 'локи', 'локі', 'loki'],
    run: function run(a, el) {
      return [say$4('fm_thor'), air(), P$2(N('thor'), 700, function (b, ms, k) {
        b.oy = -Math.sin(k * PI) * 30 * S$1(b);
      }), P$2(N('thor', 1), 900, function (b, ms) {
        b.ox = Math.sin(ms / 25) * 2;
        every$1(b, ms, 200, function () {
          pop(pick(['flash', 'dust']), b.x + b.facing * 12 * S$1(b) + rand(-10, 10), b.y - 4, {
            life: 600
          });
        });
      }), pokeEl(el, 'flash', 800)].concat(CLEAN$2);
    }
  }, {
    id: 'ironman',
    kw: ['железный человек', 'залізна людина', 'iron man', 'ironman'],
    run: function run(a, el) {
      return [say$4('fm_ironman'), air(), P$2(N('ironman'), 1400, function (b, ms, k) {
        b.y = b._y0 - Math.sin(Math.min(1, k * 2) * PI / 2) * 50 * S$1(b);
        b.oy = Math.sin(ms / 160) * 3;
        every$1(b, ms, 150, function () {
          pop('flame', b.x, b.y + 4 * S$1(b), {
            life: 500
          });
        });
      }), P$2('zap', 900, function (b, ms) {
        b.y = b._y0 - 50 * S$1(b);
        every$1(b, ms, 300, function () {
          shoot('beam', b, el, 300);
        });
      }), pokeEl(el, 'flash', 600)].concat(down());
    }
  }, {
    id: 'hulk',
    kw: ['халк', 'hulk'],
    run: function run(a, el) {
      return [say$4('fm_hulk'), P$2(N('hulk'), 1400, function (b, ms, k) {
        var s = 1 + Math.min(1, k * 1.5) * 0.4;
        b.sx = s;
        b.sy = s;
        every$1(b, ms, 350, function () {
          popHead('anger', b);
        });
      }), P$2(N('hulk', 1), 900, function (b, ms) {
        b.sx = 1.4;
        b.sy = 1.4;
        b.oy = -Math.abs(Math.sin(ms / 110)) * 8 * S$1(b);
        every$1(b, ms, 220, function () {
          pop('dust', b.x + rand(-14, 14), b.y, {
            life: 600
          });
        });
      }), pokeEl(el, 'flash', 700), P$2(N('hulk'), 600, function (b, ms, k) {
        var s = 1.4 - k * 0.4;
        b.sx = s;
        b.sy = s;
      })].concat(CLEAN$2);
    }
  }, {
    id: 'captain',
    kw: ['капитан америка', 'капітан америка', 'captain america'],
    run: function run(a, el) {
      return [say$4('fm_captain'), P$2(N('captain'), 700), {
        call: function call(b) {
          var p = aim(b, el);
          projectile('toy_frisbee', b.headX(), b.headY() + 6 * S$1(b), p.x, p.y, 600);
          setTimeout(function () {
            projectile('toy_frisbee', p.x, p.y, b.headX(), b.headY() + 6 * S$1(b), 600);
          }, 650);
        }
      }, P$2(N('captain', 1), 650), pokeEl(el, 'flash', 500), P$2(N('captain', 1), 650), P$2(N('captain'), 700, function (b, ms) {
        every$1(b, ms, 300, function () {
          popHead('star', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'frozen',
    kw: ['холодное сердце', 'крижане серце', 'frozen'],
    run: function run(a, el) {
      return [say$4('fm_frozen'), P$2(N('frozen'), 1800, function (b, ms, k) {
        b.rot = k * 360;
        every$1(b, ms, 200, function () {
          popHead(pick(['sparkle', 'note']), b);
        });
      }), pokeEl(el, 'glow', 1200), P$2(N('frozen', 1), 900)].concat(CLEAN$2);
    }
  }, {
    id: 'lionking',
    kw: ['король лев', 'the lion king', 'lion king', 'муфаса', 'mufasa'],
    run: function run(a) {
      return [P$2(N('lionking'), 2200, function (b, ms, k) {
        b.sy = 1 + Math.sin(Math.min(1, k * 2) * PI / 2) * 0.12;
        every$1(b, ms, 500, function () {
          pop('star', b.x + rand(-60, 60), b.headY() - rand(10, 40), {
            life: 1400
          });
        });
      }), say$4('fm_lionking'), P$2(N('lionking', 1), 900)].concat(CLEAN$2);
    }
  }, {
    id: 'titanic',
    kw: ['титаник', 'титанік', 'titanic'],
    run: function run(a) {
      return [say$4('fm_titanic'), P$2(N('titanic'), 2600, function (b, ms) {
        b.rot = Math.sin(ms / 500) * 5;
        b.ox = Math.sin(ms / 700) * 3;
        every$1(b, ms, 700, function () {
          popHead('heart', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'jurassic',
    kw: ['парк юрского периода', 'парк юрського періоду', 'мир юрского периода', 'світ юрського періоду', 'jurassic'],
    run: function run(a, el) {
      return [P$2(N('jurassic', 1), 900, function (b, ms) {
        b.ox = Math.sin(ms / 25) * 2;
        every$1(b, ms, 400, function () {
          popHead('exclaim', b);
        });
      }), say$4('fm_jurassic'), P$2(N('jurassic'), 1800, function (b, ms, k) {
        b.ox = Math.sin(k * PI * 2) * 20 * S$1(b);
        b.oy = -Math.abs(Math.sin(ms / 150)) * 3;
        every$1(b, ms, 300, function () {
          pop('dust', b.x + b.ox, b.y, {
            life: 700
          });
        });
      }), pokeEl(el, 'flash', 400)].concat(CLEAN$2);
    }
  }, {
    id: 'matrix',
    kw: ['матрица', 'матриця', 'matrix'],
    run: function run(a) {
      return [say$4('fm_matrix'), P$2(N('matrix'), 2200, function (b, ms, k) {
        b.rot = -Math.sin(k * PI) * 70 * b.facing * b.facing;
        if (!b._fl) {
          b._fl = 1;
          for (var i = 0; i < 3; i++) (function (i) {
            setTimeout(function () {
              projectile('pellet', vw$3() - 20, b.headY() - 8 - i * 12, 20, b.headY() - 8 - i * 12, 1600);
            }, 200 + i * 250);
          })(i);
        }
      })].concat(CLEAN$2);
    }
  }, {
    id: 'fast',
    kw: ['форсаж', 'fast & furious', 'fast and furious', 'the fast and the furious', 'fast x', 'хоббс и шоу', 'гоббс і шоу', 'hobbs & shaw'],
    run: function run(a) {
      return [say$4('fm_fast'), P$2(N('fast'), 1600, function (b, ms, k) {
        b.ox = Math.sin(k * PI) * 120 * S$1(b);
        every$1(b, ms, 120, function () {
          pop('dust', b.x + b.ox * b.facing - b.facing * 12, b.y, {
            life: 500
          });
        });
      }), P$2(N('fast', 1), 500, function (b, ms) {
        b.rot = -10;
        b.ox = Math.sin(ms / 30) * 2;
      })].concat(CLEAN$2);
    }
  }, {
    id: 'pirates',
    kw: ['пираты карибского моря', 'пірати карибського моря', 'pirates of the caribbean'],
    run: function run(a, el) {
      return [P$2(N('pirates', 1), 1800, function (b, ms, k) {
        b.rot = Math.sin(ms / 160) * 10;
        b.ox = Math.sin(k * PI * 2) * 12 * S$1(b);
      }), say$4('fm_pirates'), P$2(N('pirates'), 1000, function (b, ms) {
        every$1(b, ms, 350, function () {
          pop('flash', b.headX() + b.facing * 14 * S$1(b), b.headY(), {
            life: 400
          });
        });
      }), pokeEl(el, 'flash', 500)].concat(CLEAN$2);
    }
  }, {
    id: 'shrek',
    kw: ['шрек', 'shrek'],
    run: function run(a) {
      return [P$2(N('shrek', 1), 800, function (b, ms) {
        b.ox = Math.sin(ms / 30) * 2;
        every$1(b, ms, 400, function () {
          popHead('exclaim', b);
        });
      }), say$4('fm_shrek'), P$2(N('shrek'), 2000, function (b, ms) {
        every$1(b, ms, 500, function () {
          pop('sweat', b.x + rand(-14, 14), b.y - 6, {
            life: 900
          });
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'joker',
    kw: ['джокер', 'joker'],
    run: function run(a) {
      return [say$4('fm_joker'), P$2(N('joker'), 2200, function (b, ms) {
        b.oy = -Math.abs(Math.sin(ms / 140)) * 6;
        every$1(b, ms, 550, function () {
          label(t('fm_ha'), b.headX() + rand(-30, 30), b.headY() - rand(10, 30) * S$1(b), 700, 'lpet-label--small');
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'kong',
    kw: ['годзилла', 'годзілла', 'godzilla', 'кинг-конг', 'кінг-конг', 'king kong', 'конг', 'kong'],
    run: function run(a, el) {
      return [P$2(N('kong'), 1500, function (b, ms) {
        var s = 1 + Math.abs(Math.sin(ms / 90)) * 0.05;
        b.sx = s;
        b.sy = s;
        every$1(b, ms, 250, function () {
          popHead('dust', b);
        });
      }), say$4('fm_kong'), P$2(N('kong', 1), 1000, function (b, ms) {
        b.ox = Math.sin(ms / 30) * 2;
        every$1(b, ms, 300, function () {
          popHead('anger', b);
        });
      }), pokeEl(el, 'flash', 700)].concat(CLEAN$2);
    }
  }, {
    id: 'minions',
    kw: ['миньоны', 'міньйони', 'minions', 'гадкий я', 'нікчемний я', 'despicable me'],
    run: function run(a) {
      return [say$4('fm_minions'), P$2(N('minions'), 1800, function (b, ms) {
        b.oy = -Math.abs(Math.sin(ms / 120)) * 10 * S$1(b);
        every$1(b, ms, 450, function () {
          popHead('note', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'panda',
    kw: ['кунг-фу панда', 'kung fu panda'],
    run: function run(a, el) {
      return [say$4('fm_panda'), P$2(N('panda'), 1500, function (b, ms) {
        b.rot = Math.sin(ms / 90) * 10;
        every$1(b, ms, 350, function () {
          pop('flash', b.headX() + b.facing * 12 * S$1(b), b.headY() + 6, {
            life: 350
          });
        });
      }), pokeEl(el, 'flash', 400), P$2(N('panda', 1), 1300, function (b, ms) {
        b.oy = -6 * S$1(b) - Math.sin(ms / 300) * 3;
        every$1(b, ms, 500, function () {
          popHead('sparkle', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'ghost',
    kw: ['охотники за привидениями', 'мисливці на привидів', 'ghostbusters'],
    run: function run(a, el) {
      return [{
        call: function call(b) {
          var p = aim(b, el);
          pop('cloud', p.x, p.y, {
            life: 1800
          });
        }
      }, say$4('fm_ghost'), P$2('zap', 1600, function (b, ms) {
        b.ox = Math.sin(ms / 40) * 1.5;
        every$1(b, ms, 260, function () {
          shoot('beam', b, el, 260);
        });
      }), P$2(N('ghost'), 800)].concat(CLEAN$2);
    }
  }, {
    id: 'terminator',
    kw: ['терминатор', 'термінатор', 'terminator'],
    run: function run(a) {
      return [P$2(N('terminator'), 1600, function (b, ms) {
        every$1(b, ms, 500, function () {
          pop('flash', b.headX(), b.headY() + 4 * S$1(b), {
            life: 300
          });
        });
      }), say$4('fm_terminator'), P$2(N('terminator', 1), 1600, function (b, ms, k) {
        b.sy = 1 - k * 0.8;
        b.alpha = 1 - k * 0.9;
      }), P$2(N('terminator', 1), 600, function (b, ms, k) {
        b.alpha = k;
      })].concat(CLEAN$2);
    }
  }, {
    id: 'topgun',
    kw: ['топ ган', 'top gun', 'лучший стрелок'],
    run: function run(a) {
      return [say$4('fm_topgun'), air(), P$2(N('topgun'), 1800, function (b, ms, k) {
        b.x = clamp(b._x0 + Math.sin(k * PI * 2) * 70 * S$1(b), 20, vw$3() - 20);
        b.y = b._y0 - (1 - Math.cos(k * PI * 2)) * 30 * S$1(b);
        b.rot = k * 360;
      })].concat(down());
    }
  }, {
    id: 'sherlock',
    kw: ['шерлок', 'sherlock', 'холмс', 'holmes'],
    run: function run(a, el) {
      return [P$2(N('sherlock'), 1600, function (b, ms, k) {
        b.ox = Math.sin(k * PI * 2) * 16 * S$1(b);
        every$1(b, ms, 600, function () {
          popHead('question', b);
        });
      }), pokeEl(el, 'glow', 900), P$2(N('sherlock', 1), 1100, function (b, ms) {
        every$1(b, ms, 2000, function () {
          popHead('exclaim', b);
        });
      }), say$4('fm_sherlock')].concat(CLEAN$2);
    }
  }, {
    id: 'dune',
    kw: ['дюна', 'dune'],
    run: function run(a) {
      return [say$4('fm_dune'), P$2(N('dune'), 1800, function (b, ms, k) {
        b.ox = Math.floor(k * 6) * 4 * S$1(b);
        every$1(b, ms, 300, function () {
          pop('dust', b.x + b.ox * b.facing, b.y, {
            life: 700
          });
        });
      }), P$2(N('dune', 1), 900, function (b, ms, k) {
        b.ox = 24 * S$1(b);
        b.oy = -Math.sin(k * PI) * 30 * S$1(b);
        if (k < 0.2) burst('dust', b.x + b.ox * b.facing, b.y, 1, {
          spread: 30
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'stranger',
    kw: ['очень странные дела', 'дивні дива', 'stranger things'],
    run: function run(a) {
      return [say$4('fm_stranger'), P$2(N('stranger'), 1800, function (b, ms) {
        b.alpha = Math.random() < 0.25 ? 0.25 : 1;
      }), P$2(N('stranger', 1), 1600, function (b, ms) {
        b.rot = 180;
        b.alpha = 0.8;
        b.ox = Math.sin(ms / 200) * 3;
      })].concat(CLEAN$2);
    }
  }, {
    id: 'squid',
    kw: ['игра в кальмара', 'гра в кальмара', 'squid game'],
    run: function run(a) {
      var s = [say$4('fm_squid')];
      for (var i = 0; i < 3; i++) {
        (function (i) {
          s.push(P$2(N('squid'), 700, function (b, ms, k) {
            b.ox = (i + k) * 10 * S$1(b);
          }));
          s.push(P$2(N('squid', 1), 900, function (b, ms) {
            b.ox = (i + 1) * 10 * S$1(b) + Math.sin(ms / 20) * 0.6;
          }));
        })(i);
      }
      s.push(say$4('fm_squid2', 1800));
      return s.concat(CLEAN$2);
    }
  }, {
    id: 'wednesday',
    kw: ['уэнсдэй', 'уэнздей', 'венсдей', 'венздей', 'wednesday'],
    run: function run(a) {
      return [say$4('fm_wednesday'), P$2(N('wednesday'), 2400, function (b, ms) {
        b.rot = Math.floor(ms / 400) % 2 ? 8 : -8;
        b.ox = Math.floor(ms / 800) % 2 ? 3 : -3;
      })].concat(CLEAN$2);
    }
  }, {
    id: 'witcher',
    kw: ['ведьмак', 'відьмак', 'witcher'],
    run: function run(a, el) {
      return [say$4('fm_witcher'), P$2(N('witcher'), 1200, function (b, ms, k) {
        b.rot = k * 360;
        every$1(b, ms, 300, function () {
          pop('flash', b.headX(), b.headY(), {
            life: 300
          });
        });
      }), P$2(N('witcher', 1), 800), pokeEl(el, 'flash', 500)].concat(CLEAN$2);
    }
  }, {
    id: 'thrones',
    kw: ['игра престолов', 'гра престолів', 'game of thrones', 'дом дракона', 'дім дракона', 'house of the dragon'],
    run: function run(a) {
      return [say$4('fm_thrones'), P$2(N('thrones'), 2200, function (b, ms) {
        every$1(b, ms, 450, function () {
          pop('flame', b.x - b.facing * rand(20, 50), b.y - rand(0, 30), {
            life: 900
          });
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'avatar',
    kw: ['аватар', 'avatar'],
    run: function run(a) {
      return [say$4('fm_avatar'), air(), P$2(N('avatar'), 1600, function (b, ms, k) {
        b.x = clamp(b._x0 + b.facing * k * 120 * S$1(b), 20, vw$3() - 20);
        b.y = b._y0 - Math.sin(k * PI) * 60 * S$1(b);
        every$1(b, ms, 200, function () {
          pop('sparkle', b.x, b.y, {
            life: 900
          });
        });
      })].concat(down()).concat([P$2(N('avatar', 1), 700)]);
    }
  }, {
    id: 'pokemon',
    kw: ['покемон', 'pokemon', 'pokémon', 'пикачу', 'пікачу', 'pikachu'],
    run: function run(a, el) {
      return [say$4('fm_pokemon'), P$2(N('pokemon'), 1500, function (b, ms) {
        every$1(b, ms, 200, function () {
          pop('flash', b.x + rand(-16, 16), b.headY() + rand(0, 16), {
            life: 300
          });
        });
      }), P$2('zap', 700, function (b, ms) {
        every$1(b, ms, 250, function () {
          shoot('beam', b, el, 250);
        });
      }), pokeEl(el, 'flash', 500)].concat(CLEAN$2);
    }
  }, {
    id: 'deadpool',
    kw: ['дэдпул', 'дедпул', 'deadpool'],
    run: function run(a, el) {
      return [P$2(N('deadpool', 1), 1000, function (b, ms) {
        b.rot = Math.sin(ms / 60) * 14;
      }), pokeEl(el, 'flash', 400), say$4('fm_deadpool'), P$2(N('deadpool'), 1400, function (b, ms) {
        every$1(b, ms, 350, function () {
          popHead('heart', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'barbie',
    kw: ['барби', 'барбі', 'barbie'],
    run: function run(a, el) {
      return [say$4('fm_barbie'), pokeEl(el, 'pink', 1600), P$2(N('barbie'), 1800, function (b, ms, k) {
        b.rot = k * 360;
        every$1(b, ms, 300, function () {
          popHead('heart', b);
        });
      })].concat(CLEAN$2);
    }
  }, {
    id: 'toystory',
    kw: ['история игрушек', 'історія іграшок', 'toy story'],
    run: function run(a) {
      return [P$2(N('toystory'), 1200, function (b, ms, k) {
        b.ox = Math.sin(k * PI) * 10 * S$1(b);
      }), say$4('fm_toystory'), P$2(N('toystory', 1), 1600)].concat(CLEAN$2);
    }
  }];
  var BY = {};
  FILMS.forEach(function (f) {
    BY[f.id] = f;
  });
  function ids() {
    return FILMS.map(function (f) {
      return f.id;
    });
  }

  // ---------- Распознавание названий ----------
  var LETTER = /[a-zа-яёіїєґ0-9]/;
  function norm(s) {
    return (s || '').toLowerCase().replace(/ё/g, 'е').replace(/[\u2010-\u2015]/g, '-').replace(/[«»"“”]/g, '').replace(/\s+/g, ' ').trim();
  }
  function hasWord(text, kw) {
    kw = norm(kw);
    var i = text.indexOf(kw);
    while (i !== -1) {
      var before = i ? text.charAt(i - 1) : ' ';
      var after = text.charAt(i + kw.length) || ' ';
      if (!LETTER.test(before) && !LETTER.test(after)) return true;
      i = text.indexOf(kw, i + 1);
    }
    return false;
  }
  function match(title) {
    var s = norm(title);
    if (!s) return null;
    for (var i = 0; i < FILMS.length; i++) {
      for (var j = 0; j < FILMS[i].kw.length; j++) if (hasWord(s, FILMS[i].kw[j])) return FILMS[i].id;
    }
    return null;
  }
  function onScreen(el) {
    var r = el.getBoundingClientRect();
    return r.width > 10 && r.left >= 0 && r.right <= vw$3() && r.top >= 0 && r.bottom <= vh$1() * 0.95;
  }

  // Карточки известных фильмов, видимые сейчас: [{ id, el (постер), title }]
  // Все названия фильма: подпись на карточке + данные карточки Lampa (card_data: title,
  // original_title, name, original_name) — так узнаётся и короткая подпись, и оригинал.
  function dataTitles(d) {
    if (!d || typeof d !== 'object') return '';
    return [d.title, d.original_title, d.name, d.original_name].filter(function (x) {
      return typeof x === 'string';
    }).join(' | ');
  }
  function cardText(card) {
    var tEl = card.querySelector('.card__title');
    return (tEl && tEl.textContent || '') + ' | ' + dataTitles(card.card_data);
  }
  function shortTitle(card) {
    var d = card.card_data;
    var tEl = card.querySelector('.card__title');
    return (tEl && tEl.textContent || d && (d.title || d.name) || '').trim();
  }

  // Карточки известных фильмов, видимые сейчас: [{ id, el (постер), title }]
  function scan() {
    var out = [];
    var cards = document.querySelectorAll('.activity--active .card');
    for (var i = 0; i < cards.length && i < 80; i++) {
      var view = cards[i].querySelector('.card__view') || cards[i];
      if (!onScreen(view)) continue;
      var id = match(cardText(cards[i]));
      if (id) out.push({
        id: id,
        el: view,
        title: shortTitle(cards[i])
      });
    }
    return out;
  }

  // Открыта страница фильма: данные берутся из активности Lampa (card), запасной путь — заголовок
  function fullPage() {
    var txt = '';
    var key = '';
    try {
      var act = Lampa.Activity.active();
      if (act && act.component === 'full' && act.card) {
        txt = dataTitles(act.card);
        key = String(act.card.id || txt);
      }
    } catch (e) {}
    var ft = document.querySelector('.activity--active .full-start-new__title, .activity--active .full-start__title');
    if (ft) {
      var img = ft.querySelector('img');
      txt += ' | ' + (ft.textContent || '') + ' | ' + (img && img.getAttribute('alt') || '');
      if (!key) key = (ft.textContent || '').trim();
    }
    if (!key) return null;
    var id = match(txt);
    if (!id) return {
      key: key,
      id: null
    };
    // стоит на заголовке (середина экрана — есть место для паутины и полётов)
    var el = ft && onScreen(ft) && ft.getBoundingClientRect().top > vh$1() * 0.2 ? ft : null;
    return {
      key: key,
      id: id,
      el: el,
      title: txt.split(' | ')[0]
    };
  }

  // Название карточки, на которой фокус пульта
  function focused() {
    var f = document.querySelector('.activity--active .card.focus');
    if (f) {
      var id = match(cardText(f));
      if (id) return {
        id: id,
        el: f.querySelector('.card__view') || f,
        title: shortTitle(f)
      };
    }
    return null;
  }

  // Для тест-панели: что сейчас узнано на экране
  function recognised() {
    var m = {};
    scan().forEach(function (x) {
      m[x.id] = x.title;
    });
    var fp = fullPage();
    if (fp && fp.id) m[fp.id] = fp.title;
    return m;
  }

  // Ряд «популярное / топ / тренды» на экране
  var POP_RE = /попул|топ|тренд|popular|top|trend|сейчас смотрят|зараз дивляться|now watching/i;
  function popularRow() {
    var els = document.querySelectorAll('.activity--active .items-line__title');
    for (var i = 0; i < els.length; i++) {
      if (onScreen(els[i]) && POP_RE.test(els[i].textContent || '')) return els[i];
    }
    return null;
  }

  // ---------- Сценарии ----------
  function perch(el) {
    return [{
      anim: 'crouch',
      dur: 140
    }, {
      jump: function jump(b) {
        return el && perchOn(el) || floorTarget(b.x, b);
      }
    }, {
      face: 'center'
    }];
  }
  function build$2(a, id, el, noPerch) {
    var f = BY[id];
    if (!f) return null;
    var s = [CLEAN$2];
    if (el && !noPerch) s = s.concat(perch(el));
    s = s.concat(f.run(a, el));
    s.push({
      anim: 'sit',
      dur: 700
    });
    s.onDone = clearLines;
    return s;
  }

  // звезда на красной дорожке (ряд популярного без узнанных фильмов)
  function buildStar(a, el) {
    var s = [CLEAN$2].concat(el ? perch(el) : []);
    s.push(say$4('fm_star'));
    s.push(P$2(N('star'), 2200, function (b, ms, k) {
      b.ox = Math.sin(k * PI) * 30 * S$1(b);
      every$1(b, ms, 260, function () {
        pop('flash', b.x + rand(-50, 50), b.headY() - rand(0, 30), {
          life: 350
        });
      });
    }));
    s = s.concat(build$4(a, pick(['wave', 'curtsy', 'proud_pose', 'blow_kiss'])) || []);
    s.push(CLEAN$2, {
      anim: 'sit',
      dur: 600
    });
    return s;
  }

  // кинокритик: рейтинг на карточке
  function critic() {
    var votes = document.querySelectorAll('.activity--active .card__vote');
    var list = [];
    for (var i = 0; i < votes.length && i < 60; i++) {
      var v = parseFloat((votes[i].textContent || '').replace(',', '.'));
      if (!isNaN(v) && v > 0 && v <= 10 && onScreen(votes[i]) && (v >= 7.5 || v <= 6)) list.push({
        el: votes[i],
        v: v
      });
    }
    return list.length ? pick(list) : null;
  }
  function buildCritic(a, c) {
    var card = c.el.closest ? c.el.closest('.card') : null;
    var view = card ? card.querySelector('.card__view') : null;
    var hi = c.v >= 7.5;
    var s = [CLEAN$2].concat(perch(view || c.el));
    s.push({
      call: function call(b) {
        label('★ ' + c.v.toFixed(1) + ' — ' + t(hi ? pick(['fm_crit_hi1', 'fm_crit_hi2', 'fm_crit_hi3']) : pick(['fm_crit_lo1', 'fm_crit_lo2', 'fm_crit_lo3'])), b.headX(), b.headY() - 34 * S$1(b), 2800);
      }
    });
    s.push(pokeEl(c.el, hi ? 'glow' : 'flash', 900));
    s.push(P$2(N(hi ? 'critic_hi' : 'critic_lo'), 2000, function (b, ms) {
      if (hi) {
        b.oy = -Math.abs(Math.sin(ms / 130)) * 5;
        every$1(b, ms, 300, function () {
          popHead('star', b);
        });
      } else every$1(b, ms, 800, function () {
        popHead('zzz', b);
      });
    }));
    s.push(CLEAN$2, {
      anim: 'sit',
      dur: 600
    });
    return s;
  }

  // ---------- Трогает всё подряд ----------
  // list — объекты с экрана [{ el, rect, name }]
  function buildSpree(a, list) {
    if (!list || list.length < 2) return null;
    // ближайшие друг к другу по пути слева направо (или наоборот)
    var dir = chance(0.5) ? 1 : -1;
    list.sort(function (x, y) {
      return (x.rect.left - y.rect.left) * dir;
    });
    var start = Math.floor(rand(0, Math.max(1, list.length - 5)));
    var path = list.slice(start, start + Math.min(7, Math.max(3, Math.floor(rand(3, 8)))));
    var s = [CLEAN$2, say$4('fm_spree', 1800)];
    path.forEach(function (it, i) {
      var el = it.el;
      s.push({
        anim: 'crouch',
        dur: 110
      });
      s.push({
        jump: function jump(b) {
          var r = el.getBoundingClientRect();
          if (r.top < vh$1() * 0.14) return {
            x: r.left + r.width / 2,
            y: Math.min(vh$1() - 4, r.bottom + 22 * b.ps)
          };
          return perchOn(el) || floorTarget(r.left + r.width / 2, b);
        }
      });
      s.push({
        face: chance(0.5) ? 1 : -1
      });
      s.push(P$2(N('tap'), 520, function (b, ms) {
        if (!b._fl || b._fl !== el) {
          b._fl = el;
          poke(el, 'lpet-hl--flash', 400);
          pop('paw', b.headX() + b.facing * 10 * S$1(b), b.headY() + 4 * S$1(b), {
            life: 700
          });
          if (it.name && chance(0.45)) label(it.name, b.headX(), b.headY() - 26 * S$1(b), 900, 'lpet-label--small');
        }
      }));
    });
    s.push(CLEAN$2, say$4(pick(['fm_spree_end1', 'fm_spree_end2', 'fm_spree_end3']), 2200), {
      anim: 'sit',
      dur: 1200
    });
    return s;
  }

  // «Принеси!»: питомец убегает за край экрана — в боковое меню, в шапку, в настройки, на
  // страницу фильма, в другой раздел — и возвращается с копией кнопки или карточки в зубах.
  // Кладёт её перед зрителем. Нажатие (палец/мышь) на принесённое делает то же, что оригинал:
  //  - пункт бокового меню / кнопка шапки — клик по оригиналу (он всегда есть в DOM Lampa);
  //  - раздел настроек — открыть настройки и нажать этот раздел;
  //  - кнопка фильма / карточка из другого раздела — открыть страницу фильма (Activity.push full).
  // Оригиналы не прячутся и не меняются: питомец носит только визуальную копию.

  function vw$2() {
    return window.innerWidth || 1280;
  }
  function vh() {
    return window.innerHeight || 720;
  }

  // ---------- Память о кнопках с других экранов ----------
  var mem = {
    settings: {},
    film: [],
    cards: []
  };
  function snap(el, extra) {
    var r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return null;
    var cs = window.getComputedStyle ? window.getComputedStyle(el) : {};
    var o = {
      node: el.cloneNode(true),
      w: r.width,
      h: r.height,
      style: {
        color: cs.color || '#fff',
        font: cs.font || '',
        fontSize: cs.fontSize || '',
        fontWeight: cs.fontWeight || '',
        lineHeight: cs.lineHeight || '',
        background: cs.backgroundColor || ''
      },
      label: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40)
    };
    for (var k in extra) o[k] = extra[k];
    return o;
  }
  function activeCard() {
    try {
      var act = Lampa.Activity.active();
      return act && act.component === 'full' && act.card && act.card.id ? act.card : null;
    } catch (e) {
      return null;
    }
  }
  function cardLite(d, src) {
    return {
      id: d.id,
      title: d.title,
      name: d.name,
      original_title: d.original_title,
      original_name: d.original_name,
      poster_path: d.poster_path,
      backdrop_path: d.backdrop_path,
      release_date: d.release_date,
      first_air_date: d.first_air_date,
      vote_average: d.vote_average,
      source: d.source || src || 'tmdb'
    };
  }

  // вызывается из мира раз в ~2 с: запоминает, что видно сейчас
  function remember() {
    // разделы настроек (панель настроек открыта)
    var sf = document.querySelectorAll('.settings .settings-folder');
    for (var i = 0; i < sf.length && i < 20; i++) {
      var comp = sf[i].getAttribute('data-component');
      if (comp && !mem.settings[comp]) {
        var s = snap(sf[i], {
          kind: 'settings',
          comp: comp
        });
        if (s) mem.settings[comp] = s;
      }
    }
    // кнопки на странице фильма
    var card = activeCard();
    if (card) {
      var have = mem.film.filter(function (f) {
        return f.card.id === card.id;
      })[0];
      if (!have) {
        var btns = document.querySelectorAll('.activity--active .full-start__button');
        var list = [];
        for (var j = 0; j < btns.length && list.length < 6; j++) {
          if (btns[j].classList.contains('hide')) continue;
          var b = snap(btns[j], {
            kind: 'film',
            cls: (btns[j].className.match(/button--[a-z_-]+|view--[a-z_-]+/) || [''])[0]
          });
          if (b) list.push(b);
        }
        if (list.length) {
          var src = '';
          try {
            src = Lampa.Activity.active().source;
          } catch (e) {}
          mem.film.unshift({
            card: cardLite(card, src),
            buttons: list
          });
          if (mem.film.length > 3) mem.film.pop();
        }
      }
    }
    // карточки фильмов из разделов (чтобы потом принести «из другого меню»)
    var comp2 = '';
    try {
      comp2 = Lampa.Activity.active().component;
    } catch (e) {}
    var cards = document.querySelectorAll('.activity--active .card');
    for (var c = 0; c < cards.length && c < 40; c++) {
      var d = cards[c].card_data;
      if (!d || !d.id || mem.cards.some(function (x) {
        return x.card.id === d.id;
      })) continue;
      var view = cards[c];
      var r = view.getBoundingClientRect();
      if (r.width < 40 || r.top > vh() || r.bottom < 0) continue;
      var sc = snap(view, {
        kind: 'card',
        card: cardLite(d, d.source),
        from: comp2
      });
      if (!sc) continue;
      sc.label = (d.title || d.name || '').slice(0, 40);
      mem.cards.unshift(sc);
      if (mem.cards.length > 40) mem.cards.pop();
    }
  }

  // ---------- Что можно принести прямо сейчас ----------
  var HEAD = ['open--search', 'open--settings', 'notice--icon', 'open--profile', 'open--broadcast'];
  function liveSources() {
    var out = [];
    var menu = document.querySelectorAll('.wrap__left .menu .menu__item');
    for (var i = 0; i < menu.length; i++) {
      var act = menu[i].getAttribute('data-action');
      if (!act || act === 'console' || act === 'edit') continue;
      var tEl = menu[i].querySelector('.menu__text');
      out.push({
        kind: 'menu',
        el: menu[i],
        label: ((tEl || menu[i]).textContent || '').trim(),
        side: -1
      });
    }
    for (var h = 0; h < HEAD.length; h++) {
      var he = document.querySelector('.head .' + HEAD[h]);
      if (he && !he.classList.contains('hide')) out.push({
        kind: 'head',
        el: he,
        label: t('fe_head_' + HEAD[h].replace(/[^a-z]/g, '')),
        side: 1
      });
    }
    return out;
  }
  function curFilmId() {
    var c = activeCard();
    return c ? c.id : null;
  }
  function sources(kind) {
    var out = [];
    if (!kind || kind === 'menu' || kind === 'head') out = out.concat(liveSources().filter(function (x) {
      return !kind || x.kind === kind;
    }));
    if (!kind || kind === 'settings') for (var k in mem.settings) out.push({
      kind: 'settings',
      snap: mem.settings[k],
      label: mem.settings[k].label,
      side: 1
    });
    if (!kind || kind === 'film') {
      mem.film.forEach(function (f) {
        if (f.card.id === curFilmId()) return;
        f.buttons.forEach(function (b) {
          out.push({
            kind: 'film',
            snap: b,
            card: f.card,
            label: b.label || f.card.title || f.card.name,
            side: 1
          });
        });
      });
    }
    if (!kind || kind === 'card') {
      // карточки, которых сейчас нет на экране, — «из другого раздела»
      mem.cards.forEach(function (c) {
        var onNow = false;
        var cards = document.querySelectorAll('.activity--active .card');
        for (var i = 0; i < cards.length && !onNow; i++) if (cards[i].card_data && cards[i].card_data.id === c.card.id) onNow = true;
        if (!onNow) out.push({
          kind: 'card',
          snap: c,
          card: c.card,
          label: c.label,
          side: 1
        });
      });
    }
    return out;
  }
  function counts$1() {
    var m = {
      menu: 0,
      head: 0,
      settings: 0,
      film: 0,
      card: 0
    };
    sources().forEach(function (s) {
      m[s.kind]++;
    });
    return m;
  }

  // ---------- Действие принесённого ----------
  function openFilm(card) {
    try {
      var tv = !!(card.name && !card.title);
      Lampa.Activity.push({
        url: '',
        component: 'full',
        id: card.id,
        method: tv ? 'tv' : 'movie',
        card: card,
        source: card.source || 'tmdb'
      });
      return true;
    } catch (e) {
      return false;
    }
  }
  function useSource(src) {
    try {
      if (src.kind === 'menu' || src.kind === 'head') {
        if (!src.el || !document.body.contains(src.el)) return false;
        src.el.click();
        return true;
      }
      if (src.kind === 'settings') {
        var go = function go() {
          var f = document.querySelector('.settings .settings-folder[data-component="' + src.snap.comp + '"]');
          if (f) f.click();
        };
        if (document.querySelector('.settings .settings-folder')) go();else {
          var sb = document.querySelector('.head .open--settings');
          if (!sb) return false;
          sb.click();
          setTimeout(go, 700);
        }
        return true;
      }
      if (src.kind === 'film' || src.kind === 'card') return openFilm(src.card);
    } catch (e) {}
    return false;
  }

  // ---------- Сценарий ----------
  function say$3(text, ms) {
    return {
      call: function call(b) {
        label(text, b.headX(), b.headY() - 34 * b.ps / 4, ms || 2600);
      }
    };
  }
  function makeRec(src) {
    if (src.el) {
      var r = src.el.getBoundingClientRect();
      var cs = window.getComputedStyle ? window.getComputedStyle(src.el) : {};
      // пункт меню спрятан за краем — берём размер по содержимому
      var w = r.width > 8 ? r.width : 160;
      var h = r.height > 8 ? r.height : 40;
      return grabNode(src.el.cloneNode(true), w, h, {
        color: cs.color,
        font: cs.font,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        background: 'rgba(30,28,40,0.92)'
      });
    }
    var s = src.snap;
    return grabNode(s.node.cloneNode(true), s.w, s.h, s.style);
  }

  // pick: принудительный источник (из тест-панели) или вид ('menu', 'head', 'settings', 'film', 'card')
  function build$1(a, kind) {
    var list = sources(kind);
    if (!list.length) return null;
    // разнообразие: сперва случайный вид, потом предмет
    var kinds = {};
    list.forEach(function (x) {
      (kinds[x.kind] = kinds[x.kind] || []).push(x);
    });
    var kk = Object.keys(kinds);
    var src = pick(kinds[pick(kk)]);
    var side = src.side;
    var rec = null;
    var ps = a.ps / 4;
    var goKey = 'fe_go_' + src.kind;
    var s = [say$3(t(goKey), 2000), {
      anim: 'crouch',
      dur: 120
    }, {
      jump: function jump(b) {
        return floorTarget(clamp(b.x, 40, vw$2() - 40), b);
      }
    }, {
      call: function call(b) {
        b.anchor = null;
        b._x0 = b.x;
        b.facing = side;
      }
    },
    // убегает за край
    {
      anim: 'run',
      dur: 900,
      tick: function tick(b, ms) {
        var k = Math.min(1, ms / 900);
        var edge = side < 0 ? -40 * ps : vw$2() + 40 * ps;
        b.x = b._x0 + (edge - b._x0) * k;
        if (ms % 200 < 20) pop('dust', b.x - side * 10, b.y, {
          life: 500
        });
        b.dirty = true;
      }
    }, {
      call: function call(b) {
        b.alpha = 0;
      }
    },
    // «где-то там» роется
    {
      anim: 'run',
      dur: 1400 + rand(0, 900),
      tick: function tick(b, ms) {
        b.alpha = 0;
        if (ms % 450 < 20) pop(pick(['dust', 'question', 'sparkle']), side < 0 ? 18 : vw$2() - 18, b.y - rand(10, 60), {
          life: 700
        });
      }
    }, {
      call: function call(b) {
        rec = makeRec(src);
        b.carry = rec;
        b.alpha = 1;
        b.facing = -side;
        b._x1 = clamp(vw$2() / 2 + rand(-vw$2() * 0.15, vw$2() * 0.15), 60, vw$2() - 60);
        b._x0 = side < 0 ? -40 * ps : vw$2() + 40 * ps;
        b.x = b._x0;
      }
    },
    // бежит обратно с находкой
    {
      anim: 'run',
      dur: 1100,
      tick: function tick(b, ms) {
        var k = Math.min(1, ms / 1100);
        b.x = b._x0 + (b._x1 - b._x0) * k;
        b.dirty = true;
      }
    }, {
      anim: 'sit',
      dur: 300
    },
    // кладёт перед зрителем
    {
      call: function call(b) {
        b.carry = null;
        if (!rec) return;
        var gk = rec.w < 220 ? 0.95 : Math.max(0.45, 200 / rec.w);
        var half = rec.w * gk / 2;
        var gx = b.x + b.facing * (30 * ps + half + 10);
        if (gx - half < 8 || gx + half > vw$2() - 8) gx = b.x - b.facing * (30 * ps + half + 10);
        gx = clamp(gx, half + 8, vw$2() - half - 8);
        var gy = Math.max(rec.h * gk / 2 + 8, b.y - rec.h * gk / 2 - 2);
        var usable = src.kind === 'menu' || src.kind === 'head' ? !!(src.el && document.body.contains(src.el)) : true;
        gift(rec, gx, gy, gk, {
          hint: usable ? t('fe_hint') : '',
          ms: 30000,
          onTap: function onTap() {
            var ok = usable && useSource(src);
            a.world;
            label(t(ok ? 'fe_used' : 'fe_toy'), a.headX(), a.headY() - 34 * a.ps / 4, 2200);
            burst(ok ? 'sparkle' : 'heart', a.headX(), a.headY(), 3);
            return ok;
          },
          onTimeout: function onTimeout() {
            pop('question', a.headX(), a.headY() - 6, {
              life: 1000
            });
          }
        });
      }
    }, say$3(t('fe_back').replace('{n}', src.label ? '«' + src.label + '»' : t('fe_something')), 3200), {
      anim: 'happy',
      dur: 900,
      tick: function tick(b, ms) {
        b.oy = -Math.abs(Math.sin(ms / 140)) * 6 * ps;
        b.dirty = true;
      }
    }, {
      call: function call(b) {
        b.oy = 0;
        b.alpha = 1;
      }
    }, {
      anim: 'sit',
      dur: 1800
    }];
    s.onDone = function () {
      a.alpha = 1;
    };
    s._fetch = src.kind;
    return s;
  }

  // Погода: настоящие данные Open-Meteo (бесплатно, без ключа) для выбранного города.
  // Запрос уходит только с координатами города из списка — ничего личного. Нет сети или
  // ответа — погодных эффектов нет (ничего не выдумываем).
  // На экране: дождь, снег, туман, гроза, ветер (лёгкие CSS-частицы в слое питомца),
  // а питомец реагирует: зонтик, шарф и шапка, фонарик в тумане, мороженое в жару...

  var CITIES = [['kyiv', 50.45, 30.52], ['kharkiv', 49.99, 36.23], ['odesa', 46.48, 30.72], ['lviv', 49.84, 24.03], ['dnipro', 48.46, 35.04], ['zaporizhzhia', 47.84, 35.14], ['vinnytsia', 49.23, 28.47], ['poltava', 49.59, 34.55], ['chernihiv', 51.49, 31.29], ['sumy', 50.91, 34.80], ['zhytomyr', 50.25, 28.66], ['ivano', 48.92, 24.71], ['ternopil', 49.55, 25.59], ['uzhhorod', 48.62, 22.29], ['lutsk', 50.75, 25.34], ['rivne', 50.62, 26.25], ['khmelnytskyi', 49.42, 26.99], ['cherkasy', 49.44, 32.06], ['kropyvnytskyi', 48.51, 32.26], ['mykolaiv', 46.97, 32.00], ['kherson', 46.64, 32.62], ['chernivtsi', 48.29, 25.94], ['kryvyirih', 47.91, 33.39], ['bilatserkva', 49.80, 30.11], ['warsaw', 52.23, 21.01], ['krakow', 50.06, 19.94], ['berlin', 52.52, 13.40], ['prague', 50.08, 14.44], ['london', 51.51, -0.13], ['newyork', 40.71, -74.01], ['moscow', 55.76, 37.62], ['minsk', 53.90, 27.56], ['almaty', 43.24, 76.89], ['tbilisi', 41.72, 44.79], ['vilnius', 54.69, 25.28], ['riga', 56.95, 24.11]];
  function cityOf(id) {
    for (var i = 0; i < CITIES.length; i++) if (CITIES[i][0] === id) return CITIES[i];
    return CITIES[0];
  }

  // ---------- Данные ----------
  var cur = null; // { kind, temp, feels, wind, code, day, city, at }
  var forced = null; // { kind, until } — из тест-панели
  var loading = false;
  var lastTry = 0;
  var cfg = {
    on: true,
    city: 'kyiv'
  };

  // WMO weather code → наш вид погоды
  function kindOf(code, temp, wind) {
    var k = 'clear';
    if (code >= 95) k = 'storm';else if (code >= 71 && code <= 77 || code === 85 || code === 86) k = 'snow';else if (code >= 61 && code <= 67 || code >= 80 && code <= 82) k = 'rain';else if (code >= 51 && code <= 57) k = 'drizzle';else if (code === 45 || code === 48) k = 'fog';else if (code >= 1 && code <= 3) k = code === 3 ? 'cloudy' : 'clear';
    if ((k === 'clear' || k === 'cloudy') && wind >= 35) k = 'wind';
    if ((k === 'clear' || k === 'cloudy') && temp >= 28) k = 'hot';
    if ((k === 'clear' || k === 'cloudy' || k === 'wind') && temp <= -5) k = 'cold';
    return k;
  }
  function configure(on, city) {
    var changed = cfg.city !== city;
    cfg.on = !!on;
    cfg.city = city || 'kyiv';
    if (changed) {
      cur = null;
      lastTry = 0;
    }
  }
  function load() {
    if (loading || !cfg.on) return;
    loading = true;
    lastTry = now();
    var c = cityOf(cfg.city);
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + c[1] + '&longitude=' + c[2] + '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&timezone=auto';
    try {
      var x = new XMLHttpRequest();
      x.open('GET', url, true);
      x.timeout = 15000;
      x.onload = function () {
        loading = false;
        try {
          var d = JSON.parse(x.responseText).current;
          if (!d || d.weather_code == null) return;
          cur = {
            code: d.weather_code,
            temp: Math.round(d.temperature_2m),
            feels: Math.round(d.apparent_temperature),
            wind: Math.round(d.wind_speed_10m),
            day: d.is_day !== 0,
            city: c[0],
            at: now()
          };
          cur.kind = kindOf(cur.code, cur.feels, cur.wind);
        } catch (e) {}
      };
      x.onerror = x.ontimeout = function () {
        loading = false;
      };
      x.send();
    } catch (e) {
      loading = false;
    }
  }

  // раз в 20 минут (после ошибки — через 3 минуты)
  function update() {
    if (!cfg.on) return;
    var age = cur ? now() - cur.at : Infinity;
    if (age > 20 * 60000 && now() - lastTry > (cur ? 20 * 60000 : 3 * 60000)) load();
  }
  function current() {
    if (forced && now() < forced.until) return {
      kind: forced.kind,
      temp: forced.temp,
      feels: forced.temp,
      wind: forced.kind === 'wind' ? 45 : 8,
      day: true,
      city: cfg.city,
      forced: true
    };
    return cfg.on ? cur : null;
  }
  function force(kind) {
    var temps = {
      rain: 9,
      drizzle: 11,
      snow: -2,
      fog: 4,
      storm: 18,
      wind: 7,
      hot: 31,
      cold: -12,
      clear: 21,
      cloudy: 12
    };
    forced = {
      kind: kind,
      temp: temps[kind] != null ? temps[kind] : 10,
      until: now() + 90000
    };
  }
  function describe(w) {
    w = w || current();
    if (!w) return '';
    return t('wx_city_' + w.city) + ': ' + (w.temp > 0 ? '+' : '') + w.temp + '°, ' + t('wx_' + w.kind);
  }

  // ---------- Эффекты на экране ----------
  var layer$1 = null;
  var shown = '';
  var flashTimer = null;
  function el(cls, css) {
    var d = document.createElement('div');
    d.className = cls;
    if (css) d.style.cssText = css;
    return d;
  }
  function render(root, kind, show) {
    var want = show && kind && kind !== 'clear' && kind !== 'cloudy' && kind !== 'hot' && kind !== 'cold' ? kind : '';
    if (kind === 'cold' && show) want = 'cold';
    if (want === shown) return;
    shown = want;
    if (layer$1 && layer$1.parentNode) layer$1.parentNode.removeChild(layer$1);
    clearInterval(flashTimer);
    layer$1 = null;
    if (!want || !root) return;
    layer$1 = el('lpet-wx lpet-wx--' + want);
    var i;
    if (want === 'rain' || want === 'drizzle' || want === 'storm') {
      var n = want === 'drizzle' ? 14 : 28;
      for (i = 0; i < n; i++) layer$1.appendChild(el('lpet-wx__drop', 'left:' + rand(0, 100).toFixed(1) + '%;animation-delay:-' + rand(0, 1.2).toFixed(2) + 's;animation-duration:' + rand(0.55, 0.9).toFixed(2) + 's'));
    }
    if (want === 'snow' || want === 'cold') {
      var m = want === 'cold' ? 8 : 26;
      for (i = 0; i < m; i++) layer$1.appendChild(el('lpet-wx__flake', 'left:' + rand(0, 100).toFixed(1) + '%;animation-delay:-' + rand(0, 8).toFixed(2) + 's;animation-duration:' + rand(6, 11).toFixed(2) + 's;width:' + rand(4, 9).toFixed(0) + 'px;height:' + rand(4, 9).toFixed(0) + 'px'));
    }
    if (want === 'fog') {
      layer$1.appendChild(el('lpet-wx__fog', 'bottom:0;animation-duration:38s'));
      layer$1.appendChild(el('lpet-wx__fog lpet-wx__fog--2', 'bottom:18%;animation-duration:52s'));
    }
    if (want === 'wind') {
      for (i = 0; i < 9; i++) layer$1.appendChild(el('lpet-wx__gust', 'top:' + rand(10, 90).toFixed(1) + '%;animation-delay:-' + rand(0, 3).toFixed(2) + 's;animation-duration:' + rand(1.4, 2.6).toFixed(2) + 's'));
    }
    if (want === 'storm') {
      var fl = el('lpet-wx__flash');
      layer$1.appendChild(fl);
      flashTimer = setInterval(function () {
        if (!chance(0.35)) return;
        fl.className = 'lpet-wx__flash';
        void fl.offsetWidth;
        fl.className = 'lpet-wx__flash lpet-wx__flash--on';
      }, 4000);
    }
    root.insertBefore(layer$1, root.firstChild);
  }

  // ---------- Кадры и сценки питомца ----------
  var AN$1 = {
    umbrella: '@6 lg=w1 e=h m=s pr=umbrella t=20 | lg=w2',
    umbrella_sit: '@2 sit e=c m=s pr=umbrella br=1 | br=0',
    puddle: '@8 jump e=h m=o t=40 | lg=wide e=w m=o sh=1',
    tongue_up: '@3 sit e=c m=o to hy=-3 | hy=-4',
    shiver_scarf: '@10 lg=cr by=1 e=s m=n ea=d pr=scarf t=-20 sh=1 | sh=-1',
    beanie_hug: '@3 sit p=2 e=c m=n pr=beanie ea=d br=1 | br=0 sh=1',
    snow_angel: '@6 fall e=h m=s p=1 bl | p=0',
    snowball: '@6 lg=kf hy=3 e=h m=s pr=scarf | rear p=5 e=w m=o pr=scarf',
    lantern: '@4 lg=w1 e=s m=n pr=lantern hy=1 | lg=w2',
    lost: '@3 sit e=w m=n hx=2 pr=lantern | hx=-2',
    thunder_hide: '@10 lie e=w m=n ea=d tr sh=1 | sh=-1',
    sunbathe: '@2 lie e=c m=s pr=shades br=1 | br=0',
    icecream: '@4 sit p=1 e=h m=o to pr=icecream | -to m=s',
    fan: '@10 sit p=1 e=c m=o to pr=fan | p=2',
    pant: '@8 lie e=c m=o to t=-10 | br=1',
    windy: '@6 lg=wide by=1 e=c m=n ea=b t=-60 hx=-1 | sh=1 t=-70',
    leaf: '@6 rear p=1 e=w m=o | p=2',
    clouds: '@2 sit e=s m=n hy=-2 | e=c',
    stars: '@2 sit p=1 e=w m=o hy=-3 pr=telescope'
  };
  for (var ak$1 in AN$1) registerAnim('wx_' + ak$1, parseAnim(AN$1[ak$1]));
  function vw$1() {
    return window.innerWidth || 1280;
  }
  function P$1(anim, dur, fn) {
    return {
      anim: 'wx_' + anim,
      dur: dur,
      tick: function tick(b, ms) {
        b.ox = 0;
        b.oy = 0;
        b.sx = 1;
        b.sy = 1;
        b.rot = 0;
        if (fn) fn(b, ms, Math.min(1, ms / dur));
        b.dirty = true;
      }
    };
  }
  function every(b, ms, ev, f) {
    if (!b._wp || ms < b._wp || ms - b._wp > ev) {
      b._wp = ms;
      f();
    }
  }
  function say$2(text, ms) {
    return {
      call: function call(b) {
        label(text, b.headX(), b.headY() - 34 * b.ps / 4, ms);
      }
    };
  }
  var CLEAN$1 = {
    call: function call(b) {
      b.ox = 0;
      b.oy = 0;
      b.sx = 1;
      b.sy = 1;
      b.rot = 0;
      b.alpha = 1;
      b._wp = 0;
    }
  };
  function toFloor$2() {
    return [{
      anim: 'crouch',
      dur: 100
    }, {
      jump: function jump(b) {
        return floorTarget(clamp(b.x, 50, vw$1() - 50), b);
      }
    }];
  }
  // идёт по полу туда-обратно
  function stroll(anim, dur, dist, fn) {
    return P$1(anim, dur, function (b, ms, k) {
      if (ms < 30 || b._sx0 == null) b._sx0 = b.x;
      b.ox = Math.sin(k * Math.PI * 2) * dist * b.ps / 4;
      b.facing = Math.cos(k * Math.PI * 2) >= 0 ? 1 : -1;
      if (fn) fn(b, ms, k);
    });
  }
  function splash(b) {
    pop('sweat', b.x + rand(-12, 12), b.y - 2, {
      life: 600
    });
  }
  var SCENES = {
    rain: [function () {
      return toFloor$2().concat([stroll('umbrella', 3200, 40, function (b, ms) {
        every(b, ms, 300, function () {
          pop('sweat', b.headX() + rand(-20, 20), b.headY() - 20, {
            life: 500
          });
        });
      }), P$1('umbrella_sit', 1600)]);
    }, function (w, a) {
      return toFloor$2().concat([P$1('puddle', 2400, function (b, ms) {
        b.oy = -Math.abs(Math.sin(ms / 160)) * 10 * b.ps / 4;
        every(b, ms, 320, function () {
          splash(b);
          splash(b);
        });
      })]).concat(build$4(a, 'wet_dog_shake') || []);
    }],
    drizzle: [function () {
      return [P$1('tongue_up', 2600, function (b, ms) {
        every(b, ms, 500, function () {
          pop('sweat', b.headX(), b.headY() - 30, {
            life: 600
          });
        });
      })];
    }, function () {
      return toFloor$2().concat([stroll('umbrella', 2600, 30)]);
    }],
    storm: [function () {
      return [P$1('thunder_hide', 2600, function (b, ms) {
        every(b, ms, 900, function () {
          pop('flash', b.headX(), b.headY() - 30, {
            life: 400
          });
        });
      }), P$1('umbrella_sit', 1400)];
    }],
    snow: [function () {
      return [P$1('tongue_up', 2400, function (b, ms) {
        every(b, ms, 450, function () {
          pop('sparkle', b.headX() + rand(-6, 6), b.headY() - 26, {
            life: 700
          });
        });
      })];
    }, function () {
      return toFloor$2().concat([P$1('snow_angel', 2400, function (b, ms) {
        every(b, ms, 400, function () {
          pop('sparkle', b.x + rand(-20, 20), b.y - 4, {
            life: 700
          });
        });
      })]);
    }, function () {
      return toFloor$2().concat([P$1('snowball', 1600, function (b, ms, k) {
        if (k > 0.55 && !b._sb) {
          b._sb = 1;
          projectile('sparkle', b.headX(), b.headY(), b.headX() + b.facing * 220, b.headY() - 60, 700);
        }
      }), {
        call: function call(b) {
          b._sb = 0;
        }
      }, {
        call: function call(b) {
          snowman(b);
        }
      }, P$1('beanie_hug', 1400)]);
    }],
    cold: [function () {
      return [P$1('shiver_scarf', 2400, function (b, ms) {
        every(b, ms, 700, function () {
          pop('cloud', b.headX() + b.facing * 10, b.headY() + 4, {
            life: 900
          });
        });
      }), P$1('beanie_hug', 1800)];
    }],
    fog: [function () {
      return toFloor$2().concat([stroll('lantern', 3000, 35, function (b, ms) {
        every(b, ms, 900, function () {
          pop('question', b.headX(), b.headY() - 6, {
            life: 900
          });
        });
      }), P$1('lost', 1600)]);
    }],
    wind: [function () {
      return [P$1('windy', 2600, function (b, ms) {
        b.rot = -8 * b.facing + Math.sin(ms / 90) * 3;
        every(b, ms, 350, function () {
          projectile('trinket_leaf', 0, b.headY() - rand(-20, 40), vw$1(), b.headY() - rand(-20, 60), 1200);
        });
      })];
    }, function () {
      return [P$1('leaf', 2000, function (b, ms) {
        every(b, ms, 500, function () {
          projectile('trinket_leaf', 0, b.headY() - 10, b.headX(), b.headY() - 4, 450);
        });
      })];
    }],
    hot: [function () {
      return [P$1('fan', 2200, function (b, ms) {
        every(b, ms, 500, function () {
          pop('sweat', b.headX(), b.headY(), {
            life: 700
          });
        });
      }), P$1('icecream', 2000)];
    }, function () {
      return toFloor$2().concat([P$1('pant', 2600, function (b, ms) {
        every(b, ms, 700, function () {
          pop('sweat', b.headX(), b.headY(), {
            life: 700
          });
        });
      })]);
    }],
    clear: [function (w) {
      return w && !w.day ? [P$1('stars', 2600, function (b, ms) {
        every(b, ms, 600, function () {
          pop('star', b.headX() + rand(-40, 40), b.headY() - rand(20, 60), {
            life: 1200
          });
        });
      })] : toFloor$2().concat([P$1('sunbathe', 3000, function (b, ms) {
        every(b, ms, 900, function () {
          pop('sparkle', b.headX(), b.headY() - 10, {
            life: 900
          });
        });
      })]);
    }],
    cloudy: [function () {
      return [P$1('clouds', 2400, function (b, ms) {
        every(b, ms, 1000, function () {
          pop('cloud', b.headX() + rand(-30, 30), b.headY() - 40, {
            life: 1600
          });
        });
      })];
    }]
  };

  // сугробик-снеговик рядом с питомцем (лепит его, потом тает)
  function snowman(b) {
    var root = document.querySelector('.lpet-fx-layer');
    if (!root) return;
    var s = el('lpet-snowman');
    s.style.left = Math.round(b.x + b.facing * 34 * b.ps / 4 - 14) + 'px';
    s.style.top = Math.round(b.y - 46) + 'px';
    s.innerHTML = '<i></i><i></i><i></i>';
    root.appendChild(s);
    setTimeout(function () {
      s.className += ' lpet-snowman--melt';
    }, 9000);
    setTimeout(function () {
      if (s.parentNode) s.parentNode.removeChild(s);
    }, 10500);
  }
  function scene(a, kindForce) {
    var w = current();
    var kind = kindForce || w && w.kind;
    if (!kind || !SCENES[kind]) return null;
    var s = [CLEAN$1, say$2(describe(w) + ' — ' + t(pick(['wx_say_' + kind + '_1', 'wx_say_' + kind + '_2'])), 3400)];
    s = s.concat(pick(SCENES[kind])(w, a));
    s.push(CLEAN$1, {
      anim: 'sit',
      dur: 800
    });
    s._weather = kind;
    return s;
  }

  // Тренировки: штанга, бег, скакалка, бокс, отжимания, растяжка.
  // Каждая тренировка — своя сценка на экране; в конце растут сила / выносливость / ловкость
  // (сохраняются в питомце). Чем больше сила, тем шире и «накачаннее» питомец.

  var KINDS = ['lift', 'run', 'rope', 'box', 'pushups', 'stretch'];
  var ICON = {
    lift: '🏋️',
    run: '🏃',
    rope: '🪢',
    box: '🥊',
    pushups: '💪',
    stretch: '🧘'
  };
  var AN = {
    lift_down: '@2 lg=wide by=2 e=a m=n pr=barbell hy=1 | sh=1',
    lift_up: 'rear p=5 e=a m=o pr=barbell br=1',
    lift_drop: 'lg=wide e=c m=o to',
    run: '@12 lg=w1 e=a m=o to pr=headband t=-20 | lg=up by=-2 | lg=w2 by=0 | lg=up by=-2',
    rope_up: 'jump e=a m=s pr=rope lg=up',
    rope_down: 'lg=tip e=a m=s pr=rope',
    box_a: 'rear p=1 e=a m=n pr=gloves hx=1',
    box_b: 'rear p=2 e=a m=o pr=gloves hx=2 sh=1',
    push_down: 'by=4 lg=kf e=a m=n pr=headband hy=2',
    push_up: 'by=1 lg=kf e=a m=o pr=headband',
    stretch_a: '@2 by=3 lg=kb e=c m=s t=60 | hy=2',
    stretch_b: '@2 rear p=5 e=c m=n br=1 | br=0',
    flex: '@3 rear p=4 e=a m=s br=1 | p=5 sh=1',
    rest: '@3 lie e=c m=o to | br=1',
    tired: '@2 lie e=s m=o to ea=d | e=c'
  };
  for (var ak in AN) registerAnim('tr_' + ak, parseAnim(AN[ak]));
  function vw() {
    return window.innerWidth || 1280;
  }
  function S(b) {
    return b.ps / 4;
  }
  function P(anim, dur, fn) {
    return {
      anim: 'tr_' + anim,
      dur: dur,
      tick: function tick(b, ms) {
        b.ox = 0;
        b.oy = 0;
        b.sx = 1;
        b.sy = 1;
        b.rot = 0;
        if (fn) fn(b, ms, Math.min(1, ms / dur));
        b.dirty = true;
      }
    };
  }
  function say$1(text, ms, cls) {
    return {
      call: function call(b) {
        label(typeof text === 'function' ? text(b) : text, b.headX(), b.headY() - 34 * S(b), ms || 2200, cls);
      }
    };
  }
  function count(n) {
    return {
      call: function call(b) {
        label(String(n), b.headX() + b.facing * 18 * S(b), b.headY() - 14 * S(b), 700, 'lpet-label--small');
      }
    };
  }
  function sweat(b) {
    pop('sweat', b.headX() + rand(-6, 6), b.headY(), {
      life: 700
    });
  }
  var CLEAN = {
    call: function call(b) {
      b.ox = 0;
      b.oy = 0;
      b.sx = 1;
      b.sy = 1;
      b.rot = 0;
      b.alpha = 1;
    }
  };
  function toFloor$1() {
    return [{
      anim: 'crouch',
      dur: 100
    }, {
      jump: function jump(b) {
        return floorTarget(clamp(b.x, 80, vw() - 80), b);
      }
    }];
  }

  // боксёрская груша рядом с питомцем
  var bag = null;
  function bagOn(b) {
    var root = document.querySelector('.lpet-fx-layer');
    if (!root) return;
    bagOff();
    bag = document.createElement('div');
    bag.className = 'lpet-bag';
    bag.style.left = Math.round(b.x + b.facing * 30 * S(b) - 12) + 'px';
    bag.style.top = Math.round(b.y - 70 * S(b) / 2 - 40) + 'px';
    bag.style.height = Math.round(70 * S(b) / 2 + 30) + 'px';
    root.appendChild(bag);
  }
  function bagHit() {
    if (!bag) return;
    bag.className = 'lpet-bag';
    void bag.offsetWidth;
    bag.className = 'lpet-bag lpet-bag--hit';
  }
  function bagOff() {
    if (bag && bag.parentNode) bag.parentNode.removeChild(bag);
    bag = null;
  }
  function reps(n, a1, d1, a2, d2, fn1, fn2) {
    var s = [];
    for (var i = 1; i <= n; i++) {
      s.push(P(a1, d1, fn1));
      s.push(P(a2, d2, fn2));
      s.push(count(i));
    }
    return s;
  }
  var BUILD = {
    lift: function lift() {
      return reps(5, 'lift_down', 650, 'lift_up', 750, null, function (b, ms) {
        b.sy = 1 + Math.sin(Math.min(1, ms / 300) * Math.PI / 2) * 0.05;
        if (ms < 40) sweat(b);
      }).concat([P('lift_drop', 600, function (b, ms) {
        if (ms < 40) pop('dust', b.x + b.facing * 16, b.y, {
          life: 600
        });
      })]);
    },
    run: function run() {
      return [P('run', 4200, function (b, ms, k) {
        var span = Math.min(vw() * 0.35, 260 * S(b));
        b.ox = Math.sin(k * Math.PI * 4) * span;
        b.facing = Math.cos(k * Math.PI * 4) >= 0 ? 1 : -1;
        if (ms % 400 < 25) pop('dust', b.x + b.ox * b.facing - b.facing * 10, b.y, {
          life: 500
        });
        if (ms % 900 < 25) sweat(b);
      })];
    },
    rope: function rope() {
      var s = [];
      for (var i = 1; i <= 8; i++) {
        s.push(P('rope_up', 230, function (b, ms, k) {
          b.oy = -Math.sin(k * Math.PI) * 12 * S(b);
        }));
        s.push(P('rope_down', 170));
        if (i % 2 === 0) s.push(count(i));
      }
      return s;
    },
    box: function box() {
      var s = [{
        call: bagOn
      }];
      for (var i = 1; i <= 6; i++) {
        s.push(P('box_a', 260));
        s.push(P('box_b', 260, function (b, ms) {
          b.ox = 4 * S(b);
          if (ms < 40) {
            bagHit();
            pop('flash', b.headX() + b.facing * 18 * S(b), b.headY() + 6, {
              life: 300
            });
          }
        }));
        s.push(count(i));
      }
      s.push({
        call: function call() {
          bagOff();
        }
      });
      return s;
    },
    pushups: function pushups() {
      return reps(6, 'push_down', 420, 'push_up', 420, null, function (b, ms) {
        if (ms < 30 && rand(0, 1) < 0.4) sweat(b);
      });
    },
    stretch: function stretch() {
      return [P('stretch_a', 1800, function (b, ms, k) {
        var s = Math.sin(k * Math.PI) * 0.2;
        b.sx = 1 + s;
        b.sy = 1 - s * 0.5;
      }), P('stretch_b', 1800, function (b, ms) {
        if (ms % 600 < 25) pop('sparkle', b.headX(), b.headY() - 8, {
          life: 800
        });
      })];
    }
  };
  function statName(k) {
    return t('fit_' + k);
  }
  function build(a, kind, auto) {
    kind = kind || pick(KINDS);
    var p = a.pet;
    var chk = canTrain(p);
    if (!chk.ok) {
      return [CLEAN, say$1(t('fit_no_' + chk.why), 2600), P('tired', 2200)];
    }
    var s = [CLEAN].concat(toFloor$1());
    s.push(say$1(ICON[kind] + ' ' + t('fit_start_' + kind), 2200));
    s = s.concat(BUILD[kind]());
    s.push(CLEAN);
    s.push({
      call: function call(b) {
        var r = train(kind, p, auto);
        if (!r) return;
        var parts = [];
        for (var k in r.gain) if (r.gain[k]) parts.push('+' + r.gain[k] + ' ' + statName(k));
        label(ICON[kind] + ' ' + parts.join(', '), b.headX(), b.headY() - 34 * S(b), 3000);
        if (r.levelUp) setTimeout(function () {
          label('💪 ' + t('fit_title_' + r.level), a.headX(), a.headY() - 50 * S(a), 3500, 'lpet-label--big');
        }, 1500);
        a.buff = buffOf(p);
        a.dirty = true;
      }
    });
    s.push(P('rest', 1600, function (b, ms) {
      if (ms % 600 < 25) sweat(b);
    }));
    if (fitness(p).level >= 2) s.push(P('flex', 1400, function (b, ms) {
      if (ms % 500 < 25) pop('star', b.headX(), b.headY() - 10, {
        life: 800
      });
    }));
    s.push({
      anim: 'sit',
      dur: 700
    });
    s.onDone = bagOff;
    s._train = kind;
    return s;
  }

  // ширина «накачанности»: 0..5 уровень → до +20% в ширину
  function buffOf(p) {
    var f = fitness(p);
    return 1 + f.level * 0.04;
  }

  // просто показать мускулы (сам, когда сильный)
  function flex(a) {
    return [CLEAN, say$1(t(pick(['fit_flex1', 'fit_flex2', 'fit_flex3'])), 2400), P('flex', 2000, function (b, ms) {
      if (ms % 500 < 25) pop('star', b.headX(), b.headY() - 10, {
        life: 800
      });
    }), {
      anim: 'sit',
      dur: 600
    }];
  }

  // Мир питомцев: слой поверх интерфейса Lampa, акторы, игровой цикл, «мозг» (выбор поведения),
  // случайные события, взаимодействие питомцев между собой и реакции на события Lampa.
  //
  // Слой — position: fixed; pointer-events: none (кроме самого питомца для мыши/тача), поэтому
  // питомец никогда не перехватывает навигацию пульта и не блокирует кнопки.

  var layer = null;
  var fxLayer = null;
  var actors = [];
  var running = false;
  var rafId = null;
  var lastFrame = 0;
  var lastBrain = 0;
  var lastMinute = 0;
  var lastFocusCheck = 0;
  var suppress = {}; // причины скрыть мир: player, menu, hidden...
  var trailerMode = false;
  var nextEventAt = 0;
  var nextSocialAt = 0;
  var keyTimes = [];
  var world = null;
  var fpsLimit = 30;
  function ps() {
    var vh = window.innerHeight || 720;
    var base = clamp(Math.round(vh / 190), 3, 8);
    var size = settings().size;
    if (size === 'small') base = Math.max(2, base - 1);else if (size === 'large') base = base + 1;
    return base;
  }
  function isTV() {
    try {
      return !!(window.Lampa && Lampa.Platform && Lampa.Platform.tv && Lampa.Platform.tv());
    } catch (e) {
      return false;
    }
  }
  function computeFps() {
    var f = settings().fps;
    if (f === 'auto') return isTV() ? 20 : 30;
    return +f || 30;
  }

  // ---------- Инициализация ----------

  function init() {
    layer = document.createElement('div');
    layer.className = 'lpet-layer';
    fxLayer = document.createElement('div');
    fxLayer.className = 'lpet-fx-layer';
    layer.appendChild(fxLayer);
    document.body.appendChild(layer);
    init$2(fxLayer);
    world = {
      ps: ps(),
      sound: function sound(name, actor) {
        if (isSuppressed()) return;
        play(name, actor ? actor.pet : active());
      }
    };
    setScale$1(world.ps);
    init$1(layer);
    setScale(world.ps);
    fpsLimit = computeFps();
    spawnActors(true);
    window.addEventListener('resize', debounce(onResize, 300));
    var act = function act() {
      userActivity();
    };
    var evs = ['wheel', 'touchstart', 'mousedown', 'keydown'];
    for (var ei = 0; ei < evs.length; ei++) window.addEventListener(evs[ei], act, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) setSuppressed('doc', true);else setSuppressed('doc', false);
    });

    // Клик/тап по питомцу — погладить (на ТВ без мыши не используется)
    layer.addEventListener('click', function (e) {
      var target = e.target;
      for (var i = 0; i < actors.length; i++) {
        if (actors[i].el.contains(target)) {
          petActor(actors[i]);
          e.stopPropagation();
          return;
        }
      }
    });
    bindState();
    bindMenuBus();
    bindShake();
    document.addEventListener('seeking', onSeeking, true);
    bindPlayerLaser();
    bindLampaEvents();
    registerMoves();
    registerFilms();
    bindGrab();
    applyVisibility();
    scheduleEvent(true);
    nextSocialAt = now() + rand(40000, 90000);
  }
  function onResize() {
    world.ps = ps();
    setScale$1(world.ps);
    setScale(world.ps);
    invalidate();
    for (var i = 0; i < actors.length; i++) {
      actors[i].setScale(world.ps);
      actors[i].x = clamp(actors[i].x, 30, viewport().w - 30);
      if (!actors[i].anchor) actors[i].y = floorY();
    }
  }
  function companions() {
    var n = clamp(+settings().companions || 0, 0, 2);
    var act = active();
    var others = pets().filter(function (p) {
      return p.id !== act.id;
    });
    others.sort(function (a, b) {
      return friendship(act.id, b.id) - friendship(act.id, a.id) || b.views - a.views;
    });
    return others.slice(0, n);
  }
  function spawnActors(first) {
    for (var i = 0; i < actors.length; i++) actors[i].destroy();
    actors = [];
    for (var k in shownIds) delete shownIds[k];
    var list = [active()].concat(companions());
    var vw = viewport().w;
    for (i = 0; i < list.length; i++) {
      var a = new Actor(world, list[i]);
      a.isMain = i === 0;
      a.x = clamp(vw * (0.25 + 0.2 * i + rand(-0.05, 0.05)), 40, vw - 40);
      a.y = floorY();
      a.setAnim('sit');
      layer.appendChild(a.el);
      if (settings().pointer && !isTV()) a.el.className += ' lpet-actor--pointer';
      actors.push(a);
      shownIds[list[i].id] = true;
    }
    if (first && get().firstRun) {
      get().firstRun = false;
      var m = actors[0];
      m.x = -30;
      m.run([{
        walk: vw * 0.4,
        anim: 'run'
      }, {
        call: function call(b) {
          burst('heart', b.headX(), b.headY(), 4);
          world.sound('hello', b);
        }
      }, {
        anim: 'happy',
        dur: 1500
      }, {
        anim: 'sit',
        dur: 2000
      }], 2);
    }
  }
  function respawn() {
    spawnActors(false);
  }
  function mainActor() {
    return actors[0] || null;
  }

  // ---------- Видимость и цикл ----------

  function setSuppressed(reason, on) {
    if (on) suppress[reason] = true;else delete suppress[reason];
    if (reason === 'player' && !on && laserOn) {
      laserOn = false;
      laserOff();
      for (var li = 1; li < actors.length; li++) actors[li].hidden = false;
      if (actors[0]) actors[0].stop();
    }
    applyVisibility();
  }
  function isSuppressed() {
    for (var k in suppress) return true;
    return false;
  }
  function visible() {
    return layer && !isSuppressed() && !isHidden();
  }
  function applyVisibility() {
    if (!layer) return;
    var hidden = isHidden();
    var sup = isSuppressed();
    var onlyPlayer = suppress.player && Object.keys(suppress).length === 1;
    var show = !hidden && (!sup || (trailerMode || laserOn || peekOn) && onlyPlayer);
    if (menuOpen) show = false;
    layer.style.display = show ? '' : 'none';
    layer.className = 'lpet-layer' + (trailerMode || laserOn || peekOn ? ' lpet-layer--trailer' : uiMode === 'ext' ? ' lpet-layer--over' : '');
    if (show) start$1();else stop$1();
  }
  function start$1() {
    if (running) return;
    running = true;
    lastFrame = now();
    for (var i = 0; i < actors.length; i++) actors[i].dirty = true;
    loop();
  }
  function stop$1() {
    running = false;
    if (rafId) {
      if (window.cancelAnimationFrame) window.cancelAnimationFrame(rafId);else clearTimeout(rafId);
    }
    rafId = null;
    clearAll();
  }
  var raf = window.requestAnimationFrame || function (fn) {
    return setTimeout(fn, 33);
  };
  function loop() {
    if (!running) return;
    rafId = raf(loop);
    var t = now();
    var dt = t - lastFrame;
    if (dt < 1000 / fpsLimit - 2) return;
    lastFrame = t;
    if (dt > 120) dt = 120;
    tick(dt, t);
  }
  function tick(dt, t) {
    for (var i = 0; i < actors.length; i++) {
      var a = actors[i];
      // обрезка «за постером» следует за постером при прокрутке
      if (a.clip && a.clip.el) {
        var r = rectOf(a.clip.el);
        if (r) a.clip.x = a.clip.side === 'right' ? r.left : r.right;else a.clip = null;
      }
      a.update(dt);
      if (i === 0) watchFilmAir(a);
      rescueAnchored(a);
      if (a.carry) {
        // предмет в зубах следует за пастью
        var m = a.mouth();
        carryTo(a.carry, m.x + a.carry.w * a.carry.k * 0.35 * a.facing, m.y + a.carry.h * a.carry.k * 0.25, -8 * a.facing + (a.sway || 0));
      }
      a.render();
    }
    watchScroll(t);
    if (t - lastUiCheck > 250) {
      lastUiCheck = t;
      watchUi(t);
    }
    if (t - lastFilmCheck > 1000) {
      lastFilmCheck = t;
      watchFilms(t);
    }
    if (t - lastFocusCheck > 500) {
      lastFocusCheck = t;
      avoidFocus(t);
      watchFocus(t);
    }
    if (t - lastBrain > 700) {
      lastBrain = t;
      brain(t);
    }
    if (t - lastMinute > 60000) {
      lastMinute = t;
      catchUp(false);
      save();
    }
  }

  // Если пользователь выбрал карточку/кнопку, на которой сидит питомец — уступаем место
  function avoidFocus(t) {
    for (var i = 0; i < actors.length; i++) {
      var a = actors[i];
      if (!a.anchor || a.priority >= 3 || uiMode) continue;
      var el = a.anchor.el;
      var card = el.closest ? el.closest('.card, .selector') : el.parentNode;
      var focusedEl = card && card.classList && card.classList.contains('focus') || el.classList && el.classList.contains('focus');
      if (focusedEl) {
        if (!a._focusSince) a._focusSince = t;else if (t - a._focusSince > 1500) {
          a._focusSince = 0;
          a.clip = null;
          a.run([{
            anim: 'crouch',
            dur: 150
          }, {
            jump: function jump(b) {
              return floorTarget(clamp(b.x + rand(-120, 120), 30, viewport().w - 30), b);
            }
          }, {
            anim: 'sit',
            dur: 1500
          }], 2);
        }
      } else a._focusSince = 0;
    }
  }

  // ---------- Активность пользователя, прокрутка, дрёма ----------

  var lastUserAct = now();
  var scrollSig = '';
  var scrollEls = null;
  var scrollElsAt = 0;
  var lastScrollCheck = 0;
  var scrolling = false;
  var scrollUntil = 0;
  var IDLE_NAP = 75000;
  function userActivity() {
    lastUserAct = now();
    for (var i = 0; i < actors.length; i++) if (actors[i]._napping) wakeUp(actors[i], false);
  }
  function idleMs() {
    return now() - lastUserAct;
  }
  function wakeUp(a, startled) {
    a._napping = false;
    if (startled) {
      a.run([{
        call: function call(b) {
          bubble('exclaim', b.headX(), b.headY() - 30, 900);
        }
      }, {
        anim: 'scared',
        dur: 450
      }, {
        anim: 'crouch',
        dur: 300
      }], 3);
    } else {
      a.run([{
        anim: 'sleep',
        dur: randInt(300, 900)
      }, {
        anim: 'yawn',
        dur: 1300
      }, {
        anim: 'lie',
        dur: 700
      }, {
        anim: 'sit',
        dur: 600
      }, {
        anim: 'happy',
        dur: 600
      }], 2);
    }
  }
  function napScript(a) {
    var s = [];
    if (homeOn() && !onHome(a)) s.push({
      anim: 'crouch',
      dur: 160
    }, {
      jump: function jump(b) {
        return floorTarget(b.x, b);
      }
    });
    s.push({
      anim: 'idle',
      dur: 700
    }, {
      anim: 'yawn',
      dur: 1300
    }, {
      anim: 'lie',
      dur: randInt(1500, 3000)
    });
    s.push({
      anim: 'sleep',
      dur: 600000,
      tick: function tick(b, tt) {
        if (!b._zz || tt - b._zz > 2200 || tt < b._zz) {
          b._zz = tt;
          pop('zzz', b.headX() + 8 * b.facing, b.headY() - 10, {
            motion: 'zzz',
            life: 2400
          });
        }
      }
    });
    s.push({
      call: function call(b) {
        b._napping = false;
      }
    });
    return s;
  }

  // Спокойный отдых между делами — питомец не носится без остановки
  function restScript(a) {
    var r = Math.random();
    if (r < 0.3) return [{
      anim: 'sit',
      dur: randInt(2500, 6000)
    }];
    if (r < 0.55) return [{
      anim: 'lie',
      dur: randInt(4000, 9000)
    }];
    if (r < 0.7) return [{
      anim: 'yawn',
      dur: 1200
    }, {
      anim: 'lie',
      dur: randInt(3000, 7000)
    }];
    if (r < 0.85) return [{
      anim: 'sit',
      dur: 900
    }, {
      face: -a.facing
    }, {
      anim: 'sit',
      dur: 1200
    }, {
      face: a.facing
    }, {
      anim: 'sit',
      dur: 1500
    }];
    return [{
      anim: 'sit',
      dur: 800
    }, {
      call: function call(b) {
        var f = focused$1();
        if (f) b.facing = f.rect.left + f.rect.width / 2 > b.x ? 1 : -1;
        b.dirty = true;
      }
    }, {
      anim: 'sit',
      dur: randInt(2500, 5000)
    }];
  }
  function scrollSignature() {
    var t = now();
    if (!scrollEls || t - scrollElsAt > 1500) {
      scrollElsAt = t;
      scrollEls = document.querySelectorAll('.activity--active .scroll__body, .activity--active .scroll__content');
    }
    var sig = '';
    for (var i = 0; i < scrollEls.length && i < 40; i++) {
      var el = scrollEls[i];
      sig += (el.style.transform || el.style.webkitTransform || '') + (el.scrollTop || 0) + (el.scrollLeft || 0) + '|';
    }
    return sig;
  }
  function watchScroll(t) {
    if (t - lastScrollCheck < 90) return;
    lastScrollCheck = t;
    var sig = scrollSignature();
    if (sig !== scrollSig) {
      var first = scrollSig === '';
      scrollSig = sig;
      if (first) return;
      lastUserAct = now();
      scrollUntil = t + 550;
      if (!scrolling) {
        scrolling = true;
        onScrollStart();
      }
    } else if (scrolling && t > scrollUntil) {
      scrolling = false;
      onScrollEnd();
    }
  }
  function onScrollStart() {
    if (isSuppressed()) return;
    for (var i = 0; i < actors.length; i++) {
      var b = actors[i];
      if (b._napping) {
        wakeUp(b, true);
        continue;
      }
      if (b.priority >= 4) continue;
      if (onHome(b)) {
        // держится за баннер: лента тащит его за собой
        if (chance(0.5)) pop(chance(0.5) ? 'sweat' : 'exclaim', b.headX(), b.headY() - 12, {
          life: 900
        });
      } else if (homeOn()) {
        // на полу или в воздухе — прыгает и цепляется за ближайший баннер
        b.run([{
          call: function call(c) {
            pop('exclaim', c.headX(), c.headY() - 12, {
              life: 800
            });
          }
        }, {
          anim: 'crouch',
          dur: 140
        }, {
          jump: function jump(c) {
            return floorTarget(c.x, c);
          }
        }, {
          anim: 'crouch',
          dur: 500
        }], 3);
      }
    }
  }
  function onScrollEnd() {
    for (var i = 0; i < actors.length; i++) {
      var a = actors[i];
      if (a.priority >= 3 || a._napping) continue;
      var s = [];
      if (homeOn() && !onHome(a)) {
        s.push({
          anim: 'crouch',
          dur: 160
        }, {
          jump: function jump(b) {
            return floorTarget(b.x, b);
          }
        });
      }
      var r = Math.random();
      if (r < 0.35) {
        // огляделся: куда это меня занесло?
        s.push({
          anim: 'sit',
          dur: 500
        }, {
          face: -a.facing
        }, {
          anim: 'sit',
          dur: 500
        }, {
          face: a.facing
        }, {
          call: function call(b) {
            bubble('question', b.headX(), b.headY() - 30, 1200);
          }
        }, {
          anim: 'sit',
          dur: 900
        });
      } else if (r < 0.6) {
        // отряхнулся
        s.push({
          anim: 'idle',
          dur: 700,
          tick: function tick(b, tt) {
            b.rot = Math.sin(tt / 40) * 6;
            b.dirty = true;
          }
        }, {
          call: function call(b) {
            b.rot = 0;
          }
        }, {
          anim: 'happy',
          dur: 500
        });
      } else if (r < 0.8) {
        s.push({
          anim: 'crouch',
          dur: 600
        }, {
          anim: 'sit',
          dur: 1200
        });
      } else {
        s.push({
          call: function call(b) {
            pop('sweat', b.headX(), b.headY() - 12, {
              life: 1000
            });
          }
        }, {
          anim: 'lie',
          dur: 1500
        });
      }
      a.run(s, 1);
    }
  }

  // Баннер уезжает за край экрана — питомец не едет с ним, а перепрыгивает на видимый
  function rescueAnchored(a) {
    if (uiMode && a.anchor && a.priority < 4) {
      var ur = rectOf(a.anchor.el);
      if (!ur || ur.top < 0 || ur.top > viewport().h * 0.9) a.run([{
        anim: 'scared',
        dur: 160
      }, {
        jump: function jump(b) {
          return {
            x: b.x,
            y: floorY()
          };
        }
      }], 4);
      return;
    }
    if (!homeOn() || !a.anchor || a.priority >= 4 || a._napping) return;
    var st = a.script && a.script[a.step];
    if (st && (st.jump || st.scramble)) return;
    var r = rectOf(a.anchor.el);
    if (!r) return;
    var vh = viewport().h;
    if (r.top > vh * 0.06 && r.top < vh * 0.84) return;
    var tg = floorTarget(a.x, a);
    if (!tg.el || tg.el === a.anchor.el) return;
    a.run([{
      anim: 'scared',
      dur: 160
    }, {
      jump: function jump(b) {
        return floorTarget(b.x, b);
      }
    }, {
      anim: 'crouch',
      dur: 400
    }], 4);
  }

  // Открыт фильм: питомец «думает» о нём — вспоминает, оценивает рейтинг и жанр, подсказывает
  function playButton() {
    return document.querySelector('.activity--active .full-start__button.button--play, .activity--active .full-start__button.selector');
  }
  function say(text, ms) {
    return {
      call: function call(b) {
        label(text, b.headX(), b.headY() - 34 * b.ps / 4, ms || 2600);
      }
    };
  }
  function toPlayButton(a) {
    var btn = playButton();
    if (!btn || !rectOf(btn)) return [];
    return [{
      anim: 'crouch',
      dur: 180
    }, {
      jump: function jump(b) {
        return perchOn(btn) || floorTarget(b.x, b);
      }
    }];
  }
  function cardOpenScript(a, data) {
    data = data || {};
    var c = context(a);
    var p = a.pet;
    var g = data.genres && data.genres.length ? data.genres[0] : null;
    var fav = favoriteGenre();
    var favHit = fav && data.genres && data.genres.indexOf(fav) >= 0;
    var scary = data.genres && data.genres.indexOf('horror') >= 0 && p.traits.brave < 0.55;
    var rating = data.rating || 0;
    var s = [{
      wait: 400
    }];
    var poster = document.querySelector('.activity--active .full-start-new__poster, .activity--active .full-start__poster');
    var onPoster = function onPoster() {
      return [{
        anim: 'crouch',
        dur: 200
      }, {
        jump: function jump(b) {
          return poster && perchOn(poster) || floorTarget(b.x, b);
        }
      }];
    };

    // 1. Уже смотрели вместе
    if (data.watched) {
      s = s.concat(onPoster());
      s.push({
        call: function call(b) {
          burst('heart', b.headX(), b.headY(), 3);
        }
      }, say(t('pet_m_watched')), {
        anim: 'happy',
        dur: 1400
      }, {
        anim: 'sit',
        dur: 1500
      });
      return s;
    }
    // 2. Страшный жанр, а питомец трусишка
    if (scary) {
      s.push({
        call: function call(b) {
          bubble('exclaim', b.headX(), b.headY() - 30, 1000);
        }
      }, {
        anim: 'scared',
        dur: 700
      });
      s.push(say(t('pet_m_scary')));
      if (BEHAVIORS.hide_behind) {
        var hb = BEHAVIORS.hide_behind.build(a, c);
        if (hb) return s.concat(hb);
      }
      s.push({
        anim: 'scared',
        dur: 2500,
        tick: function tick(b, tt) {
          b.rot = Math.sin(tt / 30) * 3;
          b.dirty = true;
        }
      }, {
        call: function call(b) {
          b.rot = 0;
        }
      });
      return s;
    }
    s = s.concat(onPoster());
    s.push({
      anim: 'idle',
      dur: 800,
      tick: function tick(b, tt) {
        b.squash = 1 + Math.sin(tt / 70) * 0.04;
        b.dirty = true;
      }
    }, {
      call: function call(b) {
        b.squash = 1;
      }
    });
    // 3. Открывают уже не первый раз, но так и не посмотрели — уговаривает
    if (data.opened >= 1 && chance(0.8)) {
      s.push(say(t('pet_m_again')));
      s = s.concat(toPlayButton());
      s.push({
        anim: 'beg',
        dur: 2200
      }, {
        anim: 'sit',
        dur: 1500
      });
      return s;
    }
    // 4. Любимый жанр
    if (favHit && chance(0.85)) {
      s.push({
        call: function call(b) {
          burst('heart', b.headX(), b.headY(), 4, {
            spread: 26
          });
        }
      });
      s.push(say(t('pet_m_fav').replace('{g}', t('genre_' + fav))));
      s.push({
        anim: 'dance',
        dur: 1800
      }, {
        anim: 'happy',
        dur: 800
      });
      if (chance(0.5)) s = s.concat(toPlayButton(), [{
        anim: 'beg',
        dur: 1500
      }]);
      return s;
    }
    // 5. Голоден — «включи, покорми меня»
    if (c.hunger > 60) {
      s.push(say(t('pet_m_hungry')));
      s = s.concat(toPlayButton());
      s.push({
        anim: 'beg',
        dur: 2500
      }, {
        anim: 'sad',
        dur: 900
      });
      return s;
    }
    // 6. Оценивает рейтинг
    if (rating >= 7.5) {
      s.push({
        call: function call(b) {
          burst('star', b.headX(), b.headY(), 4, {
            spread: 30
          });
        }
      });
      s.push(say(t('pet_m_good').replace('{r}', rating.toFixed(1))));
      s.push({
        anim: 'happy',
        dur: 1300
      });
    } else if (rating > 0 && rating < 5.8) {
      s.push({
        anim: 'idle',
        dur: 900
      }, {
        face: -a.facing
      });
      s.push(say(t('pet_m_meh').replace('{r}', rating.toFixed(1))));
      s.push({
        anim: 'lie',
        dur: 2500
      }, {
        face: a.facing
      });
      return s;
    }
    // 7. Реакция на жанр
    var gb = g && settings().allowGenre ? genre(g) : null;
    if (gb && chance(0.65)) {
      var bid = pick(gb.behaviors);
      var st = BEHAVIORS[bid] && BEHAVIORS[bid].build(a, extendCtx(c, {
        genre: g,
        genreStrength: 0.7
      }));
      if (st) return s.concat([{
        wait: 300
      }], st);
    }
    if (chance(0.5)) s = s.concat(toPlayButton(), [{
      anim: 'sit',
      dur: 1800
    }]);else s.push({
      call: function call(b) {
        bubble('question', b.headX(), b.headY() - 30, 1200);
      }
    }, {
      anim: 'sit',
      dur: 1800
    });
    return s;
  }

  // ---------- Меню плагина: питомец живёт и в нём ----------

  var menuOpen = false;
  function menuMode(on, tab) {
    menuOpen = !!on;
    invalidate();
    applyVisibility();
  }
  function menuEvent(type, data) {
    if (!menuOpen) return;
  }

  // В меню — кормление/ласка видны сразу
  function bindMenuBus() {
    bus.on('fed', function () {
      var a = actors[0];
      if (!a || !menuOpen) return;
      a.run([{
        anim: 'eat',
        dur: 1800
      }, {
        call: function call(b) {
          burst('heart', b.headX(), b.headY(), 3);
        }
      }, {
        anim: 'happy',
        dur: 1000
      }], 3);
    });
    bus.on('petted', function () {
      var a = actors[0];
      if (!a || !menuOpen) return;
      a.run([{
        call: function call(b) {
          burst('heart', b.headX(), b.headY(), 2);
        }
      }, {
        anim: 'love',
        dur: 1600
      }], 3);
    });
  }
  function isMenuOpen() {
    return menuOpen;
  }

  // ---------- Принести что-нибудь ----------

  var nextFetchAt = 0;
  function scheduleFetch() {
    nextFetchAt = now() + rand(80000, 160000);
  }
  function fetchTick(t) {
    if (!nextFetchAt) scheduleFetch();
    if (now() < nextFetchAt) return;
    scheduleFetch();
    var a = actors[0];
    if (!a || !a.idle() && a.priority >= 1 || scrolling || idleMs() > 50000 || isSleeping() || menuOpen) return;
    if (settings().mischief === 'off') return;
    var steps = null;
    var r = Math.random();
    if (r < 0.35) steps = fetchItemScript(a);else if (BEHAVIORS.bring_poster) steps = BEHAVIORS.bring_poster.build(a, context(a));
    if (!steps && BEHAVIORS.steal_icon) steps = BEHAVIORS.steal_icon.build(a, context(a));
    if (steps && steps.length) {
      a._lastBehavior = 'fetch';
      a.run(steps, 1);
    }
  }

  // ---------- Вредина: регулярно что-нибудь утаскивает ----------

  var nextPrankAt = 0;
  function schedulePrank() {
    var m = settings().mischief;
    var r = {
      often: [20000, 40000],
      normal: [35000, 70000],
      rare: [90000, 160000]
    }[m];
    var k = actors[0] && isGrumpy(actors[0].pet) ? 0.6 : 1;
    nextPrankAt = r ? now() + rand(r[0], r[1]) * k : Infinity;
  }
  function prankTick() {
    if (!nextPrankAt) schedulePrank();
    if (now() < nextPrankAt) return;
    schedulePrank();
    var a = actors[0];
    if (!a || !a.idle() || scrolling || laserOn || uiMode || a._napping || idleMs() > 50000 || isSleeping()) return;
    var st = settings();
    var c = context(a);
    var opts = [];
    if (st.allowClimb && c.scan.icons && c.scan.icons.length) opts.push({
      id: 'steal_icon',
      w: 4
    });
    if (st.allowTitles) opts.push({
      id: 'bite_title',
      w: 4
    });
    if (st.allowClimb && c.scan.buttons.length) opts.push({
      id: 'carry_button',
      w: 3
    });
    if (st.allowClimb && c.scan.cards.length && c.species === 'cat') opts.push({
      id: 'tear_poster',
      w: isGrumpy(a.pet) ? 4 : 1.5
    });
    for (var tries = 0; tries < 3 && opts.length; tries++) {
      var o = weighted(opts, function (x) {
        return x.w;
      });
      var steps = BEHAVIORS[o.id] && BEHAVIORS[o.id].build(a, c);
      if (steps && steps.length) {
        a._lastBehavior = 'prank_' + o.id;
        a.run([{
          call: function call(b) {
            pop('exclaim', b.headX(), b.headY() - 12, {
              life: 700
            });
          }
        }, {
          anim: 'crouch',
          dur: 300
        }].concat(steps), 1);
        return;
      }
      opts.splice(opts.indexOf(o), 1);
    }
  }

  // ---------- Мысли вслух ----------

  var nextThoughtAt = 0;
  function thoughtTick() {
    if (!nextThoughtAt) nextThoughtAt = now() + rand(60000, 120000);
    if (now() < nextThoughtAt) return;
    nextThoughtAt = now() + rand(120000, 240000);
    var a = actors[0];
    if (!a || !a.idle() || scrolling || a._napping || idleMs() > 50000) return;
    var c = context(a);
    var h = new Date().getHours();
    var opts = [];
    if (c.hunger > 55) opts.push('pet_th_hungry');
    if (h >= 0 && h < 6) opts.push('pet_th_late');
    if (h >= 6 && h < 11) opts.push('pet_th_morning');
    if (c.sinceTouchMin > 30) opts.push('pet_th_pet_me');
    if (favoriteGenre()) opts.push('pet_th_fav');
    if (c.e.playful > 60) opts.push('pet_th_play');
    opts.push('pet_th_bored', 'pet_th_what');
    var key = pick(opts);
    var text = t(key).replace('{g}', favoriteGenre() ? t('genre_' + favoriteGenre()) : '');
    a.run([{
      anim: 'sit',
      dur: 400
    }, {
      call: function call(b) {
        bubble('question', b.headX(), b.headY() - 30, 800);
      }
    }, say(text, 3200), {
      anim: key === 'pet_th_hungry' ? 'beg' : 'sit',
      dur: 2600
    }], 1);
  }

  // ---------- Мозг ----------

  function context(a) {
    var p = a.pet;
    var em = emotionMap(p);
    var st = settings();
    var gm = p.genreMood && p.genreMood.until > now() && st.allowGenre ? p.genreMood : null;
    var mis = {
      off: 0,
      rare: 0.4,
      normal: 1,
      often: 1.8
    }[st.mischief];
    return {
      pet: p,
      species: p.species,
      traits: p.traits,
      e: p.emotions,
      hunger: em.hunger,
      sleepy: em.sleepy,
      mood: p.mood,
      energy: p.energy,
      settings: st,
      mischief: mis == null ? 1 : mis,
      anchored: onHome(a),
      home: homeOn(),
      scan: scan$1(),
      focus: focused$1(),
      genre: gm ? gm.id : null,
      genreStrength: gm ? gm.strength : 0,
      sinceTouchMin: (now() - (p.lastInteraction || 0)) / 60000,
      toy: toy(get().selectedToy || 'toy_ball')
    };
  }
  function chooseBehavior(a) {
    var c = context(a);
    var list = [];
    for (var id in BEHAVIORS) {
      var b = BEHAVIORS[id];
      if (b.genre && b.genre !== c.genre) continue;
      var w = 0;
      try {
        w = b.weight(c);
      } catch (e) {
        w = 0;
      }
      if (a._lastBehavior === id) w *= 0.35; // меньше повторов подряд
      if (w > 0) list.push({
        id: id,
        w: w
      });
    }
    if (isSleeping()) return {
      id: 'forced_sleep',
      steps: sleepScript(a)
    };
    if (!list.length) return null;
    for (var tries = 0; tries < 3; tries++) {
      var pickd = weighted(list, function (x) {
        return x.w;
      });
      var steps = null;
      try {
        steps = BEHAVIORS[pickd.id].build(a, c);
      } catch (e) {
        log('behavior error', pickd.id, e);
      }
      if (steps && steps.length) return {
        id: pickd.id,
        steps: steps
      };
    }
    return null;
  }
  function sleepScript(a) {
    var s = [];
    // спит прямо на баннере (в режиме «баннеры»), иначе на полу
    if (a.anchor && !(homeOn() && onHome(a))) s.push({
      anim: 'crouch',
      dur: 150
    }, {
      jump: function jump(b) {
        return floorTarget(b.x, b);
      }
    });
    s.push({
      anim: 'sleep',
      dur: 20000,
      tick: function tick(b, tt) {
        if (!b._zz || tt - b._zz > 2000 || tt < b._zz) {
          b._zz = tt;
          pop('zzz', b.headX() + 8 * b.facing, b.headY() - 10, {
            motion: 'zzz',
            life: 2200
          });
        }
      }
    });
    return s;
  }
  function brain(t) {
    fetchTick();
    prankTick();
    thoughtTick();
    for (var i = 0; i < actors.length; i++) {
      var a = actors[i];
      if (!a.idle()) continue;
      if (scrolling || laserOn) continue;
      if (i === 0 && uiMode) {
        a.run(uiIdleScript(a), 0);
        continue;
      }
      if (i === 0 && isSulking()) {
        a._lastBehavior = 'sulk';
        a.run(sulkScript(a), 0);
        continue;
      }
      var im = idleMs();
      if (im > IDLE_NAP && !isSleeping()) {
        a._napping = true;
        a.run(napScript(a), 1);
        continue;
      }
      if (homeOn() && !onHome(a) && BEHAVIORS.go_home && floorTarget(a.x, a).el) {
        a._lastBehavior = 'go_home';
        a.run(BEHAVIORS.go_home.build(a, context(a)), 0);
        continue;
      }
      if (a._lastBehavior !== 'rest' && chance((im > 25000 ? 0.7 : 0.4) * (isGrumpy(a.pet) ? 0.45 : 1))) {
        a._lastBehavior = 'rest';
        a.run(restScript(a), 0);
        continue;
      }
      var ch = chooseBehavior(a);
      if (ch) {
        a._lastBehavior = ch.id;
        a.run(ch.steps, 0);
      } else a.run([{
        anim: 'sit',
        dur: 3000
      }], 0);
    }
    if (t > nextEventAt) {
      if (idleMs() > 50000 || scrolling) scheduleEvent(false);else randomEvent();
    }
    if (actors.length > 1 && t > nextSocialAt) socialEvent();
  }

  // ---------- Случайные события ----------

  function scheduleEvent(first) {
    var m = settings().mischief;
    var base = {
      off: 0,
      rare: 110000,
      normal: 45000,
      often: 20000
    }[m];
    if (!base) {
      nextEventAt = Infinity;
      return;
    }
    nextEventAt = now() + (first ? base * 0.5 : base) * rand(0.7, 1.4);
  }
  function randomEvent(forced) {
    scheduleEvent(false);
    var a = actors[0];
    if (!a || a.priority >= 2 && !forced || isSleeping()) return;
    var p = a.pet;
    var events = [{
      id: 'find',
      w: 3 + p.traits.curious * 3
    }, {
      id: 'toy',
      w: 2 + p.traits.playful * 3
    }, {
      id: 'nap',
      w: 1 + p.traits.lazy * 3
    }, {
      id: 'scratch',
      w: settings().allowScratch ? 1 + p.traits.mischief * 3 : 0
    }, {
      id: 'skit',
      w: 2
    }, {
      id: 'hide',
      w: 1 + p.traits.mischief * 2
    }, {
      id: 'attention',
      w: 1 + p.traits.affection * 3
    }, {
      id: 'steal_icon',
      w: settings().allowClimb ? 7 + p.traits.mischief * 5 : 0
    }, {
      id: 'bite_title',
      w: settings().allowTitles ? 7 + p.traits.mischief * 5 : 0
    }, {
      id: 'carry_button',
      w: settings().allowClimb ? 4 + p.traits.mischief * 3 : 0
    }, {
      id: 'head_icons',
      w: settings().allowClimb ? 2 + p.traits.curious * 2 : 0
    }, {
      id: 'patrol',
      w: 2 + p.traits.curious * 2
    }, {
      id: 'button_tour',
      w: 1.5 + p.traits.playful * 2
    }, {
      id: 'zoomies',
      w: 1 + p.traits.playful * 3
    }];
    var ev = forced || weighted(events, function (x) {
      return x.w;
    }).id;
    var c = context(a);
    var steps = null;
    if (ev === 'find') steps = fetchItemScript(a);else if (ev === 'toy') steps = toyPlay(a, c.toy.id, c.toy.play);else if (ev === 'nap') steps = BEHAVIORS.nap.build(a, extendCtx(c, {
      sleepy: 80
    }));else if (ev === 'scratch') steps = BEHAVIORS.scratch_card.build(a, c);else if (ev === 'hide') steps = BEHAVIORS.hide_behind.build(a, c);else if (ev === 'attention') steps = BEHAVIORS.ask_attention.build(a, c);else if (BEHAVIORS[ev]) steps = BEHAVIORS[ev].build(a, c);else if (ev === 'skit') {
      var skits = c.genre ? genre(c.genre).behaviors : ['pratfall', 'dance', 'silly_jump'];
      var id = pick(skits);
      var cc = extendCtx(c, {
        genreStrength: 1,
        genre: BEHAVIORS[id] && BEHAVIORS[id].genre
      });
      steps = BEHAVIORS[id] ? BEHAVIORS[id].build(a, cc) : null;
    }
    if (steps && steps.length) {
      a._lastBehavior = 'event_' + ev;
      a.run(steps, 1);
    }
  }
  function extendCtx(c, o) {
    var r = {};
    for (var k in c) r[k] = c[k];
    for (k in o) r[k] = o[k];
    return r;
  }

  // Питомец убегает за край экрана и приносит находку (реально попадает в инвентарь)
  function fetchItemScript(a) {
    var vw = viewport().w;
    var left = a.x < vw / 2;
    var s = [];
    var homeMode = homeOn() && (onHome(a) || scan$1().cards.length);
    if (homeMode) {
      s.push({
        anim: 'sniff',
        dur: 1200
      });
      s = s.concat(travel(a, left ? 0 : vw, true));
      s.push({
        jump: function jump(b) {
          return {
            x: left ? -30 * b.ps : vw + 30 * b.ps,
            y: b.y + 20 * b.ps
          };
        },
        h: 40
      });
    } else {
      if (a.anchor) s.push({
        anim: 'crouch',
        dur: 150
      }, {
        jump: function jump(b) {
          return {
            x: b.x,
            y: floorY()
          };
        }
      });
      s.push({
        anim: 'sniff',
        dur: 1200
      });
      s.push({
        walk: left ? -40 : vw + 40,
        anim: 'run'
      });
    }
    s.push({
      call: function call(b) {
        b.hidden = true;
      }
    });
    s.push({
      wait: rand(2500, 5000)
    });
    var entry = null;
    s.push({
      call: function call(b) {
        b.hidden = false;
        entry = findTrinket();
        b._carry = entry ? entry.id : null;
      }
    });
    if (homeMode) {
      s.push({
        call: function call(b) {
          b.x = left ? -20 * b.ps : vw + 20 * b.ps;
          b.y = viewport().h * 0.5;
        }
      });
      s.push({
        jump: function jump(b) {
          return floorTarget(vw * rand(0.35, 0.65), b);
        },
        h: 60
      });
    } else s.push({
      walk: vw * rand(0.35, 0.65),
      anim: 'walk'
    });
    s.push({
      face: 'center'
    });
    s.push({
      call: function call(b) {
        if (!entry) return;
        var icon = entry.type === 'item' ? 'gift' : entry.id;
        prop(icon === 'capsule' ? 'capsule' : icon, b.x + 16 * b.facing, b.y - 6, 3500, 'lpet-drop');
        burst('sparkle', b.x + 16 * b.facing, b.y - 20, 3, {
          spread: 18
        });
        label(t('pet_found') + ': ' + itemName(entry.id), b.headX(), b.headY() - 30, 3200);
        world.sound('loot', b);
      }
    });
    s.push({
      anim: 'hold',
      dur: 2600
    });
    s.push({
      anim: 'happy',
      dur: 1000
    });
    return s;
  }
  function socialEvent() {
    nextSocialAt = now() + rand(60000, 150000);
    var idle = actors.filter(function (x) {
      return x.priority < 2;
    });
    if (idle.length < 2 || isSleeping()) return;
    var a = idle[0];
    var p = idle[1 + Math.floor(Math.random() * (idle.length - 1))];
    var fr = friendship(a.pet.id, p.pet.id);
    var sleepy = emotionMap(a.pet).sleepy > 60 && emotionMap(p.pet).sleepy > 50;
    var opts = [{
      id: 'chase',
      w: 3 + a.pet.traits.playful * 3
    }, {
      id: 'sniff',
      w: 2
    }, {
      id: 'play_wrestle',
      w: 2 + (fr > 20 ? 2 : 0)
    }, {
      id: 'groom',
      w: fr > 30 ? 3 : 0.5
    }, {
      id: 'sleep_together',
      w: sleepy ? 6 : fr > 40 ? 1 : 0
    }, {
      id: 'conflict',
      w: fr < 10 ? 1.5 + (a.pet.species !== p.pet.species ? 1 : 0) : 0.3
    }];
    var id = weighted(opts, function (x) {
      return x.w;
    }).id;
    var sc = SOCIAL[id](a, p);
    a.run(sc.a, 1);
    p.run(sc.p, 1);
    addFriendship(a.pet.id, p.pet.id, sc.friendship);
  }
  function forceSocial() {
    nextSocialAt = 0;
    socialEvent();
  }

  // ---------- Реакции ----------

  function center() {
    return viewport().w * rand(0.4, 0.6);
  }
  function toFloor(a) {
    if (homeOn()) {
      if (onHome(a)) return [];
      return [{
        anim: 'crouch',
        dur: 120
      }, {
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      }];
    }
    if (a.anchor) return [{
      anim: 'crouch',
      dur: 120
    }, {
      jump: function jump(b) {
        return {
          x: b.x,
          y: floorY()
        };
      }
    }];
    return [];
  }
  function petActor(a) {
    a = a || actors[0];
    if (!a) return;
    var res = petPet(a.pet);
    var s = toFloor(a);
    a.clip = null;
    if (a === actors[0] && isSulking()) {
      a.run(s.concat(sulkPetted(a)), 3);
      return;
    }
    if (!res.annoyed && isGrumpy(a.pet) && chance(0.4)) {
      s.push({
        call: function call(b) {
          world.sound('hiss', b);
          pop('anger', b.headX(), b.headY() - 10);
          label(t(pick(['pet_g_no1', 'pet_g_no2', 'pet_g_no3'])), b.headX(), b.headY() - 30, 2200);
        }
      });
      s.push({
        anim: 'hiss',
        dur: 1000
      }, {
        anim: 'pet',
        dur: 1200
      }, {
        call: function call(b) {
          if (chance(0.5)) label(t('pet_g_ok'), b.headX(), b.headY() - 30, 2000);
        }
      });
      a.run(s, 3);
      return;
    }
    if (res.annoyed) {
      s.push({
        call: function call(b) {
          world.sound(b.pet.species === 'cat' ? 'hiss' : 'bark', b);
          pop('anger', b.headX(), b.headY() - 10);
        }
      });
      s.push({
        anim: a.pet.species === 'cat' ? 'hiss' : 'bark',
        dur: 1400
      });
    } else {
      s.push({
        call: function call(b) {
          world.sound(b.pet.species === 'cat' ? 'purr' : 'happy', b);
          burst('heart', b.headX(), b.headY() - 6, res.forgiven ? 5 : 3, {
            spread: 20
          });
        }
      });
      s.push({
        anim: 'pet',
        dur: 2200
      });
      if (res.forgiven) s.push({
        call: function call(b) {
          label(t('pet_forgiven'), b.headX(), b.headY() - 30, 2500);
        }
      }, {
        anim: 'happy',
        dur: 1200
      });
    }
    a.run(s, 3);
  }
  function feedScene(a, res, label$1) {
    a = a || actors[0];
    if (!a) return;
    var s = toFloor(a);
    a.clip = null;
    s = s.concat(travel(a, center(), true));
    s.push({
      face: 1
    });
    s.push({
      call: function call(b) {
        prop('bowl', b.x + 20 * b.ps, b.y - 3 * b.ps, 4200, 'lpet-bowl', {
          scale: b.ps
        });
        if (label$1) label(label$1, b.headX(), b.headY() - 34, 3000, 'lpet-label--food');
      }
    });
    s.push({
      anim: 'eat',
      dur: 3000,
      tick: function tick(b, tt) {
        if (!b._e || tt - b._e > 700 || tt < b._e) {
          b._e = tt;
          world.sound('eat', b);
        }
      }
    });
    s.push({
      call: function call(b) {
        burst('heart', b.headX(), b.headY() - 6, 3, {
          spread: 24
        });
        world.sound('happy', b);
      }
    });
    s.push({
      anim: 'happy',
      dur: 1500
    });
    if (res && res.loot && res.loot.length) {
      s.push({
        call: function call(b) {
          showLoot(b, res.loot);
        }
      });
      s.push({
        anim: 'hold',
        dur: 2200
      });
    }
    a.run(s, 3);
  }
  function showLoot(b, loot) {
    for (var i = 0; i < loot.length && i < 4; i++) {
      (function (e, k) {
        setTimeout(function () {
          var icon = e.type === 'item' ? 'gift' : e.type === 'capsule' ? 'capsule' : e.id;
          var x = b.x + (k - (loot.length - 1) / 2) * 40;
          prop(icon, x, b.headY() - 40, 2600, 'lpet-loot', {
            scale: b.ps
          });
          label(itemName(e.converted || e.id), x, b.headY() - 64, 2600, 'lpet-label--loot');
          world.sound('loot', b);
        }, k * 450);
      })(loot[i], i);
    }
  }
  function growScene(pet) {
    var a = actorOf(pet);
    if (!a) return;
    var s = toFloor(a);
    s = s.concat(travel(a, center(), true));
    s.push({
      face: 1
    });
    s.push({
      anim: 'happy',
      dur: 800
    });
    s.push({
      call: function call(b) {
        b.el.className += ' lpet-actor--glow';
        burst('sparkle', b.headX(), b.headY(), 6, {
          spread: 40,
          life: 1800
        });
        world.sound('grow', b);
      }
    });
    s.push({
      anim: 'idle',
      dur: 1300,
      tick: function tick(b, tt) {
        b.squash = 1 + Math.sin(tt / 60) * 0.06;
        b.dirty = true;
      }
    });
    s.push({
      call: function call(b) {
        b.squash = 0.7;
        b.rebuild();
        burst('star', b.headX(), b.headY(), 6, {
          spread: 50,
          life: 1800
        });
      }
    });
    s.push({
      anim: 'happy',
      dur: 600,
      tick: function tick(b, tt) {
        b.squash = Math.min(1, 0.7 + tt / 600 * 0.3);
        b.dirty = true;
      }
    });
    s.push({
      call: function call(b) {
        b.squash = 1;
        b.el.className = b.el.className.replace(' lpet-actor--glow', '');
        label(t('pet_stage_' + b.pet.stage) + '!', b.headX(), b.headY() - 34, 3500, 'lpet-label--big');
      }
    });
    s.push({
      anim: 'happy',
      dur: 1500
    });
    a.run(s, 4);
  }
  function actorOf(pet) {
    for (var i = 0; i < actors.length; i++) if (actors[i].pet.id === pet.id) return actors[i];
    return null;
  }
  function playWithToy(toyId) {
    var a = actors[0];
    if (!a) return;
    var td = toy(toyId);
    played(a.pet);
    a.clip = null;
    a.run(toyPlay(a, td.id, td.play), 3);
  }
  function genreReaction(genreId) {
    var a = actors[0];
    if (!a || !genreId) return;
    var def = genre(genreId);
    if (!def) return;
    var c = context(a);
    c.genre = genreId;
    c.genreStrength = 1;
    var id = pick(def.behaviors);
    var b = BEHAVIORS[id];
    if (!b) return;
    var steps = b.build(a, c);
    if (steps) a.run(steps, 2);
  }

  // Реакции на события Lampa (вызывает integration)
  function react(type, data) {
    var a = actors[0];
    if (!a) return;
    switch (type) {
      case 'card-open':
        // открыт фильм: питомец всегда реагирует
        if (a.priority >= 3 || laserOn) return;
        if (isSulking() && chance(0.7)) {
          a.run([{
            call: function call(b) {
              pop('anger', b.headX(), b.headY() - 10);
              label(t('pet_sulk_film'), b.headX(), b.headY() - 30, 2400);
            }
          }, {
            anim: 'back',
            dur: 3000
          }], 2);
          return;
        }
        a._napping = false;
        a.run(cardOpenScript(a, data), 2);
        break;
      case 'player-start':
        // питомец «садится смотреть», затем мир скрывается
        break;
      case 'return':
        // возвращение из плеера
        var sc = toFloor(a);
        sc = sc.concat(travel(a, center(), true));
        sc.push({
          face: 'center'
        });
        if (data && data.long) sc.push({
          call: function call(b) {
            label(t('pet_missed_you'), b.headX(), b.headY() - 30, 2600);
          }
        });
        sc.push({
          call: function call(b) {
            world.sound('hello', b);
            burst('heart', b.headX(), b.headY(), 2);
          }
        });
        sc.push({
          anim: 'happy',
          dur: 1600
        });
        a.run(sc, 2);
        break;
      case 'key':
        keyTimes.push(now());
        while (keyTimes.length && now() - keyTimes[0] > 2000) keyTimes.shift();
        if (a.priority >= 2) return;
        if (keyTimes.length >= 5 && chance(0.22) && !uiMode && settings().mischief !== 'off') {
          var ff = focused$1();
          if (ff && ff.el) {
            keyTimes = [];
            a.run([{
              call: function call(b) {
                bubble('exclaim', b.headX(), b.headY() - 30, 800);
              }
            }, {
              anim: 'crouch',
              dur: 350
            }, {
              jump: function jump(b) {
                var f2 = focused$1();
                return f2 && f2.el && perchOn(f2.el) || floorTarget(b.x, b);
              }
            }, {
              call: function call(b) {
                pop('star', b.headX(), b.headY(), {
                  life: 900
                });
                if (chance(0.4)) label(t('pet_chase'), b.headX(), b.headY() - 30, 1800);
              }
            }, {
              anim: 'happy',
              dur: 700
            }], 1);
            break;
          }
        }
        if (keyTimes.length > 8 && chance(0.3)) {
          keyTimes = [];
          a.run([{
            call: function call(b) {
              bubble('exclaim', b.headX(), b.headY() - 30, 1200);
            }
          }, {
            anim: 'peek',
            dur: 1200
          }], 1);
        } else if (data && data.enter && chance(0.15) && !a.anchor) {
          a.run([{
            anim: 'crouch',
            dur: 120
          }, {
            jump: function jump(b) {
              return {
                x: b.x + 10 * b.facing,
                y: floorY()
              };
            },
            h: 40
          }], 1);
        } else if (chance(0.06) && a.idle()) {
          var f = focused$1();
          if (f) a.facing = f.rect.left + f.rect.width / 2 > a.x ? 1 : -1;
          a.dirty = true;
        }
        break;
      case 'voice':
        if (a.priority >= 3) return;
        a.run([{
          call: function call(b) {
            bubble('question', b.headX(), b.headY() - 30, 1500);
          }
        }, {
          anim: 'peek',
          dur: 1500
        }, {
          anim: a.pet.traits.brave > 0.5 ? 'bark' : 'scared',
          dur: 1000
        }], 2);
        break;
      case 'long-absence':
        a.run([{
          call: function call(b) {
            bubble('anger', b.headX(), b.headY() - 30, 2500);
          }
        }, {
          anim: 'back',
          dur: 8000
        }], 2);
        break;
      case 'levelup':
        burst('star', a.headX(), a.headY(), 4, {
          spread: 30
        });
        label(t('pet_level') + ' ' + data.level + '!', a.headX(), a.headY() - 30, 2600, 'lpet-label--big');
        world.sound('grow', a);
        break;
      case 'achievement':
        prop('trophy', a.headX(), a.headY() - 40, 2600, 'lpet-loot', {
          scale: a.ps
        });
        world.sound('loot', a);
        break;
      case 'sleep':
        a.run(sleepScript(a), 3);
        break;
      case 'wake':
        a.run([{
          anim: 'yawn',
          dur: 1200
        }, {
          anim: 'happy',
          dur: 900
        }], 3);
        break;
      case 'equip':
        for (var i = 0; i < actors.length; i++) actors[i].rebuild();
        if (data && data.pet && data.pet.id === a.pet.id) a.run([{
          anim: 'happy',
          dur: 1200
        }], 2);
        break;
    }
  }

  // ---------- «Смотрим трейлер вместе» ----------

  function setTrailerMode(on) {
    trailerMode = !!on && settings().trailerBuddy;
    var a = actors[0];
    applyVisibility();
    if (!a) return;
    for (var i = 1; i < actors.length; i++) actors[i].hidden = trailerMode;
    if (trailerMode) {
      a.stop();
      a.anchor = null;
      a.clip = null;
      a.x = 26 * a.ps;
      a.y = viewport().h - 4;
      a.facing = 1;
      a.run([{
        anim: 'back',
        dur: 600000,
        tick: function tick(b, tt) {
          if (!b._tw || tt - b._tw > 9000 || tt < b._tw) {
            b._tw = tt;
            if (chance(0.5)) pop(pick(['heart', 'exclaim', 'note', 'question']), b.headX(), b.headY() - 8, {
              life: 1800
            });
          }
        }
      }], 5);
    } else {
      a.stop();
      a.y = floorY();
    }
  }

  // ---------- Подписка на модель ----------

  function bindState() {
    bus.on('active', function () {
      respawn();
    });
    bus.on('pet-added', function () {
      if (settings().companions > 0) respawn();
    });
    bus.on('equip', function (d) {
      react('equip', d);
    });
    bus.on('grow', function (d) {
      growScene(d.pet);
    });
    bus.on('levelup', function (d) {
      if (d.pet.id === active().id) react('levelup', d);
    });
    bus.on('achievement', function (d) {
      react('achievement', d);
    });
    bus.on('sleep', function () {
      react('sleep');
    });
    bus.on('wake', function () {
      react('wake');
    });
    bus.on('visibility', applyVisibility);
    bus.on('long-absence', function () {
      setTimeout(function () {
        react('long-absence');
      }, 3000);
    });
    bus.on('settings', function (d) {
      if (d.name === 'size') onResize();
      if (d.name === 'fps') fpsLimit = computeFps();
      if (d.name === 'companions') respawn();
      if (d.name === 'mischief') {
        scheduleEvent(false);
        schedulePrank();
      }
      if (d.name === 'enabled') applyVisibility();
    });
  }

  // Запустить конкретное поведение (для расширений и отладки): LampaPet.world.runBehavior('climb_card')
  function runBehavior(id, genreId, onDoneCb) {
    var a = actors[0];
    var b = BEHAVIORS[id];
    if (!a || !b) return false;
    var c = context(a);
    if (genreId) c = extendCtx(c, {
      genre: genreId,
      genreStrength: 1
    });
    var steps = b.build(a, c);
    if (!steps) return false;
    if (onDoneCb) steps.onDone = onDoneCb;
    a.run(steps, 2);
    return true;
  }
  function actorsList() {
    return actors;
  }

  // ---------- Домик: вернуть вещи ----------

  function stashCount() {
    return count$3();
  }
  function returnItems() {
    var n = count$3();
    if (!n) return 0;
    want(true);
    var a = actors[0];
    if (a && visible() && !laserOn) {
      var g = isGrumpy(a.pet);
      var s = toFloor(a);
      s.push({
        walk: function walk(b) {
          return spot().x - 16 * b.ps;
        },
        anim: 'run'
      }, {
        face: 1
      });
      s.push({
        anim: 'scratch',
        dur: 600
      });
      s.push({
        call: function call(b) {
          returnAll(true);
          label(t(g ? 'pet_return_g' : 'pet_return'), b.headX(), b.headY() - 30, 2600);
          if (g) pop('anger', b.headX(), b.headY() - 10);
          setTimeout(function () {
            want(false);
          }, 1500);
        }
      });
      s.push({
        face: -1
      }, {
        anim: g ? 'angry' : 'sad',
        dur: 1500
      }, {
        anim: 'sit',
        dur: 1000
      });
      a.run(s, 3);
    } else {
      returnAll(false);
      want(false);
    }
    return n;
  }

  // ---------- Тряска телефона/планшета: злится, мстит и обижается ----------

  var sulkUntil = 0;
  var sulkPets = 0;
  var lastShake = 0;
  function isSulking() {
    return now() < sulkUntil;
  }
  function startSulk(ms) {
    sulkUntil = now() + ms;
    sulkPets = 0;
  }
  function bindShake() {
    if (!('ondevicemotion' in window) || !touchCapable()) return;
    var last = null;
    var spikes = [];
    var asked = false;
    // iOS просит разрешение на датчики — только по жесту пользователя
    if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission === 'function') {
      window.addEventListener('touchend', function ask() {
        if (asked) return;
        asked = true;
        window.removeEventListener('touchend', ask, true);
        try {
          DeviceMotionEvent.requestPermission().catch(function () {});
        } catch (e) {}
      }, true);
    }
    window.addEventListener('devicemotion', function (e) {
      var g = e.accelerationIncludingGravity;
      if (!g || g.x == null) return;
      if (last) {
        var d = Math.abs(g.x - last.x) + Math.abs(g.y - last.y) + Math.abs(g.z - last.z);
        var t = now();
        if (d > 20) {
          spikes.push(t);
          while (spikes.length && t - spikes[0] > 900) spikes.shift();
          if (flying && actors[0]) shakeImpulse(actors[0], d);
          if (spikes.length >= 2 && t - lastShake > 6000) {
            spikes = [];
            lastShake = t;
            onShake();
          }
        }
      }
      last = {
        x: g.x,
        y: g.y,
        z: g.z
      };
    });
  }

  // Можно вызвать и вручную (отладка): LampaPet.world.onShake()
  function onShake() {
    var a = actors[0];
    if (!a || !visible() || laserOn || isSleeping()) return;
    var p = a.pet;
    var g = isGrumpy(p);
    emote && emote(p, {
      anger: 40,
      resentment: 45,
      fear: 10,
      mood: -6
    });
    a._napping = false;
    var s = [{
      call: function call(b) {
        b.anchor = null;
        b.clip = null;
        label(t('pet_rage_fly'), b.headX(), b.headY() - 30, 1400);
      }
    }];
    // телефон трясут — питомца швыряет по экрану, он отскакивает от краёв
    s.push(flightStep(rand(-1.4, 1.4), -rand(1.1, 1.6), true));
    s.push({
      anim: 'fall',
      dur: 1100,
      tick: function tick(b, tt) {
        b.rot = Math.sin(tt / 90) * 8;
        b.dirty = true;
        if (!b._st || tt - b._st > 350 || tt < b._st) {
          b._st = tt;
          pop('star', b.headX() + rand(-10, 10), b.headY() - 8, {
            life: 900
          });
        }
      }
    });
    s.push({
      call: function call(b) {
        b.rot = 0;
      }
    });
    // бешенство
    s.push({
      anim: 'hiss',
      dur: 900,
      tick: function tick(b, tt) {
        b.ox = Math.sin(tt / 25) * 3;
        b.dirty = true;
        if (!b._rg || tt - b._rg > 200 || tt < b._rg) {
          b._rg = tt;
          pop('anger', b.headX() + rand(-14, 14), b.headY() - rand(4, 20), {
            life: 800
          });
        }
      }
    });
    s = s.concat(build$4(a, pick(['tantrum', 'stomp', 'puff_up'])) || []);
    s.push({
      call: function call(b) {
        b.ox = 0;
        label(t(pick(g ? ['pet_rage_g1', 'pet_rage_g2', 'pet_rage_g3'] : ['pet_rage1', 'pet_rage2', 'pet_rage3'])), b.headX(), b.headY() - 30, 2400, 'lpet-label--big');
      }
    });
    s = s.concat(build$4(a, g ? 'tantrum' : 'grumble') || []);
    s.push({
      call: function call(b) {
        world.sound(b.pet.species === 'cat' ? 'hiss' : 'bark', b);
        pop('anger', b.headX(), b.headY() - 10);
        label(t(g ? 'pet_shake_g' : 'pet_shake'), b.headX(), b.headY() - 30, 2600, 'lpet-label--big');
      }
    });
    s.push({
      anim: b2anim(p),
      dur: 1300
    });
    // месть: утаскивает что-нибудь в домик
    var revenge = revengeSteps(a);
    if (revenge) s = s.concat(revenge);
    s.push({
      call: function call(b) {
        startSulk((g ? rand(4, 6) : rand(2.5, 4)) * 60000);
        label(t('pet_sulk_start'), b.headX(), b.headY() - 30, 2600);
      }
    });
    s = s.concat(sulkScript(a));
    a.run(s, 4);
  }
  function b2anim(p) {
    return p.species === 'cat' ? 'hiss' : 'bark';
  }
  function revengeSteps(a) {
    if (settings().mischief === 'off') return null;
    var c = context(a);
    var opts = [];
    var i;
    for (i = 0; i < c.scan.buttons.length; i++) if (canStash(c.scan.buttons[i].el)) opts.push({
      el: c.scan.buttons[i].el,
      kind: 'button'
    });
    for (i = 0; i < c.scan.cards.length && i < 8; i++) {
      var img = c.scan.cards[i].view.querySelector('.card__img') || c.scan.cards[i].view.querySelector('img');
      if (img && !c.scan.cards[i].focus && canStash(img)) opts.push({
        el: img,
        kind: 'card'
      });
    }
    if (c.scan.icons) for (i = 0; i < c.scan.icons.length; i++) if (canStash(c.scan.icons[i].el)) opts.push({
      el: c.scan.icons[i].el,
      kind: 'icon'
    });
    while (opts.length) {
      var o = pick(opts);
      var st = stealToHouse(a, o.el, o.kind);
      if (st) return st;
      opts.splice(opts.indexOf(o), 1);
    }
    return null;
  }

  // Обиделся: сидит спиной, фыркает, на всё «Хмф!»
  function sulkScript(a) {
    var s = [];
    if (!a.anchor && homeOn()) s.push({
      anim: 'crouch',
      dur: 150
    }, {
      jump: function jump(b) {
        return floorTarget(b.x, b);
      }
    });
    s.push({
      anim: 'back',
      dur: rand(5000, 9000),
      tick: function tick(b, tt) {
        if (!b._sk || tt - b._sk > 3500 || tt < b._sk) {
          b._sk = tt;
          if (chance(0.5)) pop('anger', b.headX(), b.headY() - 8, {
            life: 1400
          });
        }
      }
    });
    if (chance(0.35)) s.push({
      call: function call(b) {
        label(t(pick(['pet_sulk1', 'pet_sulk2', 'pet_sulk3'])), b.headX(), b.headY() - 30, 2400);
      }
    }, {
      anim: 'angry',
      dur: 1200
    });
    return s;
  }

  // Погладили обиженного: каждая ласка сильно сокращает обиду, 2–3 ласки — прощает
  function sulkPetted(a, res) {
    sulkPets++;
    var left = sulkUntil - now();
    sulkUntil = now() + left * 0.4;
    var g = isGrumpy(a.pet);
    var s = [];
    if (sulkPets >= (g ? 3 : 2) || left * 0.4 < 20000) {
      sulkUntil = 0;
      s.push({
        call: function call(b) {
          world.sound(b.pet.species === 'cat' ? 'purr' : 'happy', b);
          burst('heart', b.headX(), b.headY() - 6, 5, {
            spread: 20
          });
          label(t(g ? 'pet_forgive_g' : 'pet_forgive'), b.headX(), b.headY() - 30, 2600);
        }
      }, {
        anim: 'pet',
        dur: 2000
      }, {
        anim: 'happy',
        dur: 1000
      });
      return s;
    }
    s.push({
      call: function call(b) {
        label(t(sulkPets === 1 ? 'pet_sulk_pet1' : 'pet_sulk_pet2'), b.headX(), b.headY() - 30, 2200);
      }
    });
    s.push({
      anim: 'angry',
      dur: 900
    }, {
      anim: 'pet',
      dur: 900
    }, {
      anim: 'back',
      dur: 2500
    });
    return s;
  }

  // ---------- Плеер: перемотка = лазерная указка ----------

  var laserOn = false;
  var laserUntil = 0;
  var laserX = 0;
  var laserFrac = 0;

  // Белая полоса перемотки плеера Lampa: питомец бегает прямо по ней
  function timelineRect() {
    var tl = document.querySelector('.player-panel__timeline');
    if (!tl) return null;
    var r = tl.getBoundingClientRect();
    if (r.width < 50 || r.bottom <= 0 || r.top >= window.innerHeight) return null;
    var p = tl;
    while (p && p !== document.body) {
      var cs = window.getComputedStyle(p);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return null;
      p = p.parentElement;
    }
    return r;
  }

  // Линия, на которой стоит питомец: середина полосы времени, а без панели — низ экрана
  function laserFloor() {
    var r = timelineRect();
    return r ? Math.round(r.top + r.height / 2) : viewport().h - 4;
  }

  // Точка лазера: конец белой полосы (текущая позиция), иначе — по доле времени
  function laserPoint() {
    var r = timelineRect();
    if (r) {
      var pos = document.querySelector('.player-panel__position');
      var pr = pos ? pos.getBoundingClientRect() : null;
      var x = pr && pr.width > 0 && Math.abs(pr.left - r.left) < 40 ? pr.right : r.left + r.width * laserFrac;
      return {
        x: clamp(x, r.left, r.right),
        y: Math.round(r.top + r.height / 2),
        bar: true
      };
    }
    var vw = viewport().w;
    return {
      x: vw * 0.06 + vw * 0.88 * laserFrac,
      y: viewport().h - 7 * world.ps,
      bar: false
    };
  }
  var lastTU = null;
  function bindPlayerLaser() {
    try {
      if (Lampa.PlayerVideo && Lampa.PlayerVideo.listener) {
        // при перемотке Lampa шлёт timeupdate с новой позицией, затем rewind
        Lampa.PlayerVideo.listener.follow('timeupdate', function (e) {
          if (e && e.duration > 0) lastTU = e;
        });
        Lampa.PlayerVideo.listener.follow('rewind', function () {
          if (lastTU) laserAt(lastTU.current / lastTU.duration);
        });
      }
      if (Lampa.PlayerPanel && Lampa.PlayerPanel.listener) {
        // клик/касание по полосе времени
        Lampa.PlayerPanel.listener.follow('mouse_rewind', function (e) {
          if (e && e.method === 'click' && e.percent != null) laserAt(e.percent);
        });
      }
      if (Lampa.Player && Lampa.Player.listener) {
        Lampa.Player.listener.follow('destroy', function () {
          laserMuteUntil = now() + 2500;
          if (laserOn) stopLaser();
          laserOff();
        });
        Lampa.Player.listener.follow('start', function () {
          laserMuteUntil = now() + 1500;
        });
      }
    } catch (e) {}
  }
  function onSeeking(e) {
    var v = e && e.target;
    if (!v || v.tagName !== 'VIDEO') return;
    if (!(v.duration > 0) || !isFinite(v.duration)) return;
    laserAt(v.currentTime / v.duration);
  }
  var laserMuteUntil = 0;
  function playerOpen() {
    try {
      if (Lampa.Player && Lampa.Player.opened) return !!Lampa.Player.opened();
    } catch (e) {}
    return !!document.querySelector('.player');
  }
  function laserAt(frac) {
    // только пока плеер Lampa реально открыт (при закрытии Lampa сама сбрасывает время видео)
    if (!suppress.player || now() < laserMuteUntil || !playerOpen()) return;
    // работает и в трейлере, и если питомец спал: ради лазера он просыпается
    if (!actors[0] || isHidden() || !settings().enabled) return;
    laserFrac = clamp(+frac || 0, 0, 1);
    laserUntil = now() + 6000;
    var lp = laserPoint();
    laserX = lp.x;
    if (!laserOn) startLaser();
    laser(lp.x, lp.y);
  }
  function startLaser() {
    var a = actors[0];
    if (peekOn) {
      peekOn = false;
      clearTimeout(peekTimer);
    }
    laserOn = true;
    applyVisibility();
    for (var i = 1; i < actors.length; i++) actors[i].hidden = true;
    a.stop();
    a.anchor = null;
    a.clip = null;
    a.y = laserFloor();
    if (a.x < 20 || a.x > viewport().w - 20) a.x = laserX > viewport().w / 2 ? 30 : viewport().w - 30;
    a._lz = {
      mode: 'run',
      t0: now()
    };
    a.run([{
      until: chaseLaser,
      max: 600000
    }], 6);
  }
  function stopLaser() {
    laserOn = false;
    laserOff();
    var a = actors[0];
    for (var i = 1; i < actors.length; i++) actors[i].hidden = false;
    if (a) {
      a.y = floorY();
      a.rot = 0;
      a.squash = 1;
      a.ox = 0;
      a.sx = 1;
      a.sy = 1;
    }
    applyVisibility();
  }
  function chaseLaser(b) {
    var tm = now();
    if (tm > laserUntil || !suppress.player) {
      stopLaser();
      return true;
    }
    var z = b._lz;
    var lp = laserPoint();
    laserX = lp.x;
    laser(lp.x, lp.y);
    var floor = laserFloor();
    var dx = laserX - b.x;
    if (z.mode === 'run') {
      b.y = floor;
      if (Math.abs(dx) > 9 * b.ps) {
        b.setAnim('run', true);
        b.facing = dx > 0 ? 1 : -1;
        b.x += (dx > 0 ? 1 : -1) * Math.min(Math.abs(dx), 4.5 * b.ps);
      } else {
        z.mode = 'crouch';
        z.t0 = tm;
      }
    } else if (z.mode === 'crouch') {
      // виляет попой перед прыжком
      b.y = floor;
      b.setAnim('crouch', true);
      b.rot = Math.sin((tm - z.t0) / 45) * 4 * b.facing;
      if (tm - z.t0 > 450) {
        b.rot = 0;
        z.mode = 'pounce';
        z.t0 = tm;
        z.from = b.x;
        z.to = laserX;
      }
    } else if (z.mode === 'pounce') {
      var p = Math.min(1, (tm - z.t0) / 380);
      b.setAnim('jump', true);
      b.x = z.from + (z.to - z.from) * p;
      b.y = floor - Math.sin(p * Math.PI) * 24 * b.ps;
      if (p >= 1) {
        b.y = floor;
        var caught = Math.abs(laserX - b.x) < 10 * b.ps;
        if (caught) {
          pop('star', b.x, floor - 8 * b.ps, {
            life: 900
          });
          if (chance(0.35)) label(t(pick(['pet_laser1', 'pet_laser2', 'pet_laser3'])), b.headX(), b.headY() - 30, 1600);
        } else bubble('question', b.headX(), b.headY() - 30, 700);
        z.mode = 'land';
        z.t0 = tm;
      }
    } else if (z.mode === 'land') {
      b.y = floor;
      b.setAnim(Math.abs(dx) < 10 * b.ps ? 'scratch' : 'idle', true);
      if (tm - z.t0 > 650) z.mode = 'run';
    }
    b.dirty = true;
    return false;
  }

  // ---------- Поиск, «Расширения», настройки ----------

  var uiMode = null; // 'search' | 'ext' | null
  var lastUiCheck = 0;
  var searchVal = '';
  var searchTypedAt = 0;
  var searchCommented = false;
  function searchInput() {
    var d = document.querySelector('.search__input');
    if (d && d.getBoundingClientRect().width > 20) return d;
    var i = document.querySelector('.search__keypad .simple-keyboard-input') || document.querySelector('.simple-keyboard-input');
    if (i && i.getBoundingClientRect().width > 20) return i;
    return d || i;
  }

  // Текст, который сейчас набран в поиске (input — системная клавиатура; div — клавиатура Lampa на ТВ)
  function fieldValue(el) {
    if (!el) return '';
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return el.value || '';
    return el.classList.contains('filled') ? (el.textContent || '').replace(/\u00a0/g, ' ') : '';
  }
  function extAddButton() {
    return document.querySelector('.extensions .extensions__block-add');
  }
  function textEnd(inp) {
    var r = inp.getBoundingClientRect();
    if (inp.tagName !== 'INPUT' && inp.tagName !== 'TEXTAREA') {
      var rx = r.left + 10;
      try {
        var rg = document.createRange();
        rg.selectNodeContents(inp);
        var rr = rg.getBoundingClientRect();
        if (rr.width && fieldValue(inp)) rx = rr.right;
      } catch (e) {}
      return {
        x: Math.min(r.right - 10, rx),
        y: r.top + r.height / 2,
        rect: r
      };
    }
    var cs = window.getComputedStyle(inp);
    var w = 0;
    try {
      var cv = textEnd._c || (textEnd._c = document.createElement('canvas'));
      var ctx = cv.getContext('2d');
      ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      w = ctx.measureText(fieldValue(inp)).width;
    } catch (e) {}
    var pl = parseFloat(cs.paddingLeft) || 0;
    return {
      x: Math.min(r.right - 10, r.left + pl + w),
      y: r.top + r.height / 2,
      rect: r
    };
  }
  function watchUi(t) {
    var a = actors[0];
    if (!a || menuOpen || laserOn) return;
    var body = document.body;
    var searchOpen = body.classList.contains('search--open') && !!searchInput();
    var extEl = document.querySelector('.extensions');
    var extOpen = !!(extEl && extEl.getBoundingClientRect().height > 100);
    var mode = extOpen ? 'ext' : searchOpen ? 'search' : null;
    if (mode !== uiMode) {
      var prev = uiMode;
      uiMode = mode;
      invalidate();
      if (prev === 'ext' || mode === 'ext') applyVisibility();
      if (mode === 'search') enterSearch(a);else if (mode === 'ext') enterExtensions(a);else if (prev && a.priority < 4) a.run([{
        anim: 'crouch',
        dur: 150
      }, {
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      }], 1);
    }
    if (uiMode === 'search') watchTyping(a, t);
    watchSideMenu(a, t);
    // настройки Lampa: одна реплика при открытии
    body.classList.contains('settings--open');
  }
  function t2(key, a) {
    var g = a && isGrumpy(a.pet);
    var k = g ? key + '_g' : key;
    var v = t(k);
    return v === k ? t(key) : v;
  }
  function jumpOnUi(el, frac) {
    return function (b) {
      var r = el && rectOf(el);
      if (!r) return {
        x: b.x,
        y: floorY()
      };
      return {
        x: r.left + r.width * frac,
        y: r.top,
        el: el,
        relX: r.width * frac,
        dy: 0,
        kind: 'button'
      };
    };
  }
  function enterSearch(a) {
    var inp = searchInput();
    searchVal = fieldValue(inp);
    searchCommented = false;
    if (a.priority >= 4) return;
    a._napping = false;
    a.run([{
      wait: 300
    }, {
      anim: 'crouch',
      dur: 180
    }, {
      jump: jumpOnUi(inp, 0.15)
    }, {
      face: 1
    }, say(t2('pet_s_what', a), 3000), {
      anim: 'beg',
      dur: 1400
    }, {
      anim: 'sit',
      dur: 1500
    }], 3);
  }
  function watchTyping(a, t) {
    var inp = searchInput();
    if (!inp) return;
    var v = fieldValue(inp);
    if (v === searchVal) {
      if (v.length >= 3 && !searchCommented && t - searchTypedAt > 2200 && a.priority < 3) {
        searchCommented = true;
        if (chance(0.6)) a.run([{
          face: 1
        }, say(t2(pick(['pet_s_done1', 'pet_s_done2']), a), 2200), {
          anim: 'happy',
          dur: 900
        }, {
          anim: 'sit',
          dur: 1200
        }], 1);
      }
      return;
    }
    var old = searchVal;
    searchVal = v;
    searchTypedAt = t;
    searchCommented = false;
    if (a.priority >= 4) return;
    var end = textEnd(inp);
    var onInput = a.anchor && a.anchor.el === inp;
    var s = [];
    if (!onInput) s.push({
      anim: 'crouch',
      dur: 120
    }, {
      jump: jumpOnUi(inp, 0.15)
    });
    var tx = clamp(end.x - 10 * a.ps, end.rect.left + 12 * a.ps, end.rect.right - 12 * a.ps);
    s.push({
      walk: tx,
      anim: 'walk'
    }, {
      face: 1
    });
    if (v.length > old.length && v.indexOf(old) === 0) {
      // печатает: буквы «вылетают» из лап и встают в строку
      var added = v.slice(old.length).slice(-4);
      s.push({
        anim: 'scratch',
        dur: 260,
        tick: function tick() {}
      });
      s.push({
        call: function call(b) {
          var m = b.mouth();
          var e2 = textEnd(inp);
          for (var i = 0; i < added.length; i++) {
            (function (ch, d) {
              setTimeout(function () {
                flyText(ch, m.x, m.y - 6 * b.ps, e2.x - (added.length - 1 - d) * 12, e2.y - 12, 320);
              }, d * 90);
            })(added.charAt(i), i);
          }
          if (added.length > 3) bubble('exclaim', b.headX(), b.headY() - 30, 800);
        }
      });
      s.push({
        anim: 'scratch',
        dur: 300
      }, {
        anim: 'sit',
        dur: 500
      });
    } else if (v.length < old.length) {
      // стирают — «съедает» буквы
      var gone = old.slice(v.length).slice(-4);
      s.push({
        call: function call(b) {
          var m = b.mouth();
          var e2 = textEnd(inp);
          flyText(gone, e2.x, e2.y - 12, m.x, m.y, 320, 'lpet-letter--eat');
        }
      });
      s.push({
        anim: 'eat',
        dur: 600
      }, {
        anim: 'sit',
        dur: 400
      });
    } else {
      s.push({
        anim: 'scratch',
        dur: 400
      }, {
        anim: 'sit',
        dur: 400
      });
    }
    a.run(s, 3);
  }
  function enterExtensions(a) {
    if (a.priority >= 4) return;
    a._napping = false;
    var btn = extAddButton();
    a.stop();
    a.anchor = null;
    a.y = floorY();
    var s = [{
      wait: 1100
    }];
    if (btn) s.push({
      anim: 'crouch',
      dur: 180
    }, {
      jump: jumpOnUi(btn, 0.5)
    });
    s.push({
      face: 'center'
    }, say(t2('pet_ext_hi', a), 3200), {
      anim: 'beg',
      dur: 1600
    }, say(t2('pet_ext_2', a), 2600), {
      anim: isGrumpy(a.pet) ? 'angry' : 'happy',
      dur: 1200
    }, {
      anim: 'sit',
      dur: 1500
    });
    a.run(s, 3);
  }

  // Пока открыт поиск/«Расширения» — сидит рядом, умывается, смотрит
  function uiIdleScript(a) {
    var el = uiMode === 'search' ? searchInput() : extAddButton();
    var s = [];
    if (el && !(a.anchor && a.anchor.el === el)) s.push({
      anim: 'crouch',
      dur: 150
    }, {
      jump: jumpOnUi(el, uiMode === 'search' ? 0.15 : 0.5)
    });
    s.push(pick([{
      anim: 'sit',
      dur: 2500
    }, {
      anim: 'yawn',
      dur: 1200
    }, {
      anim: 'idle',
      dur: 2000
    }, {
      anim: 'scratch',
      dur: 900
    }]));
    return s;
  }

  // ---------- Разделы Lampa: реплики при входе ----------

  var sectionSaid = {};
  var sectionLast = 0;
  var SECTIONS = {
    history: {
      key: 'pet_sec_history',
      anim: 'beg',
      card: true
    },
    bookmarks: {
      key: 'pet_sec_bookmarks',
      anim: 'love'
    },
    movie: {
      key: 'pet_sec_movie',
      anim: 'happy'
    },
    tv: {
      key: 'pet_sec_tv',
      anim: 'happy'
    },
    anime: {
      key: 'pet_sec_anime',
      anim: 'dance'
    },
    cartoon: {
      key: 'pet_sec_cartoon',
      anim: 'dance'
    },
    feed: {
      key: 'pet_sec_feed',
      anim: 'idle'
    },
    relise: {
      key: 'pet_sec_relise',
      anim: 'happy'
    },
    timetable: {
      key: 'pet_sec_timetable',
      anim: 'idle'
    },
    mytorrents: {
      key: 'pet_sec_torrents',
      anim: 'scratch'
    },
    subscribes: {
      key: 'pet_sec_subscribes',
      anim: 'happy'
    },
    myperson: {
      key: 'pet_sec_person',
      anim: 'love'
    },
    main: {
      key: 'pet_sec_main',
      anim: 'happy',
      rare: true
    },
    catalog: {
      key: 'pet_sec_catalog',
      anim: 'idle'
    },
    filter: {
      key: 'pet_sec_catalog',
      anim: 'idle'
    }
  };
  function sectionId(d) {
    var c = d.component;
    if (c === 'favorite') return d.type === 'history' ? 'history' : 'bookmarks';
    if (c === 'category' || c === 'category_full') {
      if (/мульт|мульт|cartoon/i.test(d.title || '')) return 'cartoon';
      if (d.url === 'tv') return 'tv';
      if (d.url === 'anime') return 'anime';
      return 'movie';
    }
    return c;
  }
  function sectionEnter(d) {
    var a = actors[0];
    if (!a || !d || menuOpen || laserOn || uiMode || !visible()) return;
    var id = sectionId(d);
    var sec = SECTIONS[id];
    if (!sec) return;
    var t0 = now();
    if (t0 - sectionLast < 20000 || t0 - (sectionSaid[id] || 0) < 120000) return;
    if (sec.rare && !chance(0.25)) return;
    if (a.priority >= 3) return;
    sectionLast = t0;
    sectionSaid[id] = t0;
    setTimeout(function () {
      if (a.priority >= 3 || laserOn || uiMode) return;
      a._napping = false;
      invalidate();
      var s = [{
        anim: 'crouch',
        dur: 160
      }, {
        jump: function jump(b) {
          if (sec.card) {
            var c = scan$1().cards[0];
            if (c) return perchOn(c.view, c.rect.left + c.rect.width / 2) || floorTarget(b.x, b);
          }
          return floorTarget(b.x, b);
        }
      }];
      if (isSulking()) s.push({
        anim: 'back',
        dur: 2500
      }, say(t('pet_sulk2')));else s.push({
        face: 'center'
      }, say(t2(sec.key, a), 3000), {
        anim: isGrumpy(a.pet) && sec.anim === 'love' ? 'angry' : sec.anim,
        dur: 1700
      }, {
        anim: 'sit',
        dur: 1200
      });
      a.run(s, 2);
    }, 1100);
  }
  function stashList() {
    return list$1();
  }
  function stashPreview(i) {
    return preview(i);
  }
  function returnOne(i) {
    return returnOne$1(i);
  }

  // ---------- Реакции на события Lampa (раунд 5) ----------
  // Только проверенные слушатели Lampa: Settings, Extensions, Select, Favorite, Player,
  // PlayerVideo, PlayerPanel (+ события браузера online/offline/visibilitychange и
  // делегированное hover:enter на кнопках шапки — только слушаем, ничего не меняем).

  var fired = {};
  var lastFire = 0;

  // Универсальная реакция: реплика + движение из библиотеки. Защита от спама: пауза на ключ и общая.
  function fire(key, o) {
    o = o || {};
    var a = actors[0];
    if (!a || menuOpen || laserOn || !visible()) return false;
    if (isSleeping() && !o.wake) return false;
    var tm = now();
    var cd = o.cooldown != null ? o.cooldown : 90000;
    if (tm - (fired[key] || 0) < cd) return false;
    if (tm - lastFire < (o.gap != null ? o.gap : 7000)) return false;
    if (a.priority >= (o.prio || 2) + 1) return false;
    if (a.script && a.script._fetch) return false;
    if (o.chance != null && !chance(o.chance)) return false;
    fired[key] = tm;
    lastFire = tm;
    a._napping = false;
    var s = [];
    if (o.perch) s.push({
      anim: 'crouch',
      dur: 140
    }, {
      jump: function jump(b) {
        return o.perch(b) || floorTarget(b.x, b);
      }
    });
    if (o.face !== false) s.push({
      face: o.faceDir || 'center'
    });
    if (isSulking() && !o.always) {
      s.push({
        anim: 'back',
        dur: 1500
      }, say(t('pet_sulk1'), 1500));
      a.run(s, o.prio || 2);
      return true;
    }
    if (key) s.push(say(o.text || t2(key, a), o.ms || 2800));
    var mv = o.move ? typeof o.move === 'function' ? o.move(a) : o.move : null;
    if (mv && has(mv)) s = s.concat(build$4(a, mv));else if (o.anim) s.push({
      anim: o.anim,
      dur: o.dur || 1600
    });else s.push({
      anim: 'sit',
      dur: 1200
    });
    a.run(s, o.prio || 2);
    return true;
  }

  // Реплика с подстановкой названия ({p})
  function fireText(key, name, o) {
    var a = actors[0];
    if (!a) return false;
    var txt = t2(key, a).replace('{p}', name ? '«' + name.slice(0, 28) + '»' : '');
    o.text = txt;
    return fire(key, o);
  }

  // --- Питомец «выглядывает» поверх плеера (пауза, конец серии, громкость...) ---
  var peekOn = false;
  var peekTimer = null;
  function peek(key, moveId, ms) {
    var a = actors[0];
    if (!a || !suppress.player || laserOn || trailerMode || isHidden() || !settings().enabled) return;
    if (isSleeping()) return;
    var tm = now();
    if (tm - (fired['peek_' + key] || 0) < 20000) return;
    fired['peek_' + key] = tm;
    peekOn = true;
    applyVisibility();
    for (var i = 1; i < actors.length; i++) actors[i].hidden = true;
    var tl = timelineRect();
    a.stop();
    a.anchor = null;
    a.clip = null;
    a.x = tl ? tl.left + 30 * a.ps : 26 * a.ps;
    a.y = tl ? tl.top : viewport().h - 4;
    a.facing = 1;
    var s = [{
      anim: 'peek',
      dur: 400
    }, say(t2(key, a), 2600)];
    if (moveId && has(moveId)) s = s.concat(build$4(a, moveId));else s.push({
      anim: 'happy',
      dur: 1200
    });
    s.push({
      anim: 'sit',
      dur: 600
    });
    s.push({
      call: function call() {
        setTimeout(endPeek, 0);
      }
    });
    a.run(s, 5);
    clearTimeout(peekTimer);
    peekTimer = setTimeout(endPeek, ms || 6000);
  }
  function endPeek() {
    if (!peekOn) return;
    peekOn = false;
    clearTimeout(peekTimer);
    var a = actors[0];
    for (var i = 1; i < actors.length; i++) actors[i].hidden = false;
    if (a && !laserOn) {
      a.stop();
      a.y = floorY();
    }
    applyVisibility();
  }

  // --- Подписки ---
  var SET_KEYS = {
    main: 'pet_rs_main',
    interface: 'pet_rs_interface',
    content_rows: 'pet_rs_rows',
    player: 'pet_rs_player',
    parser: 'pet_rs_parser',
    server: 'pet_rs_server',
    tmdb: 'pet_rs_tmdb',
    plugins: 'pet_rs_plugins',
    parental_control: 'pet_rs_parental',
    data: 'pet_rs_data',
    account: 'pet_rs_account',
    remote_configuration: 'pet_rs_remote',
    more: 'pet_rs_more',
    lampa_pet: 'pet_rs_lampa_pet'
  };
  var SET_MOVES = {
    main: 'head_tilt',
    interface: 'proud_pose',
    content_rows: 'scout',
    player: 'happy_dance',
    parser: 'sniff_around',
    server: 'robot',
    tmdb: 'star_gaze',
    plugins: 'magic_trick',
    parental_control: 'hide_paws',
    data: 'chew',
    account: 'wave',
    remote_configuration: 'teleport',
    more: 'double_tilt',
    lampa_pet: 'heart_burst'
  };
  var FAV_KEYS = {
    book: 'pet_rf_book',
    like: 'pet_rf_like',
    wath: 'pet_rf_wath',
    look: 'pet_rf_look',
    viewed: 'pet_rf_viewed',
    scheduled: 'pet_rf_scheduled',
    continued: 'pet_rf_continued',
    thrown: 'pet_rf_thrown',
    history: 'pet_rf_history'
  };
  function follow(obj, name, fn) {
    try {
      if (obj && obj.listener && obj.listener.follow) obj.listener.follow(name, function (e) {
        try {
          fn(e || {});
        } catch (er) {
          log('react error', name, er);
        }
      });
    } catch (e) {}
  }
  var wasPaused = false;
  var lastFocusEl = null;
  var lastFocusAt = 0;
  var focusSaid = null;
  var hiddenAt = 0;
  function bindLampaEvents() {
    if (!window.Lampa) return;
    // Настройки Lampa: на каждый раздел — своя реакция
    follow(Lampa.Settings, 'open', function (e) {
      var n = e.name;
      if (!n) return;
      if (SET_KEYS[n]) fire(SET_KEYS[n], {
        move: SET_MOVES[n],
        cooldown: 60000,
        gap: 3000
      });else fire('pet_rs_other', {
        move: 'scout',
        cooldown: 60000,
        gap: 3000
      });
    });
    follow(Lampa.Settings, 'close', function () {
      fire('pet_rs_close', {
        move: 'curtsy',
        chance: 0.5,
        cooldown: 120000
      });
    });
    // Расширения
    follow(Lampa.Extensions, 'close', function () {
      setTimeout(function () {
        fire('pet_rx_close', {
          move: 'shake_off',
          chance: 0.7,
          cooldown: 120000
        });
      }, 600);
    });
    // Меню выбора (фильтры, источники, качество...)
    follow(Lampa.Select, 'preshow', function () {
      if (!menuOpen) fire('pet_rsel', {
        move: 'double_tilt',
        chance: 0.35,
        cooldown: 60000
      });
    });
    // Избранное
    follow(Lampa.Favorite, 'add', function (e) {
      var k = FAV_KEYS[e.where];
      if (k) fire(k, {
        move: e.where === 'thrown' ? 'sad_sigh' : e.where === 'like' ? 'heart_burst' : 'cheer',
        cooldown: 20000,
        gap: 2000
      });
    });
    follow(Lampa.Favorite, 'remove', function (e) {
      if (e.where && e.where !== 'history') fire('pet_rf_remove', {
        move: 'pout',
        cooldown: 30000,
        gap: 2000
      });
    });
    // Плеер: питомец выглядывает поверх
    follow(Lampa.PlayerVideo, 'pause', function () {
      wasPaused = true;
      setTimeout(function () {
        if (wasPaused) peek('pet_rp_pause', 'lick_lips', 7000);
      }, 900);
    });
    follow(Lampa.PlayerVideo, 'play', function () {
      if (wasPaused && peekOn) {
        var a = actors[0];
        if (a) a.run([say(t2('pet_rp_play', a), 1500), {
          anim: 'happy',
          dur: 700
        }].concat([{
          call: function call() {
            endPeek();
          }
        }]), 5);
      }
      wasPaused = false;
    });
    follow(Lampa.PlayerVideo, 'ended', function () {
      peek('pet_rp_ended', 'cheer', 6000);
    });
    follow(Lampa.PlayerVideo, 'error', function () {
      peek('pet_rp_error', 'shiver', 5000);
    });
    follow(Lampa.PlayerPanel, 'change_volume', function () {
      peek('pet_rp_volume', 'shiver', 4000);
    });
    follow(Lampa.PlayerPanel, 'fullscreen', function () {
      peek('pet_rp_full', 'periscope', 4000);
    });
    follow(Lampa.PlayerPanel, 'next', function () {
      peek('pet_rp_next', 'jump_joy', 4500);
    });
    follow(Lampa.PlayerPanel, 'prev', function () {
      peek('pet_rp_prev', 'moonwalk', 4500);
    });
    follow(Lampa.PlayerPanel, 'to_start', function () {
      peek('pet_rp_start', 'spin_slow', 4500);
    });
    follow(Lampa.PlayerPanel, 'to_end', function () {
      peek('pet_rp_end', 'zoomies', 4500);
    });
    follow(Lampa.PlayerPanel, 'playlist', function () {
      peek('pet_rp_playlist', 'scout', 4500);
    });
    follow(Lampa.Player, 'destroy', function () {
      endPeek();
      wasPaused = false;
    });
    // Кнопки шапки (только слушаем hover:enter, который Lampa и так генерирует)
    try {
      $('body').on('hover:enter', '.head .selector', function () {
        var c = this.className || '';
        if (c.indexOf('notice') !== -1) fire('pet_rh_notice', {
          move: 'periscope',
          cooldown: 60000,
          gap: 1500
        });else if (c.indexOf('open--profile') !== -1) fire('pet_rh_profile', {
          move: 'wave',
          cooldown: 60000,
          gap: 1500
        });else if (c.indexOf('open--broadcast') !== -1) fire('pet_rh_broadcast', {
          move: 'sing',
          cooldown: 60000,
          gap: 1500
        });else if (c.indexOf('full--screen') !== -1) fire('pet_rh_fullscreen', {
          move: 'superhero',
          cooldown: 60000,
          gap: 1500
        });else if (c.indexOf('lpet-head-icon') !== -1) fire('pet_rh_mine', {
          move: 'proud_pose',
          cooldown: 60000,
          gap: 1500
        });
      });
    } catch (e) {}
    // Сеть и возвращение в приложение
    window.addEventListener('offline', function () {
      fire('pet_rn_offline', {
        move: 'shiver',
        cooldown: 30000,
        gap: 0,
        prio: 3
      });
    });
    window.addEventListener('online', function () {
      fire('pet_rn_online', {
        move: 'cheer',
        cooldown: 30000,
        gap: 0,
        prio: 3
      });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) hiddenAt = now();else if (hiddenAt && now() - hiddenAt > 60000) setTimeout(function () {
        fire('pet_rn_back', {
          move: 'jump_joy',
          cooldown: 60000,
          gap: 0,
          prio: 3
        });
      }, 800);
    });
    // Праздники — один раз за запуск
    setTimeout(holidayGreeting, 9000);
  }
  function holidayGreeting() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    var key = null;
    if (m === 12 && day >= 25 || m === 1 && day <= 7) key = 'pet_hd_newyear';else if (m === 2 && day === 14) key = 'pet_hd_valentine';else if (m === 10 && day >= 29) key = 'pet_hd_halloween';else if (m === 3 && day === 8) key = 'pet_hd_march8';else if (m === 4 && day === 1) key = 'pet_hd_fools';else if (m === 9 && day === 1) key = 'pet_hd_school';
    if (key) fire(key, {
      move: key === 'pet_hd_halloween' ? 'shiver' : key === 'pet_hd_fools' ? 'magic_trick' : 'happy_dance',
      cooldown: 0,
      gap: 0
    });
  }

  // Фокус пульта: долго выбирает карточку; кнопки на странице фильма
  var BTN_KEYS = [['view--trailer', 'pet_rb_trailer', 'jump_joy'], ['view--torrent', 'pet_rb_torrent', 'sniff_around'], ['button--book', 'pet_rb_book', 'wave'], ['button--reaction', 'pet_rb_reaction', 'heart_burst'], ['button--like', 'pet_rb_reaction', 'heart_burst'], ['button--subscribe', 'pet_rb_subscribe', 'periscope'], ['button--options', 'pet_rb_options', 'double_tilt'], ['view--online', 'pet_rb_online', 'zoomies'], ['button--play', 'pet_rb_play', 'beg_or_cheer']];
  function watchFocus(tm) {
    var f = document.querySelector('.activity--active .selector.focus') || document.querySelector('.selector.focus');
    if (f !== lastFocusEl) {
      lastFocusEl = f;
      lastFocusAt = tm;
      if (f && f.classList && f.classList.contains('extensions__item') && uiMode === 'ext') {
        var nmEl = f.querySelector('.extensions__item-name');
        var nm = nmEl ? (nmEl.textContent || '').trim() : '';
        var ek = /pet/i.test(nm) ? 'pet_rx_me' : f.classList.contains('extensions__item--theme') ? 'pet_rx_theme' : f.classList.contains('extensions__item--screensaver') ? 'pet_rx_saver' : f.classList.contains('extensions__item--store') ? 'pet_rx_store' : f.classList.contains('extensions__item--recomend') ? 'pet_rx_rec' : 'pet_rx_item';
        var em = {
          pet_rx_me: 'heart_burst',
          pet_rx_theme: 'proud_pose',
          pet_rx_saver: 'nod_off',
          pet_rx_store: 'magic_trick',
          pet_rx_rec: 'head_tilt',
          pet_rx_item: 'sniff_around'
        }[ek];
        if (fireText(ek, nm, {
          move: em,
          chance: 0.55,
          cooldown: ek === 'pet_rx_item' ? 15000 : 60000,
          gap: 3500
        })) return;
      }
      if (f && f.classList && f.classList.contains('card')) {
        var fm = focused();
        if (fm && filmFree(actors[0]) && playFilm(fm.id, fm.el, {
          chance: 0.85,
          cooldown: 90000
        })) return;
      }
      if (f && f.classList && f.classList.contains('full-start__button')) {
        for (var i = 0; i < BTN_KEYS.length; i++) {
          if (f.classList.contains(BTN_KEYS[i][0])) {
            var mv = BTN_KEYS[i][2] === 'beg_or_cheer' ? actors[0] && isGrumpy(actors[0].pet) ? 'stomp' : 'cheer' : BTN_KEYS[i][2];
            fire(BTN_KEYS[i][1], {
              move: mv,
              chance: 0.6,
              cooldown: 120000,
              gap: 4000,
              perch: function perch() {
                return perchOn(f);
              }
            });
            break;
          }
        }
      }
      return;
    }
    // долго смотрит на одну карточку — питомец подходит посмотреть
    if (f && focusSaid !== f && tm - lastFocusAt > 7000 && f.classList && f.classList.contains('card')) {
      focusSaid = f;
      fire('pet_rc_long', {
        move: 'head_tilt',
        chance: 0.7,
        cooldown: 90000,
        perch: function perch() {
          return perchOn(f);
        }
      });
    }
  }

  // ---------- Образы фильмов ----------
  var filmSeen = {};
  var filmScript = null;
  var filmLast = 0;
  function filmGate(force) {
    var a = actors[0];
    if (!a) return null;
    if (force) return a;
    if (menuOpen || laserOn || uiMode || onLadder || !visible() || isSleeping()) return null;
    if (a.priority >= 3) return null;
    return a;
  }
  function startFilm(a, s) {
    if (!s) return false;
    var done = s.onDone;
    filmScript = s;
    s.onDone = function () {
      filmScript = null;
      if (done) done();
    };
    a._napping = false;
    a.run(s, 2);
    return true;
  }

  // o: { force, chance, cooldown, noPerch }
  function playFilm(id, el, o) {
    o = o || {};
    var a = filmGate(o.force);
    if (!a) return false;
    var tm = now();
    if (!o.force) {
      if (tm - (filmSeen[id] || 0) < (o.cooldown || 180000)) return false;
      if (!o.anyGap && tm - filmLast < 20000) return false;
      if (o.chance != null && !chance(o.chance)) return false;
    }
    filmSeen[id] = tm;
    filmLast = tm;
    return startFilm(a, build$2(a, id, el, o.noPerch));
  }

  // Узнал фильм — изображает его. Страница фильма: почти всегда (через ~1.5 с, даже если дремал).
  // Главная/каталог: раз в 4 с, если на экране есть знакомый фильм и питомец ничем важным не занят.
  var filmPageKey = null;
  var filmPageAt = 0;
  var filmScanAt = 0;
  var lastFilmCheck = 0;
  function filmFree(a) {
    // дремота и обычные дела (приоритет 0–1) можно прервать
    return a.priority <= 1 && !(a.script && a.script._fetch);
  }
  function watchFilms(tm) {
    var a = actors[0];
    if (!a) return;
    try {
      remember();
    } catch (e) {}
    // погода: настройки, обновление данных, эффекты на экране; «накачанность»
    try {
      var wst = settings();
      configure(wst.weather, wst.weatherCity);
      update();
      var ww = current();
      render(document.querySelector('.lpet-fx-layer'), ww && ww.kind, !!ww && visible() && !menuOpen && !uiMode && !playerOpen());
      for (var ai2 = 0; ai2 < actors.length; ai2++) {
        var nb = buffOf(actors[ai2].pet);
        if (actors[ai2].buff !== nb) {
          actors[ai2].buff = nb;
          actors[ai2].dirty = true;
        }
      }
    } catch (e) {}
    // прерванный поход «за кнопкой» — питомец остался за краем экрана
    if ((a.alpha < 0.05 || a.x < -10 || a.x > viewport().w + 10) && !(a.script && a.script._fetch)) {
      a.alpha = 1;
      a.x = clamp(a.x, 40, viewport().w - 40);
      a.anchor = null;
      a.run([{
        jump: function jump(b) {
          return floorTarget(b.x, b);
        }
      }], 3);
    }
    var fp = fullPage();
    if (fp) {
      if (fp.key !== filmPageKey) {
        filmPageKey = fp.key;
        filmPageAt = fp.id ? tm : 0;
      } else if (filmPageAt && tm - filmPageAt > 1500) {
        if (tm - filmPageAt > 25000) filmPageAt = 0;else if (a.priority < 3 && playFilm(fp.id, fp.el, {
          cooldown: 20000,
          anyGap: true,
          wake: true
        })) filmPageAt = 0;
      }
      return;
    }
    filmPageKey = null;
    if (tm - filmScanAt < 4000) return;
    filmScanAt = tm;
    if (!filmFree(a)) return;
    var list = scan().filter(function (x) {
      return tm - (filmSeen[x.id] || 0) > 180000;
    });
    if (list.length && chance(a._napping ? 0.25 : 0.45)) {
      var it = pick(list);
      playFilm(it.id, it.el, {
        cooldown: 180000
      });
    }
  }

  // прерванный в воздухе образ (паутина, полёт) — спуститься
  function watchFilmAir(a) {
    if (!filmScript || a.script === filmScript) return;
    filmScript = null;
    clearLines();
    if (a.priority >= 3 || a.anchor || onLadder) return;
    if (a.y < floorY() - 8) a.run([{
      anim: 'crouch',
      dur: 100
    }, {
      jump: function jump(b) {
        return floorTarget(b.x, b);
      }
    }], 3);
  }
  function filmsHere() {
    return recognised();
  }
  function filmIds() {
    return ids();
  }
  function runFilm(id) {
    var a = actors[0];
    if (!a) return false;
    var seen = scan().filter(function (x) {
      return x.id === id;
    })[0];
    return startFilm(a, build$2(a, id, seen ? seen.el : null));
  }
  function testStar() {
    var a = actors[0];
    return !!a && startFilm(a, buildStar(a, popularRow()));
  }
  function testCritic() {
    var a = actors[0];
    var c = critic();
    return !!(a && c) && startFilm(a, buildCritic(a, c));
  }
  function testSpree() {
    var a = actors[0];
    return !!a && startFilm(a, buildSpree(a, touchList()));
  }

  // ---------- Погода и тренировки ----------
  var wxLast = 0;
  var wxFirst = true;
  var trainLast = 0;
  var flexLast = 0;
  function weatherText() {
    return describe();
  }
  function weatherNow() {
    return current();
  }
  function testWeather(kind) {
    var a = actors[0];
    force(kind);
    if (!a) return false;
    var s = scene(a, kind);
    if (!s) return false;
    wxLast = now();
    a._napping = false;
    a.run(s, 2);
    return true;
  }
  function runWeather() {
    var a = actors[0];
    if (!a || !current()) return false;
    var s = scene(a);
    if (!s) return false;
    wxLast = now();
    a._napping = false;
    a.run(s, 2);
    return true;
  }
  function runTraining(kind) {
    var a = actors[0];
    if (!a) return false;
    var s = build(a, kind);
    if (!s) return false;
    trainLast = now();
    a._napping = false;
    a.run(s, 2);
    return true;
  }
  function runFetch(kind) {
    var a = actors[0];
    if (!a) return false;
    var s = build$1(a, kind);
    if (!s) return false;
    a._napping = false;
    a.run(s, 2);
    return true;
  }
  function fetchCounts() {
    return counts$1();
  }
  function registerFilms() {
    // реакция на погоду за окном (раз в ~4 минуты; первый раз — скоро после запуска)
    registerBehavior('weather', {
      weight: function weight(c) {
        var w = current();
        if (!w || c.sleepy > 85) return 0;
        if (wxFirst) return 40;
        return now() - wxLast > 240000 ? 10 : 0;
      },
      build: function build(a) {
        wxFirst = false;
        wxLast = now();
        return scene(a);
      }
    });
    // сам тренируется (без указки — вполсилы), если бодрый
    registerBehavior('train', {
      weight: function weight(c) {
        if (c.sleepy > 60 || now() - trainLast < 600000) return 0;
        return 3 + (c.traits.playful || 0) * 3;
      },
      build: function build$1(a) {
        if (!canTrain(a.pet).ok || a.pet.energy < 55) return null;
        trainLast = now();
        return build(a, null, true);
      }
    });
    // сильный питомец любит показать мускулы
    registerBehavior('flex', {
      weight: function weight(c) {
        return now() - flexLast > 300000 && fitness(c.pet).level >= 2 ? 2 + fitness(c.pet).level : 0;
      },
      build: function build(a) {
        flexLast = now();
        return flex();
      }
    });

    // «Принеси!» — убегает за кнопкой из другого меню и приносит её
    registerBehavior('fetch', {
      weight: function weight(c) {
        if (c.sleepy > 80 || now() - (filmSeen._fetch || 0) < 50000 || !visible()) return 0;
        return 9 + (c.traits.playful || 0) * 3 + (c.traits.affection || 0) * 3 + (c.traits.mischief || 0) * 2;
      },
      build: function build(a) {
        filmSeen._fetch = now();
        return build$1(a);
      }
    });
    // узнал известный фильм на экране — изображает его
    registerBehavior('films', {
      weight: function weight(c) {
        if (c.sleepy > 85 || now() - filmLast < 20000) return 0;
        var list = scan().filter(function (x) {
          return now() - (filmSeen[x.id] || 0) > 180000;
        });
        if (list.length) return 0;
        return popularRow() && now() - (filmSeen._star || 0) > 240000 ? 5 : 0;
      },
      build: function build(a) {
        var list = scan().filter(function (x) {
          return now() - (filmSeen[x.id] || 0) > 180000;
        });
        filmLast = now();
        if (!list.length) {
          filmSeen._star = now();
          return buildStar(a, popularRow());
        }
        var full = list.filter(function (x) {
          return x.full;
        });
        var it = full.length ? full[0] : pick(list);
        filmSeen[it.id] = now();
        var s = build$2(a, it.id, it.el);
        filmScript = s;
        var done = s.onDone;
        s.onDone = function () {
          filmScript = null;
          if (done) done();
        };
        return s;
      }
    });
    // кинокритик: оценивает рейтинг карточки
    registerBehavior('critic', {
      weight: function weight(c) {
        if (c.sleepy > 80 || now() - (filmSeen._critic || 0) < 120000) return 0;
        return critic() ? 4 + (c.traits.curious || 0) * 2 : 0;
      },
      build: function build(a) {
        var cr = critic();
        if (!cr) return null;
        filmSeen._critic = now();
        return buildCritic(a, cr);
      }
    });
    // трогает всё подряд: обходит несколько объектов на экране и тычет в каждый лапой
    registerBehavior('spree', {
      weight: function weight(c) {
        if (c.sleepy > 80 || now() - (filmSeen._spree || 0) < 60000) return 0;
        return 6 + (c.traits.mischief || 0) * 3 + (c.traits.playful || 0) * 2 + (c.traits.curious || 0) * 2;
      },
      build: function build(a) {
        filmSeen._spree = now();
        return buildSpree(a, touchList());
      }
    });
  }

  // Самостоятельные «номера» из библиотеки движений
  function runMove(id, onDoneCb) {
    var a = actors[0];
    if (!a || !has(id)) return false;
    var ms = build$4(a, id);
    if (onDoneCb) ms.onDone = onDoneCb;
    a.run(ms, 2);
    return true;
  }
  function moveCount() {
    return count$2();
  }

  // Поведение «номер»: питомец сам исполняет одно из 100 движений, по характеру и настроению
  function registerMoves() {
    // 520 взаимодействий с объектами на экране (объект × действие), выбор случайный по характеру
    registerBehavior('interact', {
      weight: function weight(c) {
        if (c.sleepy > 85) return 0;
        return 10 + (c.traits.curious || 0) * 4 + (c.traits.mischief || 0) * 3;
      },
      build: function build(a, c) {
        return build$3(a, c);
      }
    });
    registerBehavior('move', {
      weight: function weight(c) {
        if (c.sleepy > 80) return 1;
        return 7 + (c.e.playful || 0) * 0.05 + (c.traits.playful || 0) * 3;
      },
      build: function build(a, c) {
        c.grumpy = isGrumpy(a.pet);
        var id = pickFor(c);
        var s = build$4(a, id);
        if (!s) return null;
        s.push({
          anim: 'sit',
          dur: 600
        });
        return s;
      }
    });
  }

  // ---------- Боковое меню Lampa: питомец лезет по пунктам, как по лестнице ----------
  // Lampa ставит body.menu--open, когда выезжает левое меню. Питомец только рисуется поверх
  // (его слой выше меню) и не трогает пункты: навигация пульта работает как обычно.
  var sideOpen = false;
  var sideOpenedAt = 0;
  var ladderAt = 0;
  var onLadder = false;
  var sideTried = false;
  function menuRungs() {
    var els = document.querySelectorAll('.wrap__left .menu .menu__item');
    var vh = window.innerHeight;
    var list = [];
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.width < 30 || r.height < 10 || r.top < vh * 0.06 || r.bottom > vh - 4) continue;
      list.push({
        el: els[i],
        top: r.top,
        right: r.right,
        left: r.left
      });
    }
    list.sort(function (x, y) {
      return y.top - x.top;
    }); // снизу вверх
    return list;
  }
  function rungX(b, rg) {
    var r = rg.el.getBoundingClientRect();
    // справа на пункте, чтобы не закрывать название
    return Math.max(r.left + 30 * b.ps / 4, r.right - 16 * b.ps);
  }
  function watchSideMenu(a, t) {
    var open = document.body.classList.contains('menu--open');
    if (open !== sideOpen) {
      sideOpen = open;
      sideOpenedAt = t;
      sideTried = false;
      if (!open && onLadder) climbDown(a);
    }
    // меню выехало (анимация ~0.3 с) — лезем, не чаще раза в 40 с
    if (sideOpen && !onLadder && !sideTried && t - sideOpenedAt > 450 && t - ladderAt > 40000) {
      sideTried = true;
      if (a.priority >= 3 || isSleeping() || isSulking() || laserOn || uiMode) return;
      if (!chance(isGrumpy(a.pet) ? 0.6 : 0.85)) {
        ladderAt = t;
        return;
      }
      ladderAt = t;
      climbLadder(a);
    }
  }
  function climbLadder(a) {
    var rungs = menuRungs();
    if (rungs.length < 3) return;
    // лезет до пункта в фокусе (или до самого верха, если фокус ниже середины)
    var focusIdx = -1;
    for (var i = 0; i < rungs.length; i++) if (rungs[i].el.classList.contains('focus')) focusIdx = i;
    var topIdx = rungs.length - 1;
    if (focusIdx > 1 && chance(0.5)) topIdx = focusIdx;
    onLadder = true;
    var first = rungs[0];
    var s = [{
      call: function call(b) {
        b.anchor = null;
        b.clip = null;
        b.facing = -1;
      }
    }, {
      anim: 'crouch',
      dur: 160
    }, {
      jump: function jump(b) {
        var r = first.el.getBoundingClientRect();
        return {
          x: rungX(b, first),
          y: r.top
        };
      }
    }];
    for (var k = 1; k <= topIdx; k++) s.push(climbRung(rungs[k], k));
    s.push({
      call: function call(b) {
        var r = rungs[topIdx].el.getBoundingClientRect();
        b.y = r.top;
        b.landT = Date.now();
      }
    });
    var grumpy = isGrumpy(a.pet);
    s.push(say(t(grumpy ? 'pet_lad_top_g' : pick(['pet_lad_top1', 'pet_lad_top2', 'pet_lad_top3'])), 2400));
    var mv = grumpy ? pick(['proud_pose', 'judge_you', 'stomp']) : pick(['victory', 'proud_pose', 'cheer', 'wave', 'periscope']);
    var steps = build$4(a, mv);
    if (steps) s = s.concat(steps);
    s.push({
      anim: 'sit',
      dur: 1500
    });
    // сидит наверху, пока меню открыто (до 25 с), потом спускается
    s.push({
      until: function until(b) {
        b.setAnim('sit', true);
        var r = rungs[topIdx].el.getBoundingClientRect();
        if (r.width) b.y = r.top;
        return !sideOpen;
      },
      max: 25000
    });
    s.onDone = function () {
      if (onLadder) climbDown(a);
    };
    a.run(s, 3);
  }

  // Одна ступенька: встаёт на задние лапы и подтягивается к следующему пункту
  function climbRung(rg, k) {
    var dur = 420;
    return {
      anim: 'scratch',
      dur: dur,
      tick: function tick(b, ms) {
        if (!b._rung || b._rung.k !== k || ms < 20) b._rung = {
          k: k,
          y0: b.y,
          x0: b.x
        };
        var r = rg.el.getBoundingClientRect();
        var p = Math.min(1, ms / dur);
        // подтягивание: медленно в начале, рывок в конце
        var e = p < 0.6 ? p * 0.5 : 0.3 + (p - 0.6) * 1.75;
        b.y = b._rung.y0 + (r.top - b._rung.y0) * Math.min(1, e);
        b.x = b._rung.x0 + (rungX(b, rg) - b._rung.x0) * p;
        b.ox = Math.sin(ms / 55) * 1.5;
        b.sy = 1 + Math.sin(p * Math.PI) * 0.1;
        b.sx = 2 - b.sy;
        if (p >= 1) {
          b.ox = 0;
          b.sx = 1;
          b.sy = 1;
          b.landT = Date.now();
        }
        b.dirty = true;
      }
    };
  }
  function climbDown(a) {
    onLadder = false;
    if (!a) return;
    a.ox = 0;
    a.sx = 1;
    a.sy = 1;
    var s = [{
      anim: 'crouch',
      dur: 120
    }, say(t(isGrumpy(a.pet) ? 'pet_lad_down_g' : 'pet_lad_down'), 1400), {
      jump: function jump(b) {
        return floorTarget(b.x + 60 * b.ps / 4, b);
      }
    }];
    a.run(s, 2);
  }
  function runInteraction(targetId, actionId, onDoneCb) {
    var a = actors[0];
    if (!a) return false;
    var s = build$3(a, context(a), targetId, actionId);
    if (!s) return false;
    if (onDoneCb) s.onDone = onDoneCb;
    a.run(s, 2);
    return s._ia;
  }
  function interactionCount() {
    return count$1();
  }
  function interactionsHere() {
    return available().map(function (x) {
      return x.t.id + ':' + x.list.length;
    });
  }

  // ---------- Мышь и сенсор: взять, держать, швырнуть ----------
  // Только на устройствах с мышью/сенсором (не ТВ). Зажал питомца и потянул (или подержал 0.3 с) —
  // он в руке: болтает лапами, злится, вырывается. Отпустил с размаху — летит, отскакивает от краёв.

  var flying = false;
  var held = null;
  var throwLog = [];
  function touchCapable() {
    try {
      if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return true;
      if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) return true;
    } catch (e) {}
    return !isTV();
  }

  // Полёт с гравитацией: vx, vy — пикселей за мс
  function flightStep(vx, vy, spin) {
    return {
      until: function until(b) {
        var tt = b.stepT;
        if (!b._fl) b._fl = {
          vx: vx * b.ps / 4,
          vy: vy * b.ps / 4,
          last: tt,
          bounces: 0
        };
        var f = b._fl;
        var dt = Math.min(48, Math.max(1, tt - f.last));
        f.last = tt;
        flying = true;
        b.anchor = null;
        var vw = viewport().w;
        var floor = floorY();
        f.vy += 0.0032 * dt;
        b.x += f.vx * dt;
        b.y += f.vy * dt;
        var m = 14 * b.ps / 4;
        if (b.x < m) {
          b.x = m;
          f.vx = Math.abs(f.vx) * 0.6;
          bonk(b, f);
        }
        if (b.x > vw - m) {
          b.x = vw - m;
          f.vx = -Math.abs(f.vx) * 0.6;
          bonk(b, f);
        }
        if (b.y < 40 * b.ps / 4) {
          b.y = 40 * b.ps / 4;
          f.vy = Math.abs(f.vy) * 0.5;
          bonk(b, f);
        }
        b.setAnim(Math.abs(f.vx) + Math.abs(f.vy) > 0.5 ? 'fall' : 'jump', true);
        b.rot = spin ? (b.rot + f.vx * dt * 1.6) % 360 : clamp(f.vx * 30, -40, 40);
        // приземление: на постер/кнопку по пути вниз или на пол
        if (f.vy > 0 && homeOn()) {
          var py = b.y - f.vy * dt;
          var sc = scan$1();
          var all = sc.cards.concat(sc.buttons || []);
          for (var i = 0; i < all.length; i++) {
            var r = all[i].rect;
            if (all[i].focus || !r) continue;
            if (py <= r.top && b.y >= r.top && b.x > r.left + 6 && b.x < r.right - 6 && r.top > 60) {
              b.y = r.top;
              b.anchor = {
                el: all[i].view || all[i].el,
                kind: 'card',
                dx: b.x - r.left,
                dy: 0
              };
              return land(b, f);
            }
          }
        }
        if (b.y >= floor) {
          b.y = floor;
          return land(b, f);
        }
        b.dirty = true;
        return false;
      },
      max: 8000
    };
  }
  function bonk(b, f) {
    f.bounces++;
    pop('star', b.headX(), b.headY() - 4, {
      life: 700
    });
    if (f.bounces === 1) world.sound(b.pet.species === 'cat' ? 'hiss' : 'bark', b);
  }
  function land(b, f) {
    b._impact = Math.abs(f.vy) + Math.abs(f.vx) * 0.5;
    b._fl = null;
    b.rot = 0;
    b.landT = Date.now();
    flying = false;
    burst('dust', b.x, b.y - 2, 3, {
      spread: 14,
      life: 700
    });
    b.dirty = true;
    return true;
  }
  function shakeImpulse(a, d) {
    if (a._fl) {
      a._fl.vx += rand(-1, 1) * Math.min(1.6, d / 25);
      a._fl.vy -= Math.min(1.4, d / 30);
    }
  }
  function grabLine(a) {
    var g = isGrumpy(a.pet);
    return t(pick(g ? ['pet_grab_g1', 'pet_grab_g2', 'pet_grab_g3', 'pet_grab_g4'] : ['pet_grab1', 'pet_grab2', 'pet_grab3', 'pet_grab4', 'pet_grab5']));
  }
  function startHold(a, px, py) {
    var r = a.el.getBoundingClientRect();
    held = {
      a: a,
      px: px,
      py: py,
      hang: Math.max(20, r.height * 0.7),
      t0: now(),
      samples: [[now(), px, py]],
      lastLine: 0,
      tries: 0
    };
    a._napping = false;
    a.el.classList.add('lpet-actor--held');
    emote && emote(a.pet, {
      surprise: 20,
      anger: 8
    });
    a.run([{
      until: holdTick,
      max: 600000
    }], 8);
    label(t(isGrumpy(a.pet) ? 'pet_grab_start_g' : 'pet_grab_start'), a.headX(), a.headY() - 30, 1600);
  }
  function holdTick(b) {
    var tt = now();
    var h = held;
    if (!h || h.a !== b) return true;
    b.anchor = null;
    b.clip = null;
    var hx = h.px;
    var hy = h.py + h.hang;
    // висит за шкирку: тело догоняет руку с запаздыванием, раскачивается
    b.x += (hx - b.x) * 0.45;
    b.y += (hy - b.y) * 0.45;
    var swing = clamp((hx - b.x) * 0.9, -35, 35);
    var held_ms = now() - h.t0;
    var angry = held_ms > 900;
    b.setAnim(held_ms < 900 ? 'scared' : Math.floor(tt / 700) % 2 ? 'angry' : b.pet.species === 'cat' ? 'hiss' : 'bark', true);
    b.rot = swing + Math.sin(tt / 70) * (angry ? 9 : 4);
    b.ox = Math.sin(tt / 45) * (angry ? 2.5 : 1);
    if (angry && (!b._ga || tt - b._ga > 900 || tt < b._ga)) {
      b._ga = tt;
      pop('anger', b.headX() + rand(-8, 8), b.headY() - 8, {
        life: 800
      });
    }
    if (now() - h.lastLine > 2600) {
      h.lastLine = now();
      label(grabLine(b), b.headX(), b.headY() - 30, 2000);
      emote && emote(b.pet, {
        anger: 6
      });
    }
    // пытается вырваться: после 3 с — рывки, иногда выскальзывает
    if (held_ms > 3000 + h.tries * 1800) {
      h.tries++;
      burst('sweat', b.headX(), b.headY() - 6, 2, {
        spread: 12,
        life: 700
      });
      if (chance(isGrumpy(b.pet) ? 0.45 : 0.3)) {
        endHold(rand(-0.6, 0.6), -0.4, true);
        return true;
      }
      label(t('pet_grab_try'), b.headX(), b.headY() - 30, 1400);
    }
    b.dirty = true;
    return false;
  }
  function endHold(vx, vy, escaped) {
    var h = held;
    held = null;
    if (!h) return;
    var a = h.a;
    a.el.classList.remove('lpet-actor--held');
    a.ox = 0;
    var speed = Math.sqrt(vx * vx + vy * vy);
    var g = isGrumpy(a.pet);
    var s = [flightStep(vx, vy, speed > 1.2)];
    s.push({
      call: function call(b) {
        var hard = (b._impact || 0) > 1.6 || speed > 1.6;
        b._hard = hard;
        if (escaped) {
          label(t(g ? 'pet_grab_free_g' : 'pet_grab_free'), b.headX(), b.headY() - 30, 2000);
          return;
        }
        if (hard) {
          var tm = now();
          throwLog.push(tm);
          while (throwLog.length && tm - throwLog[0] > 120000) throwLog.shift();
          emote && emote(b.pet, {
            anger: 25,
            resentment: 15,
            fear: 10,
            mood: -3
          });
        }
      }
    });
    s.push({
      call: function call(b) {
        var hard = b._hard;
        var steps;
        if (escaped) steps = [{
          anim: 'run',
          dur: 10
        }].concat(build$4(b, 'shake_off') || []);else if (hard) {
          steps = [{
            anim: 'fall',
            dur: 1100,
            tick: function tick(bb, tt) {
              if (!bb._st || tt - bb._st > 380 || tt < bb._st) {
                bb._st = tt;
                pop('star', bb.headX() + rand(-10, 10), bb.headY() - 8, {
                  life: 900
                });
              }
            }
          }, say(t(pick(g ? ['pet_throw_g1', 'pet_throw_g2'] : ['pet_throw1', 'pet_throw2', 'pet_throw3'])), 2400)];
          steps = steps.concat(build$4(b, g ? 'tantrum' : 'stomp') || []);
          if (throwLog.length >= 3) {
            throwLog = [];
            steps.push({
              call: function call(bb) {
                startSulk((g ? 4 : 2.5) * 60000);
                label(t('pet_sulk_start'), bb.headX(), bb.headY() - 30, 2600);
              }
            });
            steps = steps.concat(sulkScript(b));
          }
        } else {
          steps = [say(t(g ? 'pet_drop_g' : pick(['pet_drop1', 'pet_drop2'])), 2000)].concat(build$4(b, g ? 'grumble' : 'shake_off') || []);
        }
        // call-шаг после себя делает nextStep — первый шаг нового сценария пустой
        steps.unshift({
          call: function call() {}
        });
        b.run(steps, 3);
      }
    });
    a.run(s, 7);
  }
  var suppressClickUntil = 0;
  function bindGrab() {
    if (!touchCapable() || !layer) return;
    var down = null;
    function pos(e) {
      var p = e.touches && e.touches.length ? e.touches[0] : e.changedTouches && e.changedTouches.length ? e.changedTouches[0] : e;
      return {
        x: p.clientX,
        y: p.clientY
      };
    }
    function actorAt(target) {
      for (var i = 0; i < actors.length; i++) if (actors[i].el.contains(target) && !actors[i].hidden) return actors[i];
      return null;
    }
    function onDown(e) {
      if (!settings().pointer) return;
      var a = actorAt(e.target);
      if (!a || laserOn || peekOn) return;
      var p = pos(e);
      down = {
        a: a,
        x: p.x,
        y: p.y,
        t: now(),
        timer: setTimeout(function () {
          if (down && !held) startHold(down.a, down.x, down.y);
        }, 320)
      };
      e.stopPropagation();
      if (e.type === 'mousedown') e.preventDefault();
    }
    function onMove(e) {
      if (!down) return;
      var p = pos(e);
      if (!held && Math.abs(p.x - down.x) + Math.abs(p.y - down.y) > 10) startHold(down.a, p.x, p.y);
      if (held) {
        held.px = p.x;
        held.py = p.y;
        held.samples.push([now(), p.x, p.y]);
        if (held.samples.length > 8) held.samples.shift();
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
      }
    }
    function onUp(e) {
      if (!down) return;
      clearTimeout(down.timer);
      down = null;
      if (!held) return;
      suppressClickUntil = now() + 500;
      var sm = held.samples;
      var vx = 0;
      var vy = 0;
      if (sm.length > 1) {
        var a0 = sm[0];
        var a1 = sm[sm.length - 1];
        var dt = Math.max(16, a1[0] - a0[0]);
        if (now() - a1[0] < 120) {
          vx = (a1[1] - a0[1]) / dt;
          vy = (a1[2] - a0[2]) / dt;
        }
      }
      vx = clamp(vx, -3.2, 3.2);
      vy = clamp(vy, -3.2, 3.2);
      endHold(vx * 4 / (held.a.ps || 4), vy * 4 / (held.a.ps || 4), false);
      if (e.cancelable) e.preventDefault();
    }
    var opt = {
      passive: false,
      capture: true
    };
    layer.addEventListener('touchstart', onDown, opt);
    layer.addEventListener('mousedown', onDown, true);
    window.addEventListener('touchmove', onMove, opt);
    window.addEventListener('mousemove', onMove, true);
    window.addEventListener('touchend', onUp, opt);
    window.addEventListener('touchcancel', onUp, opt);
    window.addEventListener('mouseup', onUp, true);
    // клик после броска — не «гладить»
    layer.addEventListener('click', function (e) {
      if (now() < suppressClickUntil) e.stopPropagation();
    }, true);
  }

  // ---------- Для секретного меню (тест) ----------
  function moveIds() {
    return MOVES.map(function (m) {
      return m[0];
    });
  }
  function behaviorIds() {
    return Object.keys(BEHAVIORS);
  }
  function interactionIds() {
    return {
      targets: TARGETS.map(function (x) {
        return x.id;
      }),
      actions: ACTIONS.map(function (x) {
        return x.id;
      })
    };
  }
  function testThrow() {
    var a = actors[0];
    if (!a) return;
    a.run([flightStep(rand(-1.6, 1.6), -1.6, true)], 7);
    endHoldDummy(a);
  }
  function endHoldDummy(a) {
    held = {
      a: a,
      px: a.x,
      py: a.y,
      hang: 0,
      t0: now(),
      samples: [],
      lastLine: 0,
      tries: 0
    };
    endHold(rand(-1.8, 1.8), -1.8, false);
  }
  function testHold(ms) {
    var a = actors[0];
    if (!a) return;
    startHold(a, a.x, a.y - 60);
    var t0 = now();
    var iv = setInterval(function () {
      if (!held) return clearInterval(iv);
      held.px = a.x + Math.sin((now() - t0) / 300) * 40;
      if (now() - t0 > (ms || 4000)) {
        clearInterval(iv);
        endHold(rand(-1.5, 1.5), -1.2, false);
      }
    }, 50);
  }
  function testLadder() {
    ladderAt = 0;
    sideTried = false;
    try {
      Lampa.Controller.toggle('menu');
    } catch (e) {}
  }
  function testLaser() {
    var a = actors[0];
    if (!a) return false;
    if (!suppress.player) return false;
    laserAt(Math.random());
    return true;
  }

  var world$1 = /*#__PURE__*/Object.freeze({
    __proto__: null,
    actorsList: actorsList,
    applyVisibility: applyVisibility,
    behaviorIds: behaviorIds,
    feedScene: feedScene,
    fetchCounts: fetchCounts,
    filmIds: filmIds,
    filmsHere: filmsHere,
    forceSocial: forceSocial,
    genreReaction: genreReaction,
    growScene: growScene,
    init: init,
    interactionCount: interactionCount,
    interactionIds: interactionIds,
    interactionsHere: interactionsHere,
    isMenuOpen: isMenuOpen,
    isSulking: isSulking,
    mainActor: mainActor,
    menuEvent: menuEvent,
    menuMode: menuMode,
    moveCount: moveCount,
    moveIds: moveIds,
    onShake: onShake,
    petActor: petActor,
    playWithToy: playWithToy,
    ps: ps,
    randomEvent: randomEvent,
    react: react,
    respawn: respawn,
    returnItems: returnItems,
    returnOne: returnOne,
    runBehavior: runBehavior,
    runFetch: runFetch,
    runFilm: runFilm,
    runInteraction: runInteraction,
    runMove: runMove,
    runTraining: runTraining,
    runWeather: runWeather,
    sectionEnter: sectionEnter,
    setSuppressed: setSuppressed,
    setTrailerMode: setTrailerMode,
    stashCount: stashCount,
    stashList: stashList,
    stashPreview: stashPreview,
    testCritic: testCritic,
    testHold: testHold,
    testLadder: testLadder,
    testLaser: testLaser,
    testSpree: testSpree,
    testStar: testStar,
    testThrow: testThrow,
    testWeather: testWeather,
    treatDef: treat,
    userActivity: userActivity,
    visible: visible,
    weatherNow: weatherNow,
    weatherText: weatherText
  });

  // Подарки питомцев.
  //
  // Два режима:
  // 1) Сервер подарков (рекомендуется). Адрес задаётся в настройках. Питомец загружается на сервер,
  //    получатель вводит короткий код (6 символов), сервер выдаёт питомца ОДИН раз (атомарно).
  //    Отправитель может отозвать неполученный подарок — питомец вернётся. Эталонный сервер: /server.
  // 2) Офлайн-код (без сервера). Питомец кодируется в строку с контрольной суммой.
  //    Ограничение (честно показывается пользователю): без сервера нельзя гарантировать
  //    одноразовость — тот же код можно ввести на нескольких устройствах. На одном устройстве
  //    повторное получение блокируется. Питомец у отправителя удаляется сразу.
  //
  // Подарок содержит «гены» (seed), имя, вид, прогресс (просмотры, уровень, опыт, стадию).
  // Предметы гардероба остаются у отправителя (это коллекция аккаунта, а не питомца).

  var PREFIX = 'LP1';

  // ---------- Сериализация ----------

  function petPayload(p) {
    return {
      v: 1,
      gid: uid('g'),
      seed: p.seed,
      sp: p.species,
      n: p.name,
      vw: p.views,
      lv: p.level,
      xp: p.xp,
      st: p.stage,
      b: p.bornAt,
      gv: p.genreViews || {},
      sx: p.special || undefined
    };
  }
  function petFromPayload(d) {
    if (!d || typeof d.seed !== 'number' || d.sp !== 'cat' && d.sp !== 'dog') return null;
    var p;
    if (d.sx) {
      // особый питомец (Миша и т.п.): внешность задана вручную
      if (!SPECIALS[d.sx]) return null;
      p = createSpecial(d.sx, String(d.n || '').slice(0, 18) || undefined);
      p.seed = d.seed >>> 0;
    } else {
      p = createPet({
        seed: d.seed,
        species: d.sp,
        origin: 'gift',
        name: String(d.n || '').slice(0, 18) || undefined
      });
      // Внешность обязана совпасть с отправленной: проверяем детерминированную генерацию
      var g = genesFromSeed(d.seed, d.sp);
      if (g.breed !== p.breed) return null;
    }
    p.views = Math.max(0, d.vw | 0);
    p.level = Math.max(1, d.lv | 0);
    p.xp = Math.max(0, d.xp | 0);
    p.stage = Math.max(0, Math.min(2, d.st | 0));
    p.bornAt = typeof d.b === 'number' && d.b < now() ? d.b : now();
    p.genreViews = d.gv && typeof d.gv === 'object' ? d.gv : {};
    p.history.push({
      ts: now(),
      type: 'gift_in'
    });
    return p;
  }
  function b64encode(str) {
    var utf8 = unescape(encodeURIComponent(str));
    return btoa(utf8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64decode(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return decodeURIComponent(escape(atob(s)));
  }
  function encodeOffline(p) {
    var payload = petPayload(p);
    var json = JSON.stringify(payload);
    var body = b64encode(json);
    var sum = (hash32(body) % 1679616).toString(36); // 4 символа base36
    while (sum.length < 4) sum = '0' + sum;
    return {
      code: PREFIX + '-' + body + '-' + sum,
      gid: payload.gid
    };
  }
  function decodeOffline(code) {
    code = String(code || '').replace(/\s+/g, '');
    var parts = code.split('-');
    if (parts.length < 3 || parts[0] !== PREFIX) return {
      error: 'format'
    };
    var sum = parts[parts.length - 1];
    var body = parts.slice(1, parts.length - 1).join('-');
    var expect = (hash32(body) % 1679616).toString(36);
    while (expect.length < 4) expect = '0' + expect;
    if (expect !== sum) return {
      error: 'checksum'
    };
    try {
      var d = JSON.parse(b64decode(body));
      return {
        data: d
      };
    } catch (e) {
      return {
        error: 'format'
      };
    }
  }

  // ---------- Офлайн ----------

  function giftOffline(petId) {
    var S = get();
    var p = pet(petId);
    if (!p || S.pets.length <= 1) return {
      error: 'last'
    };
    var enc = encodeOffline(p);
    var removed = removePet(petId);
    if (!removed) return {
      error: 'last'
    };
    S.gifts.sent.unshift({
      ts: now(),
      mode: 'offline',
      name: p.name,
      breed: p.breed,
      code: enc.code,
      gid: enc.gid
    });
    if (S.gifts.sent.length > 30) S.gifts.sent.length = 30;
    S.stats.giftsSent++;
    checkAchievements();
    save(true);
    return {
      code: enc.code
    };
  }
  function receiveOffline(code) {
    var S = get();
    var dec = decodeOffline(code);
    if (dec.error) return dec;
    var d = dec.data;
    for (var i = 0; i < S.gifts.received.length; i++) if (S.gifts.received[i].gid === d.gid) return {
      error: 'used'
    };
    for (i = 0; i < S.gifts.sent.length; i++) if (S.gifts.sent[i].gid === d.gid) return {
      error: 'own'
    };
    if (S.pets.length >= 12) return {
      error: 'full'
    };
    var p = petFromPayload(d);
    if (!p) return {
      error: 'format'
    };
    addPet(p);
    S.gifts.received.unshift({
      ts: now(),
      mode: 'offline',
      name: p.name,
      breed: p.breed,
      gid: d.gid
    });
    S.stats.giftsReceived++;
    checkAchievements();
    save(true);
    return {
      pet: p
    };
  }

  // ---------- Подарочные коды особых питомцев ----------
  // Код работает без сервера: он не «передаёт» чужого питомца, а открывает особого питомца,
  // внешность которого встроена в плагин. На одном устройстве код срабатывает один раз.
  var SPECIAL_CODES = {
    MISHA: 'misha',
    'МИША': 'misha',
    'МІША': 'misha',
    LPMISHA: 'misha',
    MISHAGIFT: 'misha'
  };
  function specialCodeId(code) {
    var c = String(code || '').toUpperCase();
    // кириллица → латиница (на ТВ-клавиатуре легко смешать раскладки), лишние знаки убираем
    var tr = {
      'М': 'M',
      'И': 'I',
      'І': 'I',
      'Ї': 'I',
      'Ш': 'SH',
      'А': 'A',
      'Х': 'X',
      'К': 'K',
      'С': 'C',
      'Е': 'E'
    };
    c = c.replace(/[МИІЇШАХКСЕ]/g, function (ch) {
      return tr[ch];
    }).replace(/[^A-Z0-9]/g, '');
    if (SPECIAL_CODES[c]) return SPECIAL_CODES[c];
    if (c.indexOf('MISHA') !== -1 || c.indexOf('MISCHA') !== -1) return 'misha';
    return null;
  }
  function redeemSpecial(code, name) {
    var id = specialCodeId(code);
    if (!id) return null;
    var S = get();
    var gid = 'special_' + id;
    for (var i = 0; i < S.gifts.received.length; i++) if (S.gifts.received[i].gid === gid) return {
      error: 'used'
    };
    for (i = 0; i < S.pets.length; i++) if (S.pets[i].special === id) return {
      error: 'used'
    };
    if (S.pets.length >= 12) return {
      error: 'full'
    };
    var p = createSpecial(id, name);
    if (!p) return {
      error: 'format'
    };
    p.history.push({
      ts: now(),
      type: 'gift_in'
    });
    addPet(p);
    S.gifts.received.unshift({
      ts: now(),
      mode: 'code',
      name: p.name,
      breed: p.breed,
      gid: gid
    });
    S.stats.giftsReceived++;
    checkAchievements();
    save(true);
    return {
      pet: p,
      special: id
    };
  }

  // ---------- Сервер ----------

  function base() {
    var b = String(settings().giftServer || '').trim().replace(/\/+$/, '');
    return /^https?:\/\//i.test(b) ? b : '';
  }
  function serverEnabled() {
    return !!base();
  }
  function request(method, path, body, ok, fail) {
    var b = base();
    if (!b) return fail({
      error: 'noserver'
    });
    var xhr = new XMLHttpRequest();
    xhr.open(method, b + path, true);
    xhr.timeout = 15000;
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = function () {
      var json = null;
      try {
        json = JSON.parse(xhr.responseText);
      } catch (e) {}
      if (xhr.status >= 200 && xhr.status < 300 && json) ok(json);else fail({
        error: json && json.error || 'http_' + xhr.status
      });
    };
    xhr.onerror = function () {
      fail({
        error: 'network'
      });
    };
    xhr.ontimeout = function () {
      fail({
        error: 'network'
      });
    };
    try {
      xhr.send(body ? JSON.stringify(body) : null);
    } catch (e) {
      fail({
        error: 'network'
      });
    }
  }
  function giftServer(petId, done) {
    var S = get();
    var p = pet(petId);
    if (!p || S.pets.length <= 1) return done({
      error: 'last'
    });
    var payload = petPayload(p);
    request('POST', '/api/gifts', {
      pet: payload,
      from: S.deviceId
    }, function (res) {
      if (!res.code) return done({
        error: 'server'
      });
      // питомец уходит только после подтверждения сервером
      removePet(petId);
      S.gifts.sent.unshift({
        ts: now(),
        mode: 'server',
        name: p.name,
        breed: p.breed,
        code: res.code,
        gid: payload.gid,
        status: 'pending',
        payload: payload
      });
      if (S.gifts.sent.length > 30) S.gifts.sent.length = 30;
      S.stats.giftsSent++;
      checkAchievements();
      save(true);
      done({
        code: res.code,
        expiresAt: res.expiresAt
      });
    }, done);
  }
  function claimServer(code, done) {
    var S = get();
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 4) return done({
      error: 'format'
    });
    if (S.pets.length >= 12) return done({
      error: 'full'
    });
    request('POST', '/api/gifts/' + code + '/claim', {
      to: S.deviceId
    }, function (res) {
      var p = petFromPayload(res.pet);
      if (!p) return done({
        error: 'format'
      });
      addPet(p);
      S.gifts.received.unshift({
        ts: now(),
        mode: 'server',
        name: p.name,
        breed: p.breed,
        code: code
      });
      S.stats.giftsReceived++;
      checkAchievements();
      save(true);
      done({
        pet: p
      });
    }, done);
  }

  // Отозвать неполученный подарок — питомец возвращается
  function cancelServer(entry, done) {
    var S = get();
    request('POST', '/api/gifts/' + entry.code + '/cancel', {
      from: S.deviceId
    }, function (res) {
      var p = petFromPayload(res.pet || entry.payload);
      if (p) {
        p.origin = 'returned';
        addPet(p);
      }
      entry.status = 'cancelled';
      save(true);
      done({
        pet: p
      });
    }, done);
  }
  function refreshStatuses(done) {
    var S = get();
    var pending = S.gifts.sent.filter(function (g) {
      return g.mode === 'server' && g.status === 'pending';
    });
    var left = pending.length;
    if (!left) return done && done();
    pending.forEach(function (g) {
      request('GET', '/api/gifts/' + g.code + '?from=' + encodeURIComponent(S.deviceId), null, function (res) {
        if (res.status) g.status = res.status;
        if (--left === 0) {
          save();
          if (done) done();
        }
      }, function () {
        if (--left === 0 && done) done();
      });
    });
  }
  function ping(url, done) {
    var xhr = new XMLHttpRequest();
    try {
      xhr.open('GET', String(url).replace(/\/+$/, '') + '/api/health', true);
      xhr.timeout = 8000;
      xhr.onload = function () {
        done(xhr.status === 200);
      };
      xhr.onerror = function () {
        done(false);
      };
      xhr.ontimeout = function () {
        done(false);
      };
      xhr.send();
    } catch (e) {
      done(false);
    }
  }

  // Тест-панель: плавающее окошко поверх главного экрана Lampa (для мыши и сенсора).
  // Открывается 10 нажатиями на вкладку «Домик» в меню Lampa Pet. Можно свернуть в кнопку,
  // листать, выбирать — питомец сразу показывает выбранное прямо на экране.

  var root = null;
  var body = null;
  var nowEl = null;
  var tab = 'actions';
  var target = null;
  var collapsed = false;
  var refreshTimer = null;
  var chips = {};
  function tx(key, fallback) {
    var v = t(key);
    return v === key ? fallback || key : v;
  }
  function stop(e) {
    e.stopPropagation();
  }
  function status(text) {
    if (nowEl) nowEl.textContent = text;
  }
  function run(label, fn) {
    var ok = false;
    try {
      ok = fn();
    } catch (e) {
      ok = false;
    }
    status(ok === false ? tx('sec_ia_none') : '▶ ' + label);
  }
  function btn(label, cls, fn) {
    var b = document.createElement('div');
    b.className = 'lpet-tp__btn' + (cls ? ' ' + cls : '');
    b.textContent = label;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      fn(b);
    });
    return b;
  }
  function head(text) {
    var h = document.createElement('div');
    h.className = 'lpet-tp__sub';
    h.textContent = text;
    return h;
  }
  function list() {
    var d = document.createElement('div');
    d.className = 'lpet-tp__list';
    return d;
  }
  function counts() {
    var m = {};
    try {
      interactionsHere().forEach(function (s) {
        var p = s.split(':');
        m[p[0]] = +p[1];
      });
    } catch (e) {}
    return m;
  }
  function draw() {
    if (!body) return;
    var keep = body.scrollTop;
    body.innerHTML = '';
    if (tab === 'actions') drawActions();else if (tab === 'moves') drawMoves();else if (tab === 'events') drawEvents();else if (tab === 'films') drawFilms();else drawBehaviors();
    body.scrollTop = keep;
  }
  function drawActions() {
    var ids = interactionIds();
    var here = counts();
    body.appendChild(head(tx('tp_obj') + ' — ' + (target ? t('pet_tg_' + target) : tx('sec_ia_any'))));
    var lo = list();
    chips = {};
    lo.appendChild(btn(tx('sec_ia_any'), target ? '' : 'lpet-tp__btn--on', function () {
      target = null;
      draw();
    }));
    ids.targets.forEach(function (id) {
      var n = here[id] || 0;
      var c = btn(t('pet_tg_' + id) + ' (' + n + ')', (target === id ? 'lpet-tp__btn--on' : '') + (n ? '' : ' lpet-tp__btn--off'), function () {
        target = id;
        draw();
      });
      chips[id] = c;
      lo.appendChild(c);
    });
    body.appendChild(lo);
    body.appendChild(head(tx('tp_acts').replace('{n}', ids.actions.length)));
    var la = list();
    ids.actions.forEach(function (id, i) {
      var name = i + 1 + '. ' + tx('ia_' + id, id);
      la.appendChild(btn(name, '', function () {
        var tg = target;
        run(name + (tg ? ' → ' + t('pet_tg_' + tg) : ''), function () {
          return !!runInteraction(tg, id);
        });
      }));
    });
    body.appendChild(la);
  }

  // только счётчики на кнопках предметов, без перерисовки (чтобы не терялись нажатия)
  function refreshCounts() {
    var here = counts();
    for (var id in chips) {
      var n = here[id] || 0;
      var txt = t('pet_tg_' + id) + ' (' + n + ')';
      if (chips[id].textContent !== txt) chips[id].textContent = txt;
      chips[id].classList.toggle('lpet-tp__btn--off', !n);
    }
  }
  function drawMoves() {
    var ids = moveIds();
    body.appendChild(head(tx('sec_moves').replace('{n}', ids.length)));
    var l = list();
    ids.forEach(function (id, i) {
      var name = i + 1 + '. ' + tx('mv_' + id, id);
      l.appendChild(btn(name, '', function () {
        run(name, function () {
          return runMove(id);
        });
      }));
    });
    body.appendChild(l);
  }
  function drawFilms() {
    var ids = filmIds();
    body.appendChild(head(tx('tp_films').replace('{n}', ids.length)));
    var here = filmsHere();
    var names = [];
    for (var k in here) names.push(tx('fmn_' + k, k) + ' — «' + String(here[k]).slice(0, 30) + '»');
    var info = document.createElement('div');
    info.className = 'lpet-tp__sub';
    info.style.fontWeight = 'normal';
    info.textContent = tx('tp_films_here') + ' ' + (names.length ? names.join('; ') : tx('tp_films_none'));
    body.appendChild(info);
    var l = list();
    ids.forEach(function (id, i) {
      var name = i + 1 + '. ' + tx('fmn_' + id, id);
      l.appendChild(btn(name, here[id] ? 'lpet-tp__btn--on' : '', function () {
        run(name, function () {
          return runFilm(id);
        });
      }));
    });
    body.appendChild(l);
  }
  function drawEvents() {
    body.appendChild(head(tx('sec_events')));
    var l = list();
    var evs = [['sec_ev_shake', function () {
      onShake();
      return true;
    }], ['sec_ev_throw', function () {
      testThrow();
      return true;
    }], ['sec_ev_hold', function () {
      testHold(4000);
      return true;
    }], ['sec_ev_ladder', function () {
      testLadder();
      setTimeout(function () {
        try {
          Lampa.Controller.toggle('content');
        } catch (e) {}
      }, 9000);
      return true;
    }], ['sec_ev_laser', function () {
      return testLaser();
    }], ['tp_ev_spree', function () {
      return testSpree();
    }], ['tp_fe_any', function () {
      return runFetch();
    }], ['tp_fe_menu', function () {
      return runFetch('menu');
    }], ['tp_fe_head', function () {
      return runFetch('head');
    }], ['tp_fe_settings', function () {
      return runFetch('settings');
    }], ['tp_fe_film', function () {
      return runFetch('film');
    }], ['tp_fe_card', function () {
      return runFetch('card');
    }], ['tp_ev_star', function () {
      return testStar();
    }], ['tp_ev_critic', function () {
      return testCritic();
    }], ['tp_ev_return', function () {
      returnItems();
      return true;
    }]];
    ['rain', 'drizzle', 'snow', 'fog', 'storm', 'wind', 'hot', 'cold', 'clear', 'cloudy'].forEach(function (k) {
      evs.push([t('tp_wx') + ': ' + t('wx_' + k), function () {
        return testWeather(k);
      }]);
    });
    ['lift', 'run', 'rope', 'box', 'pushups', 'stretch'].forEach(function (k) {
      evs.push([t('fit_do_' + k), function () {
        return runTraining(k);
      }]);
    });
    evs.forEach(function (ev) {
      l.appendChild(btn(tx(ev[0]), '', function () {
        run(tx(ev[0]), ev[1]);
      }));
    });
    body.appendChild(l);
  }
  function drawBehaviors() {
    var ids = behaviorIds();
    body.appendChild(head(tx('sec_behaviors').replace('{n}', ids.length)));
    var l = list();
    ids.forEach(function (id) {
      l.appendChild(btn(id, '', function () {
        run(id, function () {
          return runBehavior(id);
        });
      }));
    });
    body.appendChild(l);
  }
  function setCollapsed(on) {
    collapsed = on;
    if (root) root.classList.toggle('lpet-tp--min', on);
  }
  function open() {
    if (root) {
      setCollapsed(false);
      draw();
      return;
    }
    root = document.createElement('div');
    root.className = 'lpet-tp';
    var hd = document.createElement('div');
    hd.className = 'lpet-tp__head';
    var title = document.createElement('div');
    title.className = 'lpet-tp__title';
    title.textContent = tx('tp_title');
    title.addEventListener('click', function (e) {
      e.stopPropagation();
      setCollapsed(!collapsed);
    });
    hd.appendChild(title);
    hd.appendChild(btn('—', 'lpet-tp__icon', function () {
      setCollapsed(!collapsed);
    }));
    hd.appendChild(btn('×', 'lpet-tp__icon', function () {
      close();
    }));
    root.appendChild(hd);
    var tabs = document.createElement('div');
    tabs.className = 'lpet-tp__tabs';
    [['actions', 'tp_tab_actions'], ['moves', 'tp_tab_moves'], ['films', 'tp_tab_films'], ['events', 'tp_tab_events'], ['behaviors', 'tp_tab_behaviors']].forEach(function (x) {
      var b = btn(tx(x[1]), x[0] === tab ? 'lpet-tp__btn--on' : '', function () {
        tab = x[0];
        var all = tabs.querySelectorAll('.lpet-tp__btn');
        for (var i = 0; i < all.length; i++) all[i].classList.remove('lpet-tp__btn--on');
        b.classList.add('lpet-tp__btn--on');
        body.scrollTop = 0;
        draw();
      });
      tabs.appendChild(b);
    });
    root.appendChild(tabs);
    body = document.createElement('div');
    body.className = 'lpet-tp__body';
    root.appendChild(body);
    nowEl = document.createElement('div');
    nowEl.className = 'lpet-tp__now';
    nowEl.textContent = tx('tp_hint');
    root.appendChild(nowEl)

    // события внутри панели не доходят до Lampa (свайпы, колесо, клики)
  ;
    ['touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'wheel', 'click'].forEach(function (ev) {
      root.addEventListener(ev, stop, ev === 'touchmove' || ev === 'wheel' ? {
        passive: true
      } : false);
    });
    document.body.appendChild(root);
    draw();
    // счётчики предметов на экране обновляются сами
    refreshTimer = setInterval(function () {
      if (root && !collapsed && tab === 'actions') refreshCounts();
    }, 2500);
  }
  function close() {
    clearInterval(refreshTimer);
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
    body = null;
    nowEl = null;
  }

  // Отдельное меню Lampa Pet — компонент Lampa (Lampa.Component.add('lampa_pet', PetMenu)).
  // Разделы: Мой питомец, Гардероб, Коллекция, Кормление, Игрушки, Достижения, Подарки, Настройки.
  // Навигация пультом: все интерактивные элементы — .selector, перемещение — глобальный Navigator Lampa.

  function wxCities() {
    return CITIES.map(function (c) {
      return c[0];
    });
  }
  var TABS = ['pet', 'house', 'wardrobe', 'collection', 'feeding', 'toys', 'sport', 'achievements', 'gifts', 'settings'];
  var TAB_ICONS = {
    pet: 'paw',
    house: 'house',
    wardrobe: 'star',
    collection: 'heart',
    feeding: 'bowl',
    toys: 'toy_ball',
    sport: 'flame',
    achievements: 'trophy',
    gifts: 'gift',
    settings: 'sparkle'
  };
  var houseTaps = 0;
  var houseTapAt = 0;
  function PetMenu(object) {
    var self = this;
    var html = $('<div class="lpet-menu"></div>');
    var tabsEl = $('<div class="lpet-menu__tabs"></div>');
    var scroll = new Lampa.Scroll({
      mask: true,
      over: true,
      step: 300
    });
    var body = $('<div class="lpet-menu__body"></div>');
    var tab = object && object.tab && TABS.indexOf(object.tab) !== -1 ? object.tab : 'pet';
    var last = null;
    var timers = [];
    var alive = true;
    var wardrobeSlot = 'skin';
    var busListeners = [];
    scroll.minus && scroll.minus();
    scroll.append(body);
    html.append(tabsEl).append($('<div class="lpet-menu__content"></div>').append(scroll.render()));
    function later(fn, ms) {
      var id = setTimeout(fn, ms);
      timers.push(id);
      return id;
    }
    function every(fn, ms) {
      var id = setInterval(fn, ms);
      timers.push(id);
      return id;
    }
    function clearTimers() {
      for (var i = 0; i < timers.length; i++) {
        clearTimeout(timers[i]);
        clearInterval(timers[i]);
      }
      timers = [];
    }

    // ---------- Каркас ----------

    function focusable(el) {
      el.on('hover:focus', function () {
        last = el[0];
        if ($.contains(body[0], el[0])) scroll.update(el, true);
      });
      return el;
    }
    function button(label, fn, cls, icon) {
      var b = $('<div class="lpet-btn selector ' + (cls || '') + '">' + (icon ? iconHTML(icon, 2) : '') + '<span>' + escape$1(label) + '</span></div>');
      b.on('hover:enter', function () {
        fn(b);
      });
      return focusable(b);
    }
    function section(title) {
      var s = $('<div class="lpet-section"><div class="lpet-section__title">' + escape$1(title) + '</div></div>');
      body.append(s);
      return s;
    }
    function bar(label, value, color, right) {
      value = clamp(Math.round(value), 0, 100);
      return $('<div class="lpet-bar"><div class="lpet-bar__head"><span>' + escape$1(label) + '</span><span>' + escape$1(right != null ? right : value + '%') + '</span></div><div class="lpet-bar__track"><div class="lpet-bar__fill" style="width:' + value + '%;background:' + color + '"></div></div></div>');
    }

    // Секретное: уйти со всех страниц меню питомца на главный экран и открыть тест-панель
    function openTestPanel() {
      backToMain(function () {
        open();
      });
    }

    // уйти из меню питомца на главный экран и там что-то показать (тренировку, погоду…)
    function backToMain(fn) {
      try {
        for (var bi = 0; bi < 5 && Lampa.Activity.active() && Lampa.Activity.active().component === 'lampa_pet'; bi++) Lampa.Activity.backward();
        if (Lampa.Activity.active() && Lampa.Activity.active().component === 'lampa_pet') Lampa.Activity.push({
          url: '',
          title: 'Lampa',
          component: 'main',
          source: Lampa.Storage.field('source') || 'tmdb',
          page: 1
        });
      } catch (e) {}
      setTimeout(fn, 600);
    }

    // ---------- Домик: всё, что питомец утащил ----------
    function drawHouse() {
      var p = active();
      var grumpy = isGrumpy(p);
      var loot = stashList();
      var st = get().stats || {};
      var scene = $('<div class="lpet-hut"></div>');
      var roof = $('<div class="lpet-hut__roof"></div>');
      var wall = $('<div class="lpet-hut__wall"></div>');
      var shelf = $('<div class="lpet-shelf"></div>');
      var host = $('<div class="lpet-hut__host"></div>');
      host.append(animatedPortrait(p, 3, isSleeping() ? 'sleep' : loot.length ? grumpy ? 'angry' : 'happy' : 'idle', ['idle', 'sit', 'happy', 'scratch', 'love', 'angry', 'yawn', 'dance'], true));
      wall.append(host);
      wall.append(shelf);
      scene.append(roof).append(wall);
      var title = section(t('pet_house_title').replace('{n}', p.name));
      title.append(scene);
      if (!loot.length) {
        shelf.append('<div class="lpet-shelf__empty">' + escape$1(t(grumpy ? 'pet_house_empty_g' : 'pet_house_empty').replace('{n}', p.name)) + '</div>');
      }
      loot.forEach(function (it) {
        var cell = $('<div class="lpet-shelf__item selector"></div>');
        var pic = $('<div class="lpet-shelf__pic"></div>');
        var pv = null;
        try {
          pv = window.Lampa && stashPreview ? stashPreview(it.i) : null;
        } catch (e) {}
        if (pv) pic.append(pv);else pic.append(iconHTML('question', 3));
        cell.append(pic);
        var name = t('pet_house_' + it.kind) + (it.text ? ': «' + it.text + '»' : '');
        cell.append('<div class="lpet-shelf__name">' + escape$1(name) + '</div>');
        cell.append('<div class="lpet-shelf__act">' + escape$1(t('pet_house_return')) + '</div>');
        cell.on('hover:enter', function () {
          cell.addClass('lpet-shelf__item--out');
          menuSay('pet_m_return', grumpy ? 'angry' : 'sad', 2000);
          setTimeout(function () {
            returnOne(it.i);
          }, 250);
          later(redraw, 700);
        });
        shelf.append(focusable(cell));
      });
      var row = $('<div class="lpet-row"></div>');
      if (loot.length > 1) row.append(button(t('pet_return_items').replace('{n}', loot.length), function () {
        returnItems();
        menuSay('pet_m_return', grumpy ? 'angry' : 'sad', 2400);
        later(redraw, 1200);
      }, 'lpet-btn--accent', 'gift'));
      if (row.children().length) title.append(row);
      var ss = section(t('pet_house_stats'));
      ss.append('<div class="lpet-note">' + escape$1(t('pet_house_stolen').replace('{n}', st.stolen || 0)) + '<br>' + escape$1(t('pet_house_returned').replace('{n}', st.returned || 0)) + '</div>');
      ss.append('<div class="lpet-note lpet-dim">' + escape$1(t('pet_house_hint')) + '</div>');
    }

    // ---------- Питомец в меню ----------
    // В меню плагина питомец один: мировой питомец скрыт (world.menuMode), а здесь живёт его портрет.
    // На вкладке «Мой питомец» говорит большой портрет, на остальных — маленький в колонке вкладок.
    var buddyWrap = $('<div class="lpet-buddy"></div>');
    var buddy = null;
    var hero = null;
    var heroBox = null;
    var buddyTimer = null;
    var BUDDY_ANIMS = ['idle', 'sit', 'happy', 'pet', 'eat', 'beg', 'dance', 'yawn', 'sleep', 'angry', 'hiss', 'love', 'scratch', 'sad', 'back'];
    function makeBuddy() {
      if (buddyTimer) clearInterval(buddyTimer);
      buddyWrap.empty();
      buddy = animatedPortrait(active(), 3, isSleeping() ? 'sleep' : 'idle', BUDDY_ANIMS, true);
      buddyWrap.append(buddy);
      buddyTimer = buddy._timer;
      buddyWrap.toggle(tab !== 'pet' && tab !== 'house');
    }
    function speaker() {
      if (tab === 'pet' && hero && document.body.contains(hero[0])) return {
        p: hero,
        box: heroBox
      };
      return {
        p: buddy,
        box: buddyWrap
      };
    }
    function menuSay(key, anim, ms) {
      var p = active();
      var grumpy = isGrumpy(p);
      if (key && grumpy && has$2(key + '_g')) key = key + '_g';
      var sp = speaker();
      if (!sp.p) return;
      if (anim) sp.p.play(grumpy && anim === 'happy' && Math.random() < 0.5 ? 'angry' : anim, ms || 2200);
      if (!key) return;
      sp.box.find('.lpet-say').remove();
      var b = $('<div class="lpet-say' + (grumpy ? ' lpet-say--angry' : '') + '"></div>');
      b.text(t(key).replace('{n}', p.name));
      sp.box.append(b);
      setTimeout(function () {
        b.remove();
      }, 3200);
    }
    var TAB_TALK = {
      pet: ['pet_m_menu_hi', 'happy'],
      house: ['pet_m_house', 'scratch'],
      wardrobe: ['pet_m_wardrobe', 'dance'],
      collection: ['pet_m_collection', 'scratch'],
      feeding: ['pet_m_feeding', 'beg'],
      toys: ['pet_m_toys', 'happy'],
      sport: ['fit_flex2', 'happy'],
      achievements: ['pet_m_achiev', 'happy'],
      gifts: ['pet_m_gifts', 'love'],
      settings: ['pet_m_settings', 'yawn']
    };
    function tabTalk(id, first) {
      var x = TAB_TALK[id] || TAB_TALK.pet;
      if (isSleeping()) return menuSay('pet_m_sleeping', 'sleep', 3000);
      menuSay(first ? 'pet_m_menu_hi' : x[0], first ? 'happy' : x[1], 2400);
    }

    // Иногда сам что-то делает или говорит
    var idleTalk = setInterval(function () {
      if (!alive || isSleeping() || Math.random() < 0.4) return;
      var p = active();
      var opts = isGrumpy(p) ? [['pet_mm_g1', 'angry'], ['pet_mm_g2', 'back'], ['pet_mm_g3', 'hiss'], [null, 'scratch'], ['pet_mm_kind', 'love']] : [['pet_mm_1', 'happy'], ['pet_mm_2', 'yawn'], ['pet_mm_3', 'beg'], [null, 'scratch'], [null, 'dance']];
      var o = opts[Math.floor(Math.random() * opts.length)];
      menuSay(o[0], o[1], 2000);
    }, 11000);
    function buildTabs() {
      tabsEl.empty();
      tabsEl.append('<div class="lpet-menu__logo">' + iconHTML('paw', 3) + '<span>Lampa Pet</span></div><div class="lpet-menu__ver">v' + (typeof LAMPA_PET_VERSION !== 'undefined' ? LAMPA_PET_VERSION : 'dev') + '</div>');
      tabsEl.append(buddyWrap);
      makeBuddy();
      TABS.forEach(function (id) {
        var b = $('<div class="lpet-tab selector" data-tab="' + id + '">' + iconHTML(TAB_ICONS[id], 2) + '<span>' + escape$1(t('pet_tab_' + id)) + '</span></div>');
        b.toggleClass('lpet-tab--active', id === tab);
        b.on('hover:enter', function () {
          if (id === 'house') {
            var tn = Date.now();
            houseTaps = tn - houseTapAt < 1600 ? houseTaps + 1 : 1;
            houseTapAt = tn;
            if (houseTaps >= 10) {
              houseTaps = 0;
              try {
                Lampa.Noty.show(t('sec_open'));
              } catch (e) {}
              openTestPanel();
              return;
            }
            if (houseTaps >= 6) try {
              Lampa.Noty.show(t('sec_left').replace('{n}', 10 - houseTaps));
            } catch (e) {}
          }
          setTab(id, true);
        });
        b.on('hover:focus', function () {
          last = b[0];
        });
        tabsEl.append(b);
      });
    }
    function setTab(id, focusBody) {
      tab = id;
      tabsEl.find('.lpet-tab').each(function () {
        $(this).toggleClass('lpet-tab--active', $(this).attr('data-tab') === id);
      });
      draw();
      buddyWrap.toggle(id !== 'pet' && id !== 'house');
      tabTalk(id);
      if (focusBody) {
        var first = body.find('.selector').eq(0);
        if (first.length) last = first[0];
      }
      refresh();
    }
    function draw() {
      clearTimers();
      body.empty();
      scroll.reset && scroll.reset();
      try {
        if (tab === 'pet') drawPet();else if (tab === 'house') drawHouse();else if (tab === 'wardrobe') drawWardrobe();else if (tab === 'collection') drawCollection();else if (tab === 'feeding') drawFeeding();else if (tab === 'toys') drawToys();else if (tab === 'sport') drawSport();else if (tab === 'achievements') drawAchievements();else if (tab === 'gifts') drawGifts();else if (tab === 'settings') drawSettings();
      } catch (e) {
        body.append('<div class="lpet-empty">Error: ' + escape$1(e && e.message) + '</div>');
        try {
          console.error(e);
        } catch (er) {}
      }
    }
    function redraw() {
      if (!alive) return;
      var idx = -1;
      var sels = body.find('.selector');
      if (last) idx = sels.index(last);
      var tabFocus = last && $.contains(tabsEl[0], last);
      draw();
      if (!tabFocus) {
        var ns = body.find('.selector');
        if (idx >= 0 && ns.length) last = ns.eq(Math.min(idx, ns.length - 1))[0];
      }
      refresh();
    }
    function refresh() {
      if (!alive) return;
      if (last && !document.body.contains(last)) last = null;
      if (Lampa.Controller.enabled().name === 'content') {
        Lampa.Controller.collectionSet(html);
        Lampa.Controller.collectionFocus(last || false, html);
      }
    }
    function noty(text) {
      if (Lampa.Noty) Lampa.Noty.show(text);
    }
    function backToContent() {
      Lampa.Controller.toggle('content');
    }
    function select(title, items, _onSelect) {
      Lampa.Select.show({
        title: title,
        items: items,
        onSelect: function onSelect(it) {
          backToContent();
          _onSelect(it);
        },
        onBack: backToContent
      });
    }

    // Анимированный портрет (меню): небольшой спрайт-лист и смена кадров
    function animatedPortrait(pet, scale, anim, list, ownTimer) {
      var holder = $('<div class="lpet-portrait"></div>');
      var names = [anim || 'idle'];
      (list || ['happy', 'pet', 'eat', 'angry', 'love']).forEach(function (n) {
        if (names.indexOf(n) === -1) names.push(n);
      });
      var sheet = buildSheet(pet, pet.stage, scale, names);
      var c = document.createElement('canvas');
      c.width = sheet.fw;
      c.height = sheet.fh;
      var ctx = c.getContext('2d');
      holder.append(c);
      var a = anim || 'idle';
      var f = 0;
      function drawF() {
        var fr = sheet.frames[a] || sheet.frames[anim || 'idle'];
        var x = fr[f % fr.length];
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(sheet.canvas, x.x, x.y, x.w, x.h, 0, 0, x.w, x.h);
      }
      drawF();
      var tick = function tick() {
        f++;
        drawF();
      };
      if (ownTimer) holder._timer = setInterval(tick, 320);else every(tick, 320);
      var back = null;
      holder.play = function (name, ms) {
        a = sheet.frames[name] ? name : 'happy';
        clearTimeout(back);
        f = 0;
        drawF();
        back = setTimeout(function () {
          a = anim || 'idle';
          f = 0;
        }, ms || 1800);
      };
      return holder;
    }
    function staticPortrait(pet, scale, anim, equip) {
      var c = renderPortrait(pet, pet.stage, anim, 0, scale, equip);
      var w = $('<div class="lpet-thumb"></div>');
      w.append(c);
      return w;
    }
    function rarityBadge(r) {
      return '<span class="lpet-rarity" style="color:' + rarity(r).color + ';border-color:' + rarity(r).color + '">' + escape$1(t('pet_rarity_' + r)) + '</span>';
    }
    function petAge(p) {
      return formatDuration(now() - p.bornAt, t);
    }

    // ---------- 1. Мой питомец ----------

    function drawPet() {
      var p = active();
      var em = emotionMap(p);
      var dom = dominantEmotion(p);
      var head = $('<div class="lpet-hero"></div>');
      var portrait = animatedPortrait(p, 6, isSleeping() ? 'sleep' : 'idle');
      hero = portrait;
      heroBox = $('<div class="lpet-hero__pic"></div>').append(portrait);
      head.append(heroBox);
      var info = $('<div class="lpet-hero__info"></div>');
      info.append('<div class="lpet-hero__name">' + escape$1(p.name) + ' <span class="lpet-sex lpet-sex--' + (p.sex === 'm' ? 'm' : 'f') + '">' + (p.sex === 'm' ? '&#9794;' : '&#9792;') + '</span> ' + rarityBadge(p.rarity) + '</div>');
      info.append('<div class="lpet-hero__sub">' + escape$1(t('pet_species_' + p.species)) + ' · ' + escape$1(t('breed_' + p.breed)) + ' · ' + escape$1(t('coat_' + p.coat)) + '</div>');
      var tt = topTraits(p);
      var grid = $('<div class="lpet-kv"></div>');
      function kv(k, v) {
        grid.append('<div class="lpet-kv__k">' + escape$1(k) + '</div><div class="lpet-kv__v">' + v + '</div>');
      }
      kv(t('pet_age'), escape$1(petAge(p)));
      kv(t('pet_stage'), escape$1(t('pet_stage_' + p.stage)) + (p.stage < 2 ? ' <span class="lpet-dim">(' + escape$1(t('pet_next_stage').replace('{n}', Math.max(1, STAGE_VIEWS * (p.stage + 1) - p.views))) + ')</span>' : ''));
      kv(t('pet_level'), String(p.level));
      kv(t('pet_views'), String(p.views));
      kv(t('pet_mood_now'), escape$1(t('emo_' + dom)));
      kv(t('pet_character'), escape$1(t('trait_' + tt[0]) + ', ' + t('trait_' + tt[1])));
      kv(t('pet_eyes'), escape$1(t('eye_' + p.eyes[0]) + (p.eyes[1] !== p.eyes[0] ? ' / ' + t('eye_' + p.eyes[1]) : '')));
      var wxs = weatherText();
      if (wxs) kv(t('wx_now'), escape$1(wxs));
      if (p.features.length) kv(t('pet_features'), escape$1(p.features.map(function (f) {
        return t('feat_' + f);
      }).join(', ')));
      info.append(grid);
      var xpNeed = xpForNext(p.level);
      info.append(bar(t('pet_xp'), p.xp / xpNeed * 100, '#ffd23d', p.xp + ' / ' + xpNeed));
      head.append(info);
      body.append(head);
      var bars = section(t('pet_needs'));
      var bg = $('<div class="lpet-bars"></div>');
      bg.append(bar(t('pet_mood'), p.mood, '#5fd38a'));
      bg.append(bar(t('pet_fullness'), p.fullness, '#ff9f43'));
      bg.append(bar(t('pet_energy'), p.energy, '#4fa3ff'));
      bg.append(bar(t('pet_affection'), p.affection, '#ff6fae'));
      bars.append(bg);
      var acts = section(t('pet_actions'));
      var row = $('<div class="lpet-row"></div>');
      row.append(button(t('pet_do_pet'), function () {
        petActor();
        portrait.play('pet', 2200);
        later(redraw, 2300);
      }, 'lpet-btn--accent', 'heart'));
      var kib = kibbleReadyIn(p);
      row.append(button(kib ? t('pet_kibble_wait').replace('{t}', formatDuration(kib, t)) : t('pet_do_feed'), function () {
        var r = feedKibble(p);
        if (!r) return noty(t('pet_kibble_wait').replace('{t}', formatDuration(kibbleReadyIn(p), t)));
        feedScene(null, r, '+' + r.food);
        portrait.play('happy', 1800);
        later(redraw, 600);
      }, '', 'bowl'));
      row.append(button(t('pet_do_play'), function () {
        playWithToy(get().selectedToy || 'toy_ball');
        portrait.play('happy', 1800);
        later(redraw, 600);
      }, '', 'toy_ball'));
      row.append(button(isSleeping() ? t('pet_do_wake') : t('pet_do_sleep'), function () {
        if (isSleeping()) wakeUp$1();else putToSleep(60);
        redraw();
      }, '', 'zzz'));
      if (stashCount()) row.append(button(t('pet_return_items').replace('{n}', stashCount()), function () {
        returnItems();
        menuSay('pet_m_return', isGrumpy(p) ? 'angry' : 'sad', 2400);
        later(redraw, 1200);
      }, 'lpet-btn--accent', 'gift'));
      row.append(button(t('pet_do_rename'), function () {
        renamePet(p);
      }, '', 'question'));
      row.append(button(isHidden() ? t('pet_do_show') : t('pet_do_hide'), function () {
        toggleHidden();
      }, '', 'sparkle'));
      acts.append(row);

      // Домик: что питомец утащил (каждую вещь можно вернуть отдельно)
      var loot = [];
      if (loot.length) {
        var hs0 = section(t('pet_house_title').replace('{n}', p.name));
        var hl = $('<div class="lpet-list"></div>');
        loot.forEach(function (it) {
          var name = t('pet_house_' + it.kind) + (it.text ? ': «' + it.text + '»' : '');
          var li = $('<div class="lpet-list__item selector"></div>');
          li.html(escape$1(name) + ' <span class="lpet-dim">— ' + escape$1(t('pet_house_return')) + '</span>');
          li.on('hover:enter', function () {
            returnOne(it.i);
            menuSay('pet_m_return', isGrumpy(p) ? 'angry' : 'sad', 2000);
            later(redraw, 700);
          });
          hl.append(focusable(li));
        });
        hs0.append(hl);
      }
      var emo = section(t('pet_emotions'));
      var eg = $('<div class="lpet-bars lpet-bars--3"></div>');
      var colors = {
        joy: '#ffd23d',
        sadness: '#6aa8ff',
        anger: '#ff5a4f',
        sleepy: '#9b8cff',
        curiosity: '#3bd5ff',
        playful: '#5fd38a',
        hunger: '#ff9f43',
        resentment: '#c06cff',
        surprise: '#ffe680',
        fear: '#8a7bff',
        love: '#ff6fae'
      };
      for (var k in em) eg.append(bar(t('emo_' + k), em[k], colors[k] || '#ccc'));
      emo.append(eg);
      if (p.genreMood && p.genreMood.until > now()) {
        var gs = section(t('pet_genre_mood'));
        gs.append('<div class="lpet-note">' + escape$1(t('pet_genre_mood_text').replace('{g}', t('genre_' + p.genreMood.id)).replace('{t}', formatDuration(p.genreMood.until - now(), t))) + '</div>');
      }
      var hs = section(t('pet_history'));
      var list = $('<div class="lpet-list"></div>');
      var hist = p.history.slice(-14).reverse();
      hist.forEach(function (h) {
        list.append('<div class="lpet-list__item"><span class="lpet-dim">' + formatDate(h.ts) + '</span> ' + escape$1(historyText(h)) + '</div>');
      });
      hs.append(list);
      // Живое обновление шкал раз в 20 с
      every(function () {
        if (tab === 'pet') updateBarsOnly();
      }, 20000);
    }
    function updateBarsOnly() {
      // перерисовка без сброса фокуса
      redraw();
    }
    function historyText(h) {
      switch (h.type) {
        case 'born':
          return t('hist_born_' + (h.origin || 'start'));
        case 'view':
          return t('hist_view') + (h.title ? ': ' + h.title : '') + (h.genre ? ' (' + t('genre_' + h.genre) + ')' : '');
        case 'level':
          return t('hist_level').replace('{n}', h.level);
        case 'stage':
          return t('hist_stage') + ': ' + t('pet_stage_' + h.stage);
        case 'rename':
          return t('hist_rename') + ': ' + h.name;
        case 'found':
          return t('pet_found') + ': ' + itemName(h.item);
        case 'gift_in':
          return t('hist_gift_in');
        default:
          return h.type;
      }
    }
    function renamePet(p) {
      Lampa.Input.edit({
        title: t('pet_do_rename'),
        value: p.name,
        free: true,
        nosave: true
      }, function (v) {
        if (v && rename(p.id, v)) noty(t('pet_renamed').replace('{n}', v));
        backToContent();
        redraw();
      });
    }
    function toggleHidden() {
      if (isHidden()) {
        setSetting('enabled', true);
        hideFor(0);
        noty(t('pet_shown'));
        redraw();
        return;
      }
      select(t('pet_do_hide'), [{
        title: t('pet_hide_30'),
        m: 30
      }, {
        title: t('pet_hide_120'),
        m: 120
      }, {
        title: t('pet_hide_off'),
        m: 0
      }], function (it) {
        if (it.m) hideFor(it.m);else setSetting('enabled', false);
        noty(t('pet_hidden'));
        redraw();
      });
    }

    // ---------- 2. Гардероб ----------

    function drawWardrobe() {
      var p = active();
      var top = $('<div class="lpet-wardrobe"></div>');
      var preview = $('<div class="lpet-wardrobe__preview"></div>');
      var previewCanvas = staticPortrait(p, 6, 'sit');
      preview.append(previewCanvas);
      var previewName = $('<div class="lpet-wardrobe__name"></div>');
      preview.append(previewName);
      top.append(preview);
      var right = $('<div class="lpet-wardrobe__right"></div>');
      var slots = $('<div class="lpet-row"></div>');
      SLOTS.forEach(function (s) {
        var b = button(t('slot_' + s), function () {
          wardrobeSlot = s;
          redraw();
        }, wardrobeSlot === s ? 'lpet-btn--active' : '');
        slots.append(b);
      });
      right.append(slots);
      var owned = 0;
      var total = 0;
      ITEMS.forEach(function (it) {
        total++;
        if (owns(it.id)) owned++;
      });
      right.append('<div class="lpet-note">' + escape$1(t('pet_collection_progress').replace('{a}', owned).replace('{b}', total)) + '</div>');
      var eq = $('<div class="lpet-note"></div>');
      var parts = [];
      SLOTS.forEach(function (s) {
        if (p.equipped[s]) parts.push(itemName(p.equipped[s]));
      });
      eq.text(t('pet_wearing') + ': ' + (parts.length ? parts.join(', ') : t('pet_nothing')));
      right.append(eq);
      if (parts.length) right.append($('<div class="lpet-row"></div>').append(button(t('pet_undress'), function () {
        SLOTS.forEach(function (s) {
          unequip(p.id, s);
        });
        redraw();
      })));
      top.append(right);
      body.append(top);
      var grid = $('<div class="lpet-grid"></div>');
      body.append(grid);
      var list = ITEMS.filter(function (it) {
        return it.slot === wardrobeSlot;
      });
      list.sort(function (a, b) {
        return (owns(b.id) ? 1 : 0) - (owns(a.id) ? 1 : 0);
      });
      var queue = [];
      list.forEach(function (it) {
        var own = owns(it.id);
        var on = p.equipped[it.slot] === it.id;
        var tile = $('<div class="lpet-tile selector' + (own ? '' : ' lpet-tile--locked') + (on ? ' lpet-tile--on' : '') + '" style="border-color:' + rarity(it.rarity).color + '"></div>');
        var pic = $('<div class="lpet-tile__pic"></div>');
        tile.append(pic);
        tile.append('<div class="lpet-tile__name">' + escape$1(own ? itemName(it.id) : '???') + '</div>');
        tile.append('<div class="lpet-tile__rar" style="color:' + rarity(it.rarity).color + '">' + escape$1(t('pet_rarity_' + it.rarity)) + (it.genre ? ' · ' + escape$1(t('genre_' + it.genre)) : '') + '</div>');
        if (on) tile.append('<div class="lpet-tile__badge">&#10003;</div>');
        if (own) {
          queue.push(function () {
            var eqp = {};
            for (var k in p.equipped) eqp[k] = p.equipped[k];
            eqp[it.slot] = it.id;
            pic.append(renderPortrait(p, p.stage, 'sit', 0, 2, eqp));
          });
        } else pic.append(iconHTML('lock', 4));
        tile.on('hover:focus', function () {
          previewName.text(own ? itemName(it.id) + ' — ' + itemDesc(it) : t('pet_locked_hint'));
          if (!own) return;
          var eqp = {};
          for (var k in p.equipped) eqp[k] = p.equipped[k];
          eqp[it.slot] = it.id;
          previewCanvas.empty().append(renderPortrait(p, p.stage, 'sit', 0, 6, eqp));
        });
        tile.on('hover:enter', function () {
          if (!own) return noty(t('pet_locked_hint'));
          equip(p.id, it.id);
          redraw();
        });
        grid.append(focusable(tile));
      });
      // Портреты рисуем порциями, чтобы не подвисал интерфейс на ТВ
      function drain() {
        if (!alive) return;
        for (var i = 0; i < 6 && queue.length; i++) queue.shift()();
        if (queue.length) later(drain, 16);
      }
      later(drain, 30);
    }

    // ---------- 3. Коллекция ----------

    function drawCollection() {
      var S = get();
      var head = section(t('pet_tab_collection') + ' (' + S.pets.length + '/' + MAX_PETS + ')');
      var row = $('<div class="lpet-row"></div>');
      if (S.inventory.capsules > 0) {
        row.append(button(t('pet_open_capsule').replace('{n}', S.inventory.capsules), function () {
          var np = openCapsule();
          if (!np) return noty(t('pet_collection_full'));
          noty(t('pet_new_pet').replace('{n}', np.name).replace('{b}', t('breed_' + np.breed)));
          redraw();
        }, 'lpet-btn--accent', 'capsule'));
      } else head.append('<div class="lpet-note">' + escape$1(t('pet_capsule_hint')) + '</div>');
      if (S.pets.length > 1) {
        row.append(button(t('pet_companions') + ': ' + S.settings.companions, function () {
          select(t('pet_companions'), [0, 1, 2].map(function (n) {
            return {
              title: String(n),
              n: n,
              selected: S.settings.companions === n
            };
          }), function (it) {
            setSetting('companions', it.n);
            redraw();
          });
        }, '', 'heart'));
      }
      head.append(row);
      var grid = $('<div class="lpet-grid lpet-grid--pets"></div>');
      body.append(grid);
      S.pets.forEach(function (p) {
        var active = p.id === S.activeId;
        var tile = $('<div class="lpet-tile lpet-tile--pet selector' + (active ? ' lpet-tile--on' : '') + '" style="border-color:' + rarity(p.rarity).color + '"></div>');
        var pic = $('<div class="lpet-tile__pic"></div>').append(renderPortrait(p, p.stage, 'sit', 0, 3));
        tile.append(pic);
        tile.append('<div class="lpet-tile__name">' + escape$1(p.name) + (active ? ' &#9733;' : '') + '</div>');
        tile.append('<div class="lpet-tile__rar">' + escape$1(t('breed_' + p.breed)) + '</div>');
        tile.append('<div class="lpet-tile__rar">' + escape$1(t('pet_level')) + ' ' + p.level + ' · ' + escape$1(t('pet_stage_' + p.stage)) + '</div>');
        tile.append('<div class="lpet-tile__rar" style="color:' + rarity(p.rarity).color + '">' + escape$1(t('pet_rarity_' + p.rarity)) + '</div>');
        tile.on('hover:enter', function () {
          var items = [{
            title: t('pet_info'),
            a: 'info'
          }];
          if (!active) items.unshift({
            title: t('pet_make_active'),
            a: 'active'
          });
          items.push({
            title: t('pet_do_rename'),
            a: 'rename'
          });
          if (S.pets.length > 1) items.push({
            title: t('pet_gift_this'),
            a: 'gift'
          });
          select(p.name, items, function (it) {
            if (it.a === 'active') {
              setActive(p.id);
              noty(t('pet_now_active').replace('{n}', p.name));
              redraw();
            } else if (it.a === 'info') petInfo(p);else if (it.a === 'rename') renamePet(p);else if (it.a === 'gift') {
              tab = 'gifts';
              setTab('gifts');
              giftPet(p);
            }
          });
        });
        grid.append(focusable(tile));
      });
    }
    function petInfo(p) {
      var box = $('<div class="lpet-modal"></div>');
      box.append($('<div class="lpet-modal__pic"></div>').append(renderPortrait(p, p.stage, 'idle', 0, 5)));
      var tt = topTraits(p);
      var lines = [[t('pet_species'), t('pet_species_' + p.species)], [t('pet_breed'), t('breed_' + p.breed)], [t('pet_coat'), t('coat_' + p.coat)], [t('pet_age'), petAge(p)], [t('pet_level'), p.level], [t('pet_stage'), t('pet_stage_' + p.stage)], [t('pet_views'), p.views], [t('pet_mood'), Math.round(p.mood) + '%'], [t('pet_fullness'), Math.round(p.fullness) + '%'], [t('pet_character'), t('trait_' + tt[0]) + ', ' + t('trait_' + tt[1])], [t('pet_rarity'), t('pet_rarity_' + p.rarity)], ['ID', p.id]];
      var kvb = $('<div class="lpet-kv"></div>');
      lines.forEach(function (l) {
        kvb.append('<div class="lpet-kv__k">' + escape$1(l[0]) + '</div><div class="lpet-kv__v">' + escape$1(l[1]) + '</div>');
      });
      box.append(kvb);
      Lampa.Modal.open({
        title: p.name,
        html: box,
        size: 'medium',
        onBack: function onBack() {
          Lampa.Modal.close();
          backToContent();
        }
      });
    }

    // ---------- 4. Кормление ----------

    function drawFeeding() {
      var p = active();
      var S = get();
      var s1 = section(t('pet_tab_feeding'));
      s1.append(bar(t('pet_fullness'), p.fullness, '#ff9f43'));
      s1.append('<div class="lpet-note">' + escape$1(t('pet_feed_info')) + '</div>');
      var rw = $('<div class="lpet-note lpet-note--grid"></div>');
      rw.append('<div>' + escape$1(t('pet_kind_movie')) + ': +' + VIEW_FOOD.movie + ' / ' + VIEW_XP.movie + ' XP</div>');
      rw.append('<div>' + escape$1(t('pet_kind_episode')) + ': +' + VIEW_FOOD.episode + ' / ' + VIEW_XP.episode + ' XP</div>');
      rw.append('<div>' + escape$1(t('pet_kind_short')) + ': +' + VIEW_FOOD.short + ' / ' + VIEW_XP.short + ' XP</div>');
      s1.append(rw);
      var kib = kibbleReadyIn(p);
      s1.append($('<div class="lpet-row"></div>').append(button(kib ? t('pet_kibble_wait').replace('{t}', formatDuration(kib, t)) : t('pet_do_feed'), function () {
        var r = feedKibble(p);
        if (!r) return noty(t('pet_kibble_wait').replace('{t}', formatDuration(kibbleReadyIn(p), t)));
        feedScene(null, r, '+' + r.food);
        redraw();
      }, 'lpet-btn--accent', 'bowl')));
      var s2 = section(t('pet_treats'));
      var grid = $('<div class="lpet-grid lpet-grid--small"></div>');
      var any = false;
      TREATS.forEach(function (tr) {
        if (tr.id === 'tr_kibble') return;
        var n = S.inventory.treats[tr.id] || 0;
        var tile = $('<div class="lpet-tile lpet-tile--small selector' + (n ? '' : ' lpet-tile--locked') + '" style="border-color:' + rarity(tr.rarity).color + '"></div>');
        tile.append('<div class="lpet-tile__pic">' + iconHTML(tr.id, 5) + '</div>');
        tile.append('<div class="lpet-tile__name">' + escape$1(itemName(tr.id)) + '</div>');
        tile.append('<div class="lpet-tile__rar">x' + n + ' · +' + tr.food + '</div>');
        if (n) any = true;
        tile.on('hover:enter', function () {
          if (!n) return noty(t('pet_no_treat'));
          var r = feedTreat(tr.id, p);
          if (r) {
            feedScene(null, r, '+' + r.food);
            noty(t('pet_fed_treat').replace('{n}', p.name).replace('{t}', itemName(tr.id)));
          }
          redraw();
        });
        grid.append(focusable(tile));
      });
      s2.append(grid);
      if (!any) s2.append('<div class="lpet-note">' + escape$1(t('pet_no_treats_hint')) + '</div>');
      var s3 = section(t('pet_feed_history'));
      var list = $('<div class="lpet-list"></div>');
      if (!S.feedLog.length) list.append('<div class="lpet-note">' + escape$1(t('pet_feed_empty')) + '</div>');
      S.feedLog.slice(0, 25).forEach(function (f) {
        var who = pet(f.petId);
        var what = f.kind === 'view' ? '🎬 ' + (f.title || t('pet_view')) : itemName(f.id);
        var loot = (f.loot || []).map(function (l) {
          return itemName(l.converted || l.id);
        }).join(', ');
        list.append('<div class="lpet-list__item"><span class="lpet-dim">' + formatDate(f.ts) + '</span> ' + escape$1(what) + ' <b>+' + f.food + '</b> · ' + f.xp + ' XP' + (who ? ' · ' + escape$1(who.name) : '') + (f.genre ? ' · ' + escape$1(t('genre_' + f.genre)) : '') + (loot ? '<div class="lpet-dim">' + escape$1(t('pet_loot')) + ': ' + escape$1(loot) + '</div>' : '') + '</div>');
      });
      s3.append(list);
    }

    // ---------- 5. Игрушки ----------

    function drawToys() {
      var S = get();
      var s1 = section(t('pet_tab_toys'));
      s1.append('<div class="lpet-note">' + escape$1(t('pet_toys_hint')) + '</div>');
      var row = $('<div class="lpet-row"></div>');
      row.append(button(t('pet_play_now') + ': ' + itemName(S.selectedToy || 'toy_ball'), function () {
        playWithToy(S.selectedToy || 'toy_ball');
        noty(t('pet_playing'));
      }, 'lpet-btn--accent', S.selectedToy || 'toy_ball'));
      if (actorsList().length > 1) row.append(button(t('pet_play_together'), function () {
        forceSocial();
        noty(t('pet_playing'));
      }, '', 'heart'));
      s1.append(row);
      var grid = $('<div class="lpet-grid lpet-grid--small"></div>');
      TOYS.forEach(function (ty) {
        var n = S.inventory.toys[ty.id] || 0;
        var sel = S.selectedToy === ty.id;
        var tile = $('<div class="lpet-tile lpet-tile--small selector' + (n ? '' : ' lpet-tile--locked') + (sel ? ' lpet-tile--on' : '') + '" style="border-color:' + rarity(ty.rarity).color + '"></div>');
        tile.append('<div class="lpet-tile__pic">' + (n ? iconHTML(ty.id, 5) : iconHTML('lock', 4)) + '</div>');
        tile.append('<div class="lpet-tile__name">' + escape$1(n ? itemName(ty.id) : '???') + '</div>');
        tile.append('<div class="lpet-tile__rar" style="color:' + rarity(ty.rarity).color + '">' + escape$1(t('pet_rarity_' + ty.rarity)) + (ty.species ? ' · ' + escape$1(t('pet_species_' + ty.species)) : '') + '</div>');
        if (sel) tile.append('<div class="lpet-tile__badge">&#10003;</div>');
        tile.on('hover:enter', function () {
          if (!n) return noty(t('pet_locked_hint'));
          selectToy(ty.id);
          playWithToy(ty.id);
          redraw();
        });
        grid.append(focusable(tile));
      });
      body.append(grid);
      var tr = section(t('pet_trinkets'));
      var tg = $('<div class="lpet-row lpet-row--wrap"></div>');
      var has = false;
      for (var k in S.inventory.trinkets) {
        has = true;
        tg.append('<div class="lpet-chip">' + iconHTML(k, 3) + ' ' + escape$1(itemName(k)) + ' x' + S.inventory.trinkets[k] + '</div>');
      }
      if (!has) tg.append('<div class="lpet-note">' + escape$1(t('pet_trinkets_empty')) + '</div>');
      tr.append(tg);
    }

    // ---------- 6. Достижения ----------

    function drawAchievements() {
      var S = get();
      var snap = statsSnapshot();
      var done = 0;
      ACHIEVEMENTS.forEach(function (a) {
        if (S.achievements[a.id]) done++;
      });
      var s = section(t('pet_tab_achievements') + ' (' + done + '/' + ACHIEVEMENTS.length + ')');
      var st = $('<div class="lpet-note lpet-note--grid"></div>');
      st.append('<div>' + escape$1(t('pet_stat_views')) + ': ' + snap.views + '</div>');
      st.append('<div>' + escape$1(t('pet_stat_movies')) + ': ' + snap.movies + '</div>');
      st.append('<div>' + escape$1(t('pet_stat_episodes')) + ': ' + snap.episodes + '</div>');
      st.append('<div>' + escape$1(t('pet_stat_hours')) + ': ' + Math.round((snap.watchMinutes || 0) / 6) / 10 + '</div>');
      st.append('<div>' + escape$1(t('pet_stat_trailers')) + ': ' + snap.trailers + '</div>');
      st.append('<div>' + escape$1(t('pet_stat_pets')) + ': ' + snap.pets + '</div>');
      genres().forEach(function (g) {
        if (snap['genre_' + g.id]) st.append('<div>' + escape$1(t('genre_' + g.id)) + ': ' + snap['genre_' + g.id] + '</div>');
      });
      s.append(st);
      var list = $('<div class="lpet-ach-list"></div>');
      var sorted = ACHIEVEMENTS.slice().sort(function (a, b) {
        return (S.achievements[a.id] ? 1 : 0) - (S.achievements[b.id] ? 1 : 0);
      });
      sorted.forEach(function (a) {
        var pr = achievementProgress(a, snap);
        var el = $('<div class="lpet-ach selector' + (pr.done ? ' lpet-ach--done' : '') + '"></div>');
        el.append('<div class="lpet-ach__icon">' + iconHTML(pr.done ? 'trophy' : 'lock', 3) + '</div>');
        var mid = $('<div class="lpet-ach__mid"></div>');
        mid.append('<div class="lpet-ach__name">' + escape$1(t(a.id)) + '</div>');
        mid.append('<div class="lpet-ach__desc">' + escape$1(t(a.id + '_d')) + '</div>');
        mid.append(bar('', pr.value / pr.goal * 100, pr.done ? '#5fd38a' : '#ffd23d', pr.value + ' / ' + pr.goal));
        el.append(mid);
        el.append('<div class="lpet-ach__reward">' + escape$1(t('pet_reward')) + ':<br>' + escape$1(rewardText(a.reward)) + (pr.done ? '<br><span class="lpet-dim">' + formatDate(S.achievements[a.id]) + '</span>' : '') + '</div>');
        list.append(focusable(el));
      });
      body.append(list);
    }
    function rewardText(r) {
      if (!r) return '';
      if (r.item) return itemName(r.item);
      if (r.toy) return itemName(r.toy);
      if (r.treat) return itemName(r.treat) + ' x' + (r.count || 1);
      if (r.capsule) return itemName('capsule');
      return '';
    }

    // ---------- 7. Подарки ----------

    // ---------- Спорт и погода ----------
    // Качалка прямо в меню: выбрал упражнение — жми ОК на пульте (или кликай по питомцу),
    // каждое нажатие — один повтор; 10 повторов — подход, за подход растут характеристики.
    var gymKind = 'lift';
    var GYM = {
      lift: {
        idle: 'tr_lift_down',
        rep: 'tr_lift_up',
        ms: 420
      },
      pushups: {
        idle: 'tr_push_up',
        rep: 'tr_push_down',
        ms: 300
      },
      box: {
        idle: 'tr_box_a',
        rep: 'tr_box_b',
        ms: 260
      },
      rope: {
        idle: 'tr_rope_down',
        rep: 'tr_rope_up',
        ms: 300
      },
      run: {
        idle: 'tr_run',
        rep: 'tr_run',
        ms: 200
      },
      stretch: {
        idle: 'tr_stretch_a',
        rep: 'tr_stretch_b',
        ms: 700
      }
    };
    var GYM_SET = 10;
    function drawSport() {
      var p = active();
      var fit = fitness(p);
      var fs0 = section(t('fit_section') + ' — ' + t('fit_title_' + fit.level));

      // выбор упражнения (без ухода с этой страницы)
      var krow = $('<div class="lpet-row"></div>');
      ['lift', 'pushups', 'box', 'rope', 'run', 'stretch'].forEach(function (k) {
        var kb = button(t('fit_do_' + k), function () {
          gymKind = k;
          krow.find('.lpet-btn').removeClass('lpet-btn--accent');
          kb.addClass('lpet-btn--accent');
          setKind();
        }, k === gymKind ? 'lpet-btn--accent' : '');
        krow.append(kb);
      });
      fs0.append(krow);

      // сцена: питомец, груша, счётчик; сама сцена — кнопка (ОК / клик = повтор)
      var stage = focusable($('<div class="lpet-gym selector"></div>'));
      var pic = $('<div class="lpet-gym__pet"></div>');
      var bagEl = $('<div class="lpet-gym__bag"></div>');
      var floor = $('<div class="lpet-gym__floor"></div>');
      var counter = $('<div class="lpet-gym__count"></div>');
      var hint = $('<div class="lpet-gym__hint"></div>').text(t('gym_hint'));
      stage.append(floor, bagEl, pic, counter, hint);
      fs0.append(stage);
      var names = [];
      for (var gk in GYM) {
        if (names.indexOf(GYM[gk].idle) < 0) names.push(GYM[gk].idle);
        if (names.indexOf(GYM[gk].rep) < 0) names.push(GYM[gk].rep);
      }
      names.push('tr_tired', 'tr_flex');
      var sheet = buildSheet(p, p.stage, 6, names);
      var cv = document.createElement('canvas');
      cv.width = sheet.fw;
      cv.height = sheet.fh;
      var cx = cv.getContext('2d');
      pic.append(cv);
      pic.css({
        width: cv.width + 'px',
        marginLeft: -Math.round(cv.width / 2) + 'px'
      });
      stage.css('height', 'calc(' + cv.height + 'px + 3.4em)');
      var cur = GYM[gymKind].idle;
      var fi = 0;
      var backT = null;
      function paint() {
        var fr = sheet.frames[cur] || sheet.frames[GYM[gymKind].idle];
        var x = fr[fi % fr.length];
        cx.clearRect(0, 0, cv.width, cv.height);
        cx.drawImage(sheet.canvas, x.x, x.y, x.w, x.h, 0, 0, x.w, x.h);
      }
      function show(name, ms) {
        clearTimeout(backT);
        cur = name;
        fi = 0;
        paint();
        if (ms) backT = setTimeout(function () {
          cur = GYM[gymKind].idle;
          fi = 0;
          paint();
        }, ms);
      }
      every(function () {
        fi++;
        paint();
      }, 380);
      pic.css('transform', 'scaleX(' + (1 + fit.level * 0.04) + ')');
      var reps = 0;
      var lastRep = 0;
      function updCount() {
        counter.html('<b>' + reps + '</b> / ' + GYM_SET);
      }
      function setKind() {
        reps = 0;
        updCount();
        stage.toggleClass('lpet-gym--box', gymKind === 'box');
        stage.toggleClass('lpet-gym--run', gymKind === 'run');
        show(GYM[gymKind].idle);
      }
      function pop(text, cls) {
        var e = $('<div class="lpet-gym__pop ' + (cls || '') + '"></div>').text(text);
        e.css({
          left: 35 + Math.random() * 30 + '%'
        });
        stage.append(e);
        setTimeout(function () {
          e.remove();
        }, 1100);
      }
      function rep() {
        var g = GYM[gymKind];
        var tn = Date.now();
        if (tn - lastRep < 110) return;
        lastRep = tn;
        var chk = canTrain(p);
        if (!chk.ok) {
          show('tr_tired', 1800);
          pop(t('fit_no_' + chk.why), 'lpet-gym__pop--bad');
          return;
        }
        reps++;
        if (gymKind === 'run') {
          fi++;
          paint();
          floor.css('background-position', -reps * 37 + 'px 0');
        } else show(g.rep, g.ms);
        if (gymKind === 'box') {
          bagEl.removeClass('lpet-gym__bag--hit');
          void bagEl[0].offsetWidth;
          bagEl.addClass('lpet-gym__bag--hit');
          pop('💥');
        } else if (gymKind === 'rope') {
          pic.removeClass('lpet-gym__pet--jump');
          void pic[0].offsetWidth;
          pic.addClass('lpet-gym__pet--jump');
        }
        if (reps % 3 === 0) pop('💦');
        updCount();
        if (reps >= GYM_SET) {
          var r = train(gymKind, p);
          reps = 0;
          if (!r) return;
          var parts = [];
          for (var k in r.gain) if (r.gain[k]) parts.push('+' + r.gain[k] + ' ' + t('fit_' + k));
          pop(parts.join(', '), 'lpet-gym__pop--big');
          var nf = fitness(p);
          setBar(barStr, nf.str, String(nf.str));
          setBar(barSta, nf.sta, String(nf.sta));
          setBar(barAgi, nf.agi, String(nf.agi));
          setBar(barEn, p.energy);
          setBar(barFull, p.fullness);
          pic.css('transform', 'scaleX(' + (1 + nf.level * 0.04) + ')');
          if (r.levelUp) {
            fs0.find('.lpet-section__title').first().text(t('fit_section') + ' — ' + t('fit_title_' + nf.level));
            setTimeout(function () {
              pop('💪 ' + t('fit_title_' + nf.level), 'lpet-gym__pop--big');
            }, 900);
          }
          setTimeout(function () {
            show('tr_flex', 1300);
          }, g.ms + 50);
        }
      }
      stage.on('hover:enter', rep);
      setKind();
      var fb = $('<div class="lpet-bars lpet-bars--3"></div>');
      var barStr = bar(t('fit_str'), fit.str, '#ff5a4f', String(fit.str));
      var barSta = bar(t('fit_sta'), fit.sta, '#5fd38a', String(fit.sta));
      var barAgi = bar(t('fit_agi'), fit.agi, '#3bd5ff', String(fit.agi));
      fb.append(barStr, barSta, barAgi);
      fs0.append(fb);
      fb = $('<div class="lpet-bars"></div>');
      var barEn = bar(t('pet_energy'), p.energy, '#4fa3ff');
      var barFull = bar(t('pet_fullness'), p.fullness, '#ff9f43');
      fb.append(barEn, barFull);
      fs0.append(fb);
      fs0.append('<div class="lpet-dim">' + escape$1(t('fit_hint')) + '</div>');
      var orow = $('<div class="lpet-row"></div>');
      orow.append(button(t('gym_on_screen'), function () {
        var chk = canTrain(p);
        if (!chk.ok) return noty(t('fit_no_' + chk.why));
        backToMain(function () {
          runTraining(gymKind);
        });
      }));
      fs0.append(orow);
      function setBar(el, v, right) {
        v = clamp(Math.round(v), 0, 100);
        el.find('.lpet-bar__fill').css('width', v + '%');
        el.find('.lpet-bar__head span').eq(1).text(right != null ? right : v + '%');
      }
      var st = settings();
      var ws = section(t('wx_now'));
      var wtxt = st.weather ? weatherText() : '';
      ws.append('<div class="lpet-big-text">' + escape$1(st.weather ? wtxt || t('wx_loading') : t('wx_off')) + '</div>');
      var wrow = $('<div class="lpet-row"></div>');
      if (st.weather && wtxt) wrow.append(button(t('wx_show'), function () {
        backToMain(function () {
          runWeather();
        });
      }, 'lpet-btn--accent'));
      wrow.append(button(t('set_weather_city') + ': ' + t('wx_city_' + st.weatherCity), function () {
        select(t('set_weather_city'), wxCities().map(function (c) {
          return {
            title: t('wx_city_' + c),
            v: c,
            selected: c === st.weatherCity
          };
        }), function (it) {
          setSetting('weatherCity', it.v);
          later(redraw, 2500);
          redraw();
        });
      }));
      wrow.append(button(st.weather ? t('wx_turn_off') : t('wx_turn_on'), function () {
        setSetting('weather', !st.weather);
        later(redraw, 2500);
        redraw();
      }));
      ws.append(wrow);
      ws.append('<div class="lpet-dim">' + escape$1(t('set_weather_d')) + '</div>');
    }
    function drawGifts() {
      var S = get();
      var s = section(t('pet_tab_gifts'));
      var server = serverEnabled();
      s.append('<div class="lpet-note">' + escape$1(server ? t('pet_gift_server_on') : t('pet_gift_server_off')) + '</div>');
      var row = $('<div class="lpet-row"></div>');
      row.append(button(t('pet_gift_send'), function () {
        if (S.pets.length <= 1) return noty(t('pet_gift_last'));
        select(t('pet_gift_send'), S.pets.map(function (p) {
          return {
            title: p.name,
            subtitle: t('breed_' + p.breed) + ' · ' + t('pet_level') + ' ' + p.level,
            id: p.id
          };
        }), function (it) {
          giftPet(pet(it.id));
        });
      }, 'lpet-btn--accent', 'gift'));
      row.append(button(t('pet_gift_receive'), function () {
        Lampa.Input.edit({
          title: t('pet_gift_enter_code'),
          value: '',
          free: true,
          nosave: true
        }, function (v) {
          backToContent();
          v = String(v || '').trim();
          if (!v) return;
          var spId = specialCodeId(v);
          if (spId) {
            var sp = redeemSpecial(v, t('pet_name_' + spId));
            giftResult(sp);
            if (sp.pet) later(function () {
              select(t('pet_special_got').replace('{n}', sp.pet.name), [{
                title: t('pet_make_active'),
                go: true
              }, {
                title: t('pet_later')
              }], function (it) {
                if (it.go) setActive(sp.pet.id);
                redraw();
              });
            }, 900);
            return;
          }
          if (v.indexOf('LP1-') === 0) {
            var r = receiveOffline(v);
            giftResult(r);
          } else if (!serverEnabled()) {
            // сервер не настроен — значит, это просто неверный промокод
            noty(t('pet_gift_err_badcode'));
          } else {
            claimServer(v, giftResult);
          }
        });
      }, '', 'capsule'));
      if (server) row.append(button(t('pet_gift_refresh'), function () {
        refreshStatuses(function () {
          redraw();
        });
      }, '', 'sparkle'));
      s.append(row);
      var s2 = section(t('pet_gift_sent'));
      var l2 = $('<div class="lpet-list"></div>');
      if (!S.gifts.sent.length) l2.append('<div class="lpet-note">—</div>');
      S.gifts.sent.forEach(function (g) {
        var it = $('<div class="lpet-list__item selector"></div>');
        it.html('<span class="lpet-dim">' + formatDate(g.ts) + '</span> ' + escape$1(g.name) + ' (' + escape$1(t('breed_' + g.breed)) + ') · ' + escape$1(g.mode === 'server' ? t('pet_gift_status_' + (g.status || 'pending')) + ' · ' + g.code : t('pet_gift_offline')));
        it.on('hover:enter', function () {
          if (g.mode === 'server' && g.status === 'pending') {
            select(g.name, [{
              title: t('pet_gift_show_code')
            }, {
              title: t('pet_gift_cancel'),
              cancel: true
            }], function (x) {
              if (x.cancel) cancelServer(g, function (r) {
                if (r.error) noty(t('pet_gift_err_' + r.error) || r.error);else noty(t('pet_gift_cancelled'));
                redraw();
              });else showCode(g.code, true);
            });
          } else if (g.mode === 'offline') showCode(g.code, false);
        });
        l2.append(focusable(it));
      });
      s2.append(l2);
      var s3 = section(t('pet_gift_received'));
      var l3 = $('<div class="lpet-list"></div>');
      if (!S.gifts.received.length) l3.append('<div class="lpet-note">—</div>');
      S.gifts.received.forEach(function (g) {
        l3.append('<div class="lpet-list__item"><span class="lpet-dim">' + formatDate(g.ts) + '</span> ' + escape$1(g.name) + ' (' + escape$1(t('breed_' + g.breed)) + ')</div>');
      });
      s3.append(l3);
      var s4 = section(t('pet_gift_how'));
      s4.append('<div class="lpet-note">' + escape$1(t('pet_gift_how_text')) + '</div>');
    }
    function giftResult(r) {
      if (r.error) noty(t('pet_gift_err_' + r.error) !== 'pet_gift_err_' + r.error ? t('pet_gift_err_' + r.error) : r.error);else {
        noty(t('pet_gift_got').replace('{n}', r.pet.name));
        react('return', {});
      }
      redraw();
    }
    function giftPet(p) {
      if (!p) return;
      if (get().pets.length <= 1) return noty(t('pet_gift_last'));
      var server = serverEnabled();
      select(t('pet_gift_confirm').replace('{n}', p.name), [{
        title: server ? t('pet_gift_via_server') : t('pet_gift_via_code'),
        go: true,
        subtitle: server ? '' : t('pet_gift_offline_warn')
      }, {
        title: t('pet_cancel')
      }], function (it) {
        if (!it.go) return;
        if (server) {
          giftServer(p.id, function (r) {
            if (r.error) return noty(t('pet_gift_err_' + r.error) !== 'pet_gift_err_' + r.error ? t('pet_gift_err_' + r.error) : r.error);
            showCode(r.code, true);
            redraw();
          });
        } else {
          var r = giftOffline(p.id);
          if (r.error) return noty(t('pet_gift_err_' + r.error));
          showCode(r.code, false);
          redraw();
        }
      });
    }
    function showCode(code, short) {
      var box = $('<div class="lpet-modal"><div class="lpet-code' + (short ? ' lpet-code--short' : '') + '">' + escape$1(code) + '</div><div class="lpet-note">' + escape$1(short ? t('pet_gift_code_short') : t('pet_gift_code_long')) + '</div></div>');
      var buttons = [];
      if (Lampa.Utils && Lampa.Utils.copyTextToClipboard) buttons.push({
        name: t('pet_copy'),
        onSelect: function onSelect() {
          Lampa.Utils.copyTextToClipboard(code, function () {
            noty(t('pet_copied'));
          }, function () {});
        }
      });
      Lampa.Modal.open({
        title: t('pet_gift_code'),
        html: box,
        size: 'medium',
        buttons: buttons.length ? buttons : undefined,
        onBack: function onBack() {
          Lampa.Modal.close();
          backToContent();
        }
      });
    }

    // ---------- 8. Настройки ----------

    function drawSettings() {
      var st = settings();
      var s = section(t('pet_tab_settings'));
      var list = $('<div class="lpet-settings"></div>');
      s.append(list);
      function row(label, value, onEnter, descr) {
        var r = $('<div class="lpet-set selector"><div class="lpet-set__l"><div class="lpet-set__name">' + escape$1(label) + '</div>' + (descr ? '<div class="lpet-set__descr">' + escape$1(descr) + '</div>' : '') + '</div><div class="lpet-set__v">' + escape$1(value) + '</div></div>');
        r.on('hover:enter', function () {
          onEnter(r);
        });
        list.append(focusable(r));
        return r;
      }
      function toggle(name, label, descr) {
        row(label, st[name] ? t('pet_on') : t('pet_off'), function () {
          setSetting(name, !st[name]);
          if (name === 'voice') voiceToggle();
          redraw();
        }, descr);
      }
      function choice(name, label, options, descr) {
        var cur = null;
        options.forEach(function (o) {
          if (o.v === st[name]) cur = o.title;
        });
        row(label, cur || String(st[name]), function () {
          select(label, options.map(function (o) {
            return {
              title: o.title,
              v: o.v,
              selected: o.v === st[name]
            };
          }), function (it) {
            setSetting(name, it.v);
            redraw();
          });
        }, descr);
      }
      toggle('enabled', t('set_enabled'), t('set_enabled_d'));
      choice('size', t('set_size'), [{
        v: 'small',
        title: t('set_size_small')
      }, {
        v: 'auto',
        title: t('set_auto')
      }, {
        v: 'large',
        title: t('set_size_large')
      }]);
      choice('fps', t('set_fps'), [{
        v: 'auto',
        title: t('set_auto')
      }, {
        v: '30',
        title: '30'
      }, {
        v: '20',
        title: '20'
      }, {
        v: '12',
        title: t('set_fps_eco')
      }], t('set_fps_d'));
      toggle('sounds', t('set_sounds'));
      choice('volume', t('set_volume'), [10, 25, 40, 60, 80, 100].map(function (v) {
        return {
          v: v,
          title: v + '%'
        };
      }));
      choice('home', t('set_home'), [{
        v: 'banners',
        title: t('set_home_banners')
      }, {
        v: 'floor',
        title: t('set_home_floor')
      }], t('set_home_d'));
      choice('mischief', t('set_mischief'), [{
        v: 'off',
        title: t('set_mischief_off')
      }, {
        v: 'rare',
        title: t('set_mischief_rare')
      }, {
        v: 'normal',
        title: t('set_mischief_normal')
      }, {
        v: 'often',
        title: t('set_mischief_often')
      }], t('set_mischief_d'));
      choice('companions', t('pet_companions'), [0, 1, 2].map(function (v) {
        return {
          v: v,
          title: String(v)
        };
      }), t('set_companions_d'));
      toggle('trailerBuddy', t('set_trailer'), t('set_trailer_d'));
      if (voiceSupported()) toggle('voice', t('set_voice'), t('set_voice_d'));
      toggle('pointer', t('set_pointer'), t('set_pointer_d'));
      var s2 = section(t('set_behavior'));
      list = $('<div class="lpet-settings"></div>');
      s2.append(list);
      toggle('allowRoam', t('set_roam'));
      toggle('allowClimb', t('set_climb'));
      toggle('allowScratch', t('set_scratch'));
      toggle('allowNudge', t('set_nudge'));
      toggle('allowTitles', t('set_titles'));
      toggle('allowGenre', t('set_genre'));
      toggle('weather', t('set_weather'), t('set_weather_d'));
      choice('weatherCity', t('set_weather_city'), wxCities().map(function (c) {
        return {
          v: c,
          title: t('wx_city_' + c)
        };
      }));
      row(isSleeping() ? t('pet_do_wake') : t('pet_do_sleep'), '', function () {
        if (isSleeping()) return wakeUp$1(), redraw();
        select(t('pet_do_sleep'), [{
          title: '30 ' + t('pet_unit_m'),
          m: 30
        }, {
          title: '1 ' + t('pet_unit_h'),
          m: 60
        }, {
          title: '3 ' + t('pet_unit_h'),
          m: 180
        }, {
          title: '8 ' + t('pet_unit_h'),
          m: 480
        }], function (it) {
          putToSleep(it.m);
          redraw();
        });
      }, t('set_sleep_d'));
      row(isHidden() ? t('pet_do_show') : t('pet_do_hide'), '', toggleHidden, t('set_hide_d'));
      var s3 = section(t('set_data'));
      list = $('<div class="lpet-settings"></div>');
      s3.append(list);
      row(t('set_gift_server'), st.giftServer || t('pet_off'), function () {
        Lampa.Input.edit({
          title: t('set_gift_server'),
          value: st.giftServer || '',
          free: true,
          nosave: true
        }, function (v) {
          backToContent();
          v = String(v || '').trim();
          if (!v) {
            setSetting('giftServer', '');
            return redraw();
          }
          ping(v, function (ok) {
            if (ok) {
              setSetting('giftServer', v);
              noty(t('set_gift_server_ok'));
            } else noty(t('set_gift_server_fail'));
            redraw();
          });
        });
      }, t('set_gift_server_d'));
      row(t('set_export'), '', function () {
        var code = exportString(get());
        var box = $('<div class="lpet-modal"><div class="lpet-note">' + escape$1(t('set_export_d')) + '</div><textarea class="lpet-export" readonly>' + escape$1(code) + '</textarea></div>');
        var btns = [];
        if (Lampa.Utils && Lampa.Utils.copyTextToClipboard) btns.push({
          name: t('pet_copy'),
          onSelect: function onSelect() {
            Lampa.Utils.copyTextToClipboard(code, function () {
              noty(t('pet_copied'));
            }, function () {});
          }
        });
        Lampa.Modal.open({
          title: t('set_export'),
          html: box,
          size: 'large',
          buttons: btns.length ? btns : undefined,
          onBack: function onBack() {
            Lampa.Modal.close();
            backToContent();
          }
        });
      });
      row(t('set_import'), '', function () {
        Lampa.Input.edit({
          title: t('set_import'),
          value: '',
          free: true,
          nosave: true
        }, function (v) {
          backToContent();
          if (!v) return;
          var obj = null;
          try {
            obj = JSON.parse(v);
          } catch (e) {}
          if (obj && replaceState(obj)) noty(t('set_import_ok'));else noty(t('set_import_fail'));
          redraw();
        });
      });
      row(t('set_reset'), '', function () {
        select(t('set_reset_confirm'), [{
          title: t('pet_cancel')
        }, {
          title: t('set_reset_yes'),
          yes: true
        }], function (it) {
          if (!it.yes) return;
          resetAll();
          noty(t('set_reset_done'));
          redraw();
        });
      }, t('set_reset_d'));
      body.append('<div class="lpet-note lpet-dim">Lampa Pet v' + (typeof LAMPA_PET_VERSION !== 'undefined' ? LAMPA_PET_VERSION : 'dev') + '</div>');
    }
    function voiceToggle() {
      if (settings().voice) {
        var ok = voiceStart(function () {
          react('voice');
        });
        if (!ok) noty(t('set_voice_fail'));
      } else voiceStop();
    }

    // ---------- Контракт компонента Lampa ----------

    function onChange() {
      if (!alive) return;
      clearTimeout(self._chg);
      self._chg = setTimeout(function () {
        // во время ввода/выбора не перерисовываем
        var name = Lampa.Controller.enabled().name;
        if (name === 'content') redraw();
      }, 400);
    }
    this.create = function () {
      buildTabs();
      draw();
      var ev = ['change', 'fed', 'view', 'grow', 'levelup', 'achievement', 'pet-added'];
      ev.forEach(function (n) {
        busListeners.push([n, bus.on(n, onChange)]);
      });
      menuMode(true);
      setTimeout(function () {
        if (alive) tabTalk(tab, true);
      }, 500);
      busListeners.push(['fed', bus.on('fed', function () {
        if (tab !== 'pet') menuSay('pet_m_yum', 'eat', 1800);
      })]);
      busListeners.push(['petted', bus.on('petted', function (r) {
        if (tab !== 'pet') menuSay(r && r.annoyed ? 'pet_m_dont' : null, r && r.annoyed ? 'hiss' : 'pet', 2000);
      })]);
      busListeners.push(['active', bus.on('active', function () {
        if (alive) makeBuddy();
      })]);
      try {
        if (this.activity && this.activity.loader) this.activity.loader(false);
      } catch (e) {}
      return this.render();
    };
    this.start = function () {
      Lampa.Controller.add('content', {
        toggle: function toggle() {
          Lampa.Controller.collectionSet(html);
          Lampa.Controller.collectionFocus(last || false, html);
        },
        left: function left() {
          if (Navigator.canmove('left')) Navigator.move('left');else Lampa.Controller.toggle('menu');
        },
        right: function right() {
          if (Navigator.canmove('right')) Navigator.move('right');
        },
        up: function up() {
          if (Navigator.canmove('up')) Navigator.move('up');else Lampa.Controller.toggle('head');
        },
        down: function down() {
          if (Navigator.canmove('down')) Navigator.move('down');
        },
        back: function back() {
          Lampa.Activity.backward();
        }
      });
      Lampa.Controller.toggle('content');
      menuMode(true);
    };
    this.pause = function () {
      menuMode(false);
    };
    this.stop = function () {
      menuMode(false);
    };
    this.render = function () {
      return html;
    };
    this.destroy = function () {
      alive = false;
      clearTimers();
      clearInterval(idleTalk);
      if (buddyTimer) clearInterval(buddyTimer);
      busListeners.forEach(function (l) {
        bus.off(l[0], l[1]);
      });
      menuMode(false);
      scroll.destroy();
      html.remove();
    };
  }
  function openMenu(tabId) {
    Lampa.Activity.push({
      url: '',
      title: 'Lampa Pet',
      component: 'lampa_pet',
      page: 1,
      tab: tabId || 'pet'
    });
  }

  // LAMPA PET — точка входа плагина.
  // Подключает модель, мир, учёт просмотров и меню к Lampa через проверенные API:
  // Lampa.Listener (app/full/activity), Lampa.Player.listener, Lampa.PlayerVideo.listener,
  // Lampa.Keypad.listener, Lampa.Component, Lampa.Activity, Lampa.Head.addIcon, Lampa.SettingsApi,
  // Lampa.Select, Lampa.Noty, Lampa.Controller, Lampa.Storage, Lampa.Lang.

  var PAW_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">' + '<rect x="4" y="7" width="3" height="4"/><rect x="9" y="4" width="3" height="4"/><rect x="13" y="4" width="3" height="4"/>' + '<rect x="18" y="7" width="3" height="4"/><rect x="8" y="12" width="9" height="3"/><rect x="7" y="15" width="11" height="4"/>' + '<rect x="9" y="19" width="7" height="2"/></svg>';
  function noty(text) {
    try {
      if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(text);
    } catch (e) {}
  }
  function fmt(s, map) {
    for (var k in map) s = s.split('{' + k + '}').join(map[k]);
    return s;
  }
  function injectCss() {
    if (document.getElementById('lampa-pet-style')) return;
    var st = document.createElement('style');
    st.id = 'lampa-pet-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ---------- Учёт просмотров ----------

  function bindViewing() {
    on('onStart', function () {
      setSuppressed('player', true);
    });
    on('onTrailer', function (on) {
      if (on) setSuppressed('player', true);
      setTrailerMode(on);
    });
    on('onReturn', function (s) {
      setSuppressed('player', false);
      if (s.trailer) return;
      var p = active();
      if (s.result) {
        // засчитанный просмотр: питомец ест, показываем, сколько он получил
        setTimeout(function () {
          feedScene(null, s.result, '+' + s.result.food);
        }, 700);
        noty(fmt(t('pet_noty_view'), {
          n: p.name,
          f: s.result.food
        }));
      } else {
        if (s.duplicate) noty(t('pet_noty_dup'));
        react('return', {
          long: s.watched > 40 * 60
        });
      }
    });
    init$3();
  }

  // ---------- Lampa: события интерфейса ----------

  function bindLampa() {
    Lampa.Listener.follow('full', function (e) {
      if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
      setLastCard(e.data.movie);
      invalidate();
      var mv = e.data.movie;
      var prev = rememberOpen(mv);
      setTimeout(function () {
        react('card-open', {
          genres: detectGenres(mv),
          id: mv.id,
          title: mv.title || mv.name || '',
          rating: +mv.vote_average || 0,
          opened: prev ? prev.n : 0,
          watched: wasWatched(mv.id)
        });
      }, 600);
    });
    Lampa.Listener.follow('activity', function (e) {
      invalidate();
      if (e && e.type === 'start') {
        var o = e.object || {};
        sectionEnter({
          component: e.component || o.component,
          type: o.type,
          url: o.url,
          title: o.title
        });
      }
    });
    if (Lampa.Keypad && Lampa.Keypad.listener) {
      Lampa.Keypad.listener.follow('keydown', function (e) {
        if (!visible()) return;
        react('key', {
          enter: e && e.code === 13
        });
      });
    }
  }

  // ---------- Меню, шапка, настройки ----------

  function quickMenu() {
    var prev = 'content';
    try {
      prev = Lampa.Controller.enabled().name;
    } catch (e) {}
    var p = active();
    var kib = kibbleReadyIn(p);
    var items = [{
      title: t('pet_do_pet'),
      a: 'pet'
    }, {
      title: kib ? t('pet_kibble_wait').replace('{t}', Math.ceil(kib / 60000) + ' ' + t('pet_unit_m')) : t('pet_do_feed'),
      a: 'feed',
      ghost: !!kib
    }, {
      title: t('pet_do_play'),
      a: 'play'
    }, {
      title: isSleeping() ? t('pet_do_wake') : t('pet_do_sleep'),
      a: 'sleep'
    }, {
      title: isHidden() ? t('pet_do_show') : t('pet_do_hide'),
      a: 'hide'
    }, stashCount() ? {
      title: t('pet_return_items').replace('{n}', stashCount()),
      a: 'return'
    } : null, {
      title: t('set_open_menu'),
      a: 'menu'
    }].filter(Boolean);
    Lampa.Select.show({
      title: p.name,
      items: items,
      onSelect: function onSelect(it) {
        Lampa.Controller.toggle(prev);
        if (it.a === 'pet') petActor();else if (it.a === 'feed') {
          var r = feedKibble(p);
          if (r) feedScene(null, r, '+' + r.food);
        } else if (it.a === 'play') playWithToy(get().selectedToy || 'toy_ball');else if (it.a === 'sleep') {
          if (isSleeping()) wakeUp$1();else putToSleep(60);
        } else if (it.a === 'hide') {
          if (isHidden()) {
            if (!settings().enabled) setSetting('enabled', true);
            hideFor(0);
          } else hideFor(30);
        } else if (it.a === 'return') returnItems();else if (it.a === 'menu') openMenu('pet');
      },
      onBack: function onBack() {
        Lampa.Controller.toggle(prev);
      }
    });
  }
  function addMenuItem() {
    var li = $('<li class="menu__item selector lpet-menu-icon"><div class="menu__ico">' + PAW_SVG + '</div><div class="menu__text">' + t('pet_menu_title') + '</div></li>');
    li.on('hover:enter', function () {
      openMenu('pet');
    });
    var list = $('.menu .menu__list').eq(0);
    if (list.length) list.append(li);
  }
  function addHeadIcon() {
    try {
      if (Lampa.Head && Lampa.Head.addIcon) {
        var el = Lampa.Head.addIcon(PAW_SVG, quickMenu);
        if (el && el.addClass) el.addClass('lpet-head-icon');
      }
    } catch (e) {
      log('head icon error', e);
    }
  }
  function addSettings() {
    if (!Lampa.SettingsApi || !Lampa.SettingsApi.addComponent) return;
    Lampa.SettingsApi.addComponent({
      component: 'lampa_pet',
      name: t('pet_menu_title'),
      icon: PAW_SVG
    });
    // Настройка «Включено» хранится в модели питомца; поле Lampa синхронизируем с ней
    try {
      Lampa.Storage.set('lampa_pet_enabled', !!settings().enabled, true);
    } catch (e) {}
    Lampa.SettingsApi.addParam({
      component: 'lampa_pet',
      param: {
        name: 'lampa_pet_enabled',
        type: 'trigger',
        default: true
      },
      field: {
        name: t('set_enabled'),
        description: t('set_enabled_d')
      },
      onChange: function onChange(v) {
        setSetting('enabled', v === true || v === 'true');
      }
    });
    Lampa.SettingsApi.addParam({
      component: 'lampa_pet',
      param: {
        name: 'lampa_pet_return',
        type: 'button'
      },
      field: {
        name: t('pet_return_btn'),
        description: t('pet_return_btn_d')
      },
      onChange: function onChange() {
        var n = returnItems();
        noty(n ? t('pet_returned').replace('{n}', n) : t('pet_nothing_stolen'));
      }
    });
    Lampa.SettingsApi.addParam({
      component: 'lampa_pet',
      param: {
        name: 'lampa_pet_open',
        type: 'button'
      },
      field: {
        name: t('set_open_menu'),
        description: t('pet_menu_descr')
      },
      onChange: function onChange() {
        openMenu('settings');
      }
    });
  }

  // ---------- Уведомления модели ----------

  function bindNotices() {
    bus.on('achievement', function (d) {
      noty(fmt(t('pet_noty_achievement'), {
        a: t(d.id)
      }));
    });
    bus.on('grow', function (d) {
      noty(fmt(t('pet_noty_grow'), {
        n: d.pet.name,
        s: t('pet_stage_' + d.to)
      }));
    });
    bus.on('recovered', function () {
      noty(t('pet_noty_recovered'));
    });
    bus.on('settings', function (d) {
      if (d.name === 'voice') applyVoice();
      if (d.name === 'enabled') {
        try {
          Lampa.Storage.set('lampa_pet_enabled', !!d.value, true);
        } catch (e) {}
      }
    });
  }
  function applyVoice() {
    if (settings().voice && voiceSupported()) {
      voiceStart(function () {
        if (visible()) react('voice');
      });
    } else voiceStop();
  }

  // ---------- Запуск ----------

  var started = false;
  function start() {
    if (started) return;
    started = true;
    try {
      injectCss();
      registerLampa();
      bindNotices();
      var S = init$5();
      var firstRun = !!S.firstRun;
      init$4(settings);
      init();
      bindViewing();
      bindLampa();
      Lampa.Component.add('lampa_pet', PetMenu);
      addMenuItem();
      addHeadIcon();
      addSettings();
      if (settings().voice) applyVoice();
      if (firstRun) {
        setTimeout(function () {
          noty(fmt(t('pet_noty_welcome'), {
            n: active().name
          }));
        }, 2500);
      }
      window.addEventListener('beforeunload', function () {
        flush();
      });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) flush();
      });
      log('started', LAMPA_PET_VERSION);
    } catch (e) {
      // Ошибка плагина не должна ломать Lampa
      started = false;
      if (window.console) console.error('[LampaPet] start failed', e);
    }
  }
  function boot() {
    if (window.lampa_pet_ready) return;
    window.lampa_pet_ready = true;
    window.LampaPet = {
      version: LAMPA_PET_VERSION,
      registerGenre: registerGenre,
      registerBehavior: registerBehavior,
      openMenu: openMenu,
      state: state,
      world: world$1,
      icon: iconHTML
    };
    if (window.appready) start();else {
      Lampa.Listener.follow('app', function (e) {
        if (e.type === 'ready') start();
      });
    }
  }

  // Обычно Lampa загружает плагины, когда window.Lampa уже есть. Если скрипт подключён раньше
  // (например, тегом в index.html), ждём появления Lampa (до 60 с).
  if (window.Lampa && window.Lampa.Listener) boot();else {
    var waited = 0;
    var waitTimer = setInterval(function () {
      waited += 250;
      if (window.Lampa && window.Lampa.Listener) {
        clearInterval(waitTimer);
        boot();
      } else if (waited > 60000) clearInterval(waitTimer);
    }, 250);
  }

})();
