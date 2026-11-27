/*!
 * LAMPA PET v1.0.0 — Living Virtual Companion for Lampa
 * Standalone ES5 Plugin (Zero External Dependencies)
 * Compatible with Android TV, Smart TV (Tizen/WebOS), TV Boxes & Browsers
 * Built from modular src/ sources via build.js
 */
(function () {
    'use strict';

    var LP_EMBEDDED_CSS = "/* ==========================================================================\n   LAMPA PET 2.0 — Pixel-Art Cat Styles, 15-State Animations & Native Hub UI\n   ========================================================================== */\n\n.lp-stage {\n    position: fixed;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    pointer-events: none !important;\n    z-index: 42;\n    overflow: hidden;\n    -webkit-transform: translateZ(0);\n    transform: translateZ(0);\n}\n\n.lp-stage.lp-hidden { display: none !important; }\n.lp-stage.lp-paused * {\n    -webkit-animation-play-state: paused !important;\n    animation-play-state: paused !important;\n}\n\n/* Pet NEVER intercepts clicks or remote navigation */\n.lp-pet {\n    position: absolute;\n    left: 0;\n    top: 0;\n    width: 154px;\n    height: 135px;\n    pointer-events: none !important;\n    user-select: none;\n    -webkit-user-select: none;\n    will-change: transform;\n    -webkit-transition: opacity 0.35s ease;\n    transition: opacity 0.35s ease;\n}\n\n.lp-pet.lp-hiding { opacity: 0.72; }\n\n.lp-pet-inner {\n    position: relative;\n    width: 100%;\n    height: 100%;\n    -webkit-transform-origin: 50% 92%;\n    transform-origin: 50% 92%;\n    -webkit-transition: -webkit-transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);\n    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.lp-pet.lp-dir-right .lp-pet-flip {\n    -webkit-transform: scaleX(-1);\n    transform: scaleX(-1);\n}\n\n.lp-pet-flip {\n    width: 100%;\n    height: 100%;\n    -webkit-transition: -webkit-transform 0.2s ease;\n    transition: transform 0.2s ease;\n}\n\n.lp-pet-svg {\n    width: 100%;\n    height: 100%;\n    display: block;\n    overflow: visible;\n    image-rendering: pixelated;\n    image-rendering: crisp-edges;\n    filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.58));\n}\n\n/* 3-Day Health States */\n.lp-pet.lp-health-lonely .lp-pet-svg { filter: saturate(0.74) drop-shadow(0 6px 12px rgba(0, 0, 0, 0.55)); }\n.lp-pet.lp-health-dying .lp-pet-svg {\n    filter: saturate(0.32) brightness(0.88) drop-shadow(0 0 12px rgba(255, 71, 87, 0.55));\n    -webkit-animation: lp-shiver 0.5s ease-in-out infinite;\n    animation: lp-shiver 0.5s ease-in-out infinite;\n}\n.lp-pet.lp-health-dead .lp-pet-svg {\n    opacity: 0.6;\n    filter: grayscale(0.92) brightness(1.12) drop-shadow(0 0 14px rgba(130, 220, 255, 0.5));\n}\n\n@-webkit-keyframes lp-shiver { 0%, 100% { -webkit-transform: translateX(0); } 25% { -webkit-transform: translateX(-1.5px); } 75% { -webkit-transform: translateX(1.5px); } }\n@keyframes lp-shiver { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-1.5px); } 75% { transform: translateX(1.5px); } }\n\n/* Decorative Pixel Butterfly */\n.lp-butterfly {\n    position: fixed;\n    width: 28px;\n    height: 24px;\n    pointer-events: none;\n    z-index: 43;\n    -webkit-animation: lp-flutter 0.35s ease-in-out infinite;\n    animation: lp-flutter 0.35s ease-in-out infinite;\n}\n.lp-butterfly svg { width: 100%; height: 100%; display: block; }\n@-webkit-keyframes lp-flutter { 0%, 100% { -webkit-transform: translateY(0) scaleY(1); } 50% { -webkit-transform: translateY(-4px) scaleY(0.75); } }\n@keyframes lp-flutter { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-4px) scaleY(0.75); } }\n\n/* Pixel Paw Prints */\n.lp-pawprint {\n    position: fixed;\n    width: 20px;\n    height: 17px;\n    pointer-events: none;\n    z-index: 41;\n    -webkit-animation: lp-paw-fade 3.2s ease-out forwards;\n    animation: lp-paw-fade 3.2s ease-out forwards;\n}\n.lp-pawprint svg { width: 100%; height: 100%; display: block; }\n@-webkit-keyframes lp-paw-fade { 0% { opacity: 0.85; } 70% { opacity: 0.5; } 100% { opacity: 0; } }\n@keyframes lp-paw-fade { 0% { opacity: 0.85; } 70% { opacity: 0.5; } 100% { opacity: 0; } }\n\n/* Poster Claw Scratch Marks */\n.lp-scratch-fx {\n    position: fixed;\n    width: 74px;\n    height: 74px;\n    pointer-events: none;\n    z-index: 43;\n    -webkit-animation: lp-scratch-pop 4.2s ease-out forwards;\n    animation: lp-scratch-pop 4.2s ease-out forwards;\n}\n.lp-scratch-fx svg { width: 100%; height: 100%; display: block; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.75)); }\n@-webkit-keyframes lp-scratch-pop {\n    0% { opacity: 0; -webkit-transform: scale(0.45); }\n    12% { opacity: 1; -webkit-transform: scale(1.06); }\n    80% { opacity: 0.85; }\n    100% { opacity: 0; -webkit-transform: scale(0.95); }\n}\n@keyframes lp-scratch-pop {\n    0% { opacity: 0; transform: scale(0.45); }\n    12% { opacity: 1; transform: scale(1.06); }\n    80% { opacity: 0.85; }\n    100% { opacity: 0; transform: scale(0.95); }\n}\n\n/* Thought / Status Bubble */\n.lp-bubble {\n    position: absolute;\n    left: 50%;\n    bottom: 98%;\n    -webkit-transform: translateX(-50%) translateY(8px) scale(0.85);\n    transform: translateX(-50%) translateY(8px) scale(0.85);\n    background: rgba(18, 21, 29, 0.94);\n    border: 1px solid rgba(165, 94, 234, 0.55);\n    color: #f6f7fb;\n    font-size: 12px;\n    font-weight: 600;\n    line-height: 1.3;\n    padding: 5px 10px;\n    border-radius: 10px;\n    white-space: nowrap;\n    max-width: 230px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    opacity: 0;\n    pointer-events: none;\n    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5);\n    -webkit-transition: opacity 0.25s ease, -webkit-transform 0.25s ease;\n    transition: opacity 0.25s ease, transform 0.25s ease;\n}\n.lp-bubble.lp-bubble-show { opacity: 1; -webkit-transform: translateX(-50%) translateY(0) scale(1); transform: translateX(-50%) translateY(0) scale(1); }\n\n/* Floating Pixel Particles */\n.lp-fx-layer { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }\n.lp-fx-item {\n    position: absolute; left: 60%; top: 4%;\n    font-family: monospace, sans-serif; font-size: 15px; font-weight: 900; color: #ffffff;\n    text-shadow: 2px 2px 0 #11131b, -1px -1px 0 #11131b;\n    opacity: 0;\n    -webkit-animation: lp-fx-float 1.85s ease-out forwards;\n    animation: lp-fx-float 1.85s ease-out forwards;\n}\n@-webkit-keyframes lp-fx-float { 0% { opacity: 0; -webkit-transform: translate(-50%, 6px) scale(0.75); } 20% { opacity: 1; } 100% { opacity: 0; -webkit-transform: translate(-30%, -36px) scale(1.2); } }\n@keyframes lp-fx-float { 0% { opacity: 0; transform: translate(-50%, 6px) scale(0.75); } 20% { opacity: 1; } 100% { opacity: 0; transform: translate(-30%, -36px) scale(1.2); } }\n\n/* ==========================================================================\n   SVG Part Keyframes for All 15 FSM States & Sub-Animations\n   ========================================================================== */\n.lp-pet-svg .lp-body-group,\n.lp-pet-svg .lp-sleep-group {\n    -webkit-transform-origin: 64px 92px;\n    transform-origin: 64px 92px;\n    -webkit-animation: lp-breathe 3.2s ease-in-out infinite;\n    animation: lp-breathe 3.2s ease-in-out infinite;\n}\n.lp-pet-svg .lp-head-group { -webkit-transform-origin: 37px 62px; transform-origin: 37px 62px; }\n.lp-pet-svg .lp-tail { -webkit-transform-origin: 96px 72px; transform-origin: 96px 72px; -webkit-animation: lp-tail-sway 2.6s ease-in-out infinite; animation: lp-tail-sway 2.6s ease-in-out infinite; }\n.lp-pet-svg .lp-hanging-tail { -webkit-transform-origin: 24px 60px; transform-origin: 24px 60px; -webkit-animation: lp-hang-sway 3.6s ease-in-out infinite; animation: lp-hang-sway 3.6s ease-in-out infinite; }\n.lp-pet-svg .lp-eyes-open { -webkit-transform-origin: 36px 60px; transform-origin: 36px 60px; -webkit-animation: lp-blink 4.6s ease-in-out infinite; animation: lp-blink 4.6s ease-in-out infinite; }\n.lp-pet-svg .lp-eyes-closed,\n.lp-pet-svg .lp-eyes-happy,\n.lp-pet-svg .lp-eyes-wide { opacity: 0; }\n\n@-webkit-keyframes lp-breathe { 0%, 100% { -webkit-transform: translateY(0) scaleY(1); } 50% { -webkit-transform: translateY(-1.5px) scaleY(1.018); } }\n@keyframes lp-breathe { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-1.5px) scaleY(1.018); } }\n@-webkit-keyframes lp-tail-sway { 0%, 100% { -webkit-transform: rotate(-5deg); } 50% { -webkit-transform: rotate(8deg); } }\n@keyframes lp-tail-sway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(8deg); } }\n@-webkit-keyframes lp-hang-sway { 0%, 100% { -webkit-transform: rotate(-4deg); } 50% { -webkit-transform: rotate(5deg); } }\n@keyframes lp-hang-sway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(5deg); } }\n@-webkit-keyframes lp-blink { 0%, 93%, 100% { -webkit-transform: scaleY(1); } 96% { -webkit-transform: scaleY(0.1); } }\n@keyframes lp-blink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }\n\n/* Walking & Running */\n.lp-pet.lp-state-walking .lp-body-group,\n.lp-pet.lp-state-exploring .lp-body-group { -webkit-animation: lp-walk-bob 0.42s ease-in-out infinite; animation: lp-walk-bob 0.42s ease-in-out infinite; }\n.lp-pet.lp-state-walking .lp-paw-left,\n.lp-pet.lp-state-exploring .lp-paw-left { -webkit-animation: lp-paw-a 0.42s ease-in-out infinite; animation: lp-paw-a 0.42s ease-in-out infinite; }\n.lp-pet.lp-state-walking .lp-paw-right,\n.lp-pet.lp-state-exploring .lp-paw-right { -webkit-animation: lp-paw-b 0.42s ease-in-out infinite; animation: lp-paw-b 0.42s ease-in-out infinite; }\n\n.lp-pet.lp-state-running .lp-body-group { -webkit-animation: lp-run-bob 0.24s ease-in-out infinite; animation: lp-run-bob 0.24s ease-in-out infinite; }\n.lp-pet.lp-state-running .lp-paw-left { -webkit-animation: lp-paw-a 0.24s ease-in-out infinite; animation: lp-paw-a 0.24s ease-in-out infinite; }\n.lp-pet.lp-state-running .lp-paw-right { -webkit-animation: lp-paw-b 0.24s ease-in-out infinite; animation: lp-paw-b 0.24s ease-in-out infinite; }\n\n@-webkit-keyframes lp-walk-bob { 0%, 100% { -webkit-transform: translateY(0); } 50% { -webkit-transform: translateY(-3px); } }\n@keyframes lp-walk-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }\n@-webkit-keyframes lp-run-bob { 0%, 100% { -webkit-transform: translateY(0) rotate(-3deg); } 50% { -webkit-transform: translateY(-6px) rotate(3deg); } }\n@keyframes lp-run-bob { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-6px) rotate(3deg); } }\n@-webkit-keyframes lp-paw-a { 0%, 100% { -webkit-transform: translateX(0); } 50% { -webkit-transform: translateX(-5px) translateY(-2px); } }\n@keyframes lp-paw-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-5px) translateY(-2px); } }\n@-webkit-keyframes lp-paw-b { 0%, 100% { -webkit-transform: translateX(-5px) translateY(-2px); } 50% { -webkit-transform: translateX(0); } }\n@keyframes lp-paw-b { 0%, 100% { transform: translateX(-5px) translateY(-2px); } 50% { transform: translateX(0); } }\n\n/* Jumping & Climbing */\n.lp-pet.lp-state-jumping .lp-body-group,\n.lp-pet.lp-state-climbing .lp-body-group { -webkit-animation: lp-jump 0.65s ease-in-out infinite; animation: lp-jump 0.65s ease-in-out infinite; }\n@-webkit-keyframes lp-jump { 0%, 100% { -webkit-transform: translateY(0); } 45% { -webkit-transform: translateY(-22px) rotate(-4deg); } }\n@keyframes lp-jump { 0%, 100% { transform: translateY(0); } 45% { transform: translateY(-22px) rotate(-4deg); } }\n\n/* Playing (yarn ball / chase tail) */\n.lp-pet.lp-state-playing .lp-paw-right { -webkit-animation: lp-paw-swipe 0.36s ease-in-out infinite; animation: lp-paw-swipe 0.36s ease-in-out infinite; }\n.lp-pet.lp-state-playing .lp-yarn-ball { -webkit-animation: lp-yarn-roll 0.72s ease-in-out infinite; animation: lp-yarn-roll 0.72s ease-in-out infinite; }\n.lp-pet.lp-sub-chase_tail .lp-body-group { -webkit-animation: lp-spin-chase 0.55s ease-in-out infinite; animation: lp-spin-chase 0.55s ease-in-out infinite; }\n@-webkit-keyframes lp-paw-swipe { 0%, 100% { -webkit-transform: translateY(0); } 50% { -webkit-transform: translateY(-10px) translateX(-5px); } }\n@keyframes lp-paw-swipe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px) translateX(-5px); } }\n@-webkit-keyframes lp-yarn-roll { 0%, 100% { -webkit-transform: translateX(0); } 50% { -webkit-transform: translateX(-7px); } }\n@keyframes lp-yarn-roll { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-7px); } }\n@-webkit-keyframes lp-spin-chase { 0%, 100% { -webkit-transform: scaleX(1) translateY(0); } 50% { -webkit-transform: scaleX(-1) translateY(-6px); } }\n@keyframes lp-spin-chase { 0%, 100% { transform: scaleX(1) translateY(0); } 50% { transform: scaleX(-1) translateY(-6px); } }\n\n/* Grooming (washing face) & Sneeze & Scratch */\n.lp-pet.lp-sub-groom .lp-paw-right { -webkit-animation: lp-groom-paw 0.7s ease-in-out infinite; animation: lp-groom-paw 0.7s ease-in-out infinite; }\n.lp-pet.lp-sub-groom .lp-eyes-open { opacity: 0; }\n.lp-pet.lp-sub-groom .lp-eyes-closed { opacity: 1; }\n@-webkit-keyframes lp-groom-paw { 0%, 100% { -webkit-transform: translateY(0); } 50% { -webkit-transform: translateY(-18px) translateX(-2px); } }\n@keyframes lp-groom-paw { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-18px) translateX(-2px); } }\n\n.lp-pet.lp-sub-scratch .lp-body-group { -webkit-animation: lp-scratch-swipe 0.3s ease-in-out infinite; animation: lp-scratch-swipe 0.3s ease-in-out infinite; }\n.lp-pet.lp-sub-scratch .lp-paw-right { -webkit-animation: lp-paw-swipe 0.3s ease-in-out infinite; animation: lp-paw-swipe 0.3s ease-in-out infinite; }\n@-webkit-keyframes lp-scratch-swipe { 0%, 100% { -webkit-transform: translateY(0); } 50% { -webkit-transform: translateY(-6px) rotate(6deg); } }\n@keyframes lp-scratch-swipe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px) rotate(6deg); } }\n\n/* Scared (startle hop + wide eyes) */\n.lp-pet.lp-state-scared .lp-eyes-open { opacity: 0; }\n.lp-pet.lp-state-scared .lp-eyes-wide { opacity: 1; }\n.lp-pet.lp-state-scared .lp-body-group { -webkit-animation: lp-scared-hop 0.45s ease-out infinite; animation: lp-scared-hop 0.45s ease-out infinite; }\n@-webkit-keyframes lp-scared-hop { 0%, 100% { -webkit-transform: translateY(0) scaleY(1); } 30% { -webkit-transform: translateY(-16px) scaleY(1.08); } 60% { -webkit-transform: translateX(-4px); } }\n@keyframes lp-scared-hop { 0%, 100% { transform: translateY(0) scaleY(1); } 30% { transform: translateY(-16px) scaleY(1.08); } 60% { transform: translateX(-4px); } }\n\n/* Celebrating / Happy / Wave */\n.lp-pet.lp-state-celebrating .lp-eyes-open,\n.lp-pet.lp-sub-wave .lp-eyes-open { opacity: 0; }\n.lp-pet.lp-state-celebrating .lp-eyes-happy,\n.lp-pet.lp-sub-wave .lp-eyes-happy { opacity: 1; }\n.lp-pet.lp-state-celebrating .lp-body-group { -webkit-animation: lp-happy-bounce 0.55s ease-in-out infinite; animation: lp-happy-bounce 0.55s ease-in-out infinite; }\n.lp-pet.lp-sub-wave .lp-paw-right { -webkit-animation: lp-paw-swipe 0.5s ease-in-out infinite; animation: lp-paw-swipe 0.5s ease-in-out infinite; }\n@-webkit-keyframes lp-happy-bounce { 0%, 100% { -webkit-transform: translateY(0) rotate(-3deg); } 50% { -webkit-transform: translateY(-12px) rotate(3deg); } }\n@keyframes lp-happy-bounce { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-12px) rotate(3deg); } }\n\n/* Curious / Watching / Reacting */\n.lp-pet.lp-state-curious .lp-head-group,\n.lp-pet.lp-state-reacting .lp-head-group { -webkit-transform: rotate(-8deg); transform: rotate(-8deg); }\n\n/* Sleeping */\n.lp-pet.lp-state-sleeping .lp-eyes-open { opacity: 0; -webkit-animation: none; animation: none; }\n.lp-pet.lp-state-sleeping .lp-eyes-closed { opacity: 1; }\n\n/* Level-Up & Growth Toast */\n.lp-levelup-toast {\n    position: fixed; right: 28px; top: 76px; z-index: 95;\n    display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 16px;\n    background: linear-gradient(135deg, rgba(24, 22, 42, 0.96), rgba(44, 24, 54, 0.96));\n    border: 1px solid rgba(165, 94, 234, 0.65); box-shadow: 0 18px 42px rgba(0,0,0,0.68);\n    color: #fff; max-width: 390px; pointer-events: none; opacity: 0;\n    -webkit-transform: translateY(-16px) scale(0.94); transform: translateY(-16px) scale(0.94);\n    -webkit-transition: opacity 0.35s ease, -webkit-transform 0.35s ease; transition: opacity 0.35s ease, transform 0.35s ease;\n}\n.lp-levelup-toast.lp-toast-show { opacity: 1; -webkit-transform: translateY(0) scale(1); transform: translateY(0) scale(1); }\n.lp-toast-badge {\n    width: 44px; height: 44px; border-radius: 12px;\n    background: linear-gradient(135deg, #a55eea, #ff4757);\n    display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; color: #fff; flex-shrink: 0;\n}\n.lp-toast-title { font-size: 15px; font-weight: 700; color: #ffd166; margin-bottom: 2px; }\n.lp-toast-desc { font-size: 13px; color: rgba(255,255,255,0.88); line-height: 1.35; }\n\n/* ==========================================================================\n   Native Lampa Menu Component Hub (LAMPA PET — 6 Full Sections, D-Pad Ready)\n   ========================================================================== */\n.lp-hub {\n    width: 100%;\n    min-height: 100%;\n    padding: 18px 28px 48px;\n    box-sizing: border-box;\n    color: #f3f5fa;\n    font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n}\n\n.lp-hub-top {\n    display: flex;\n    align-items: center;\n    gap: 20px;\n    padding: 18px 22px;\n    border-radius: 18px;\n    background: linear-gradient(135deg, rgba(36, 28, 56, 0.92), rgba(18, 20, 30, 0.96));\n    border: 1px solid rgba(165, 94, 234, 0.35);\n    margin-bottom: 18px;\n    flex-wrap: wrap;\n}\n\n.lp-hub-avatar {\n    width: 112px;\n    height: 100px;\n    border-radius: 16px;\n    background: radial-gradient(circle at 50% 45%, rgba(165, 94, 234, 0.25), rgba(14, 16, 24, 0.95));\n    border: 1px solid rgba(165, 94, 234, 0.42);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n}\n.lp-hub-avatar svg { width: 96px; height: 86px; }\n\n.lp-hub-info { flex: 1; min-width: 220px; }\n.lp-hub-title-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 4px; }\n.lp-hub-name { font-size: 24px; font-weight: 800; color: #ffffff; }\n.lp-lvl-pill {\n    font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px;\n    background: linear-gradient(135deg, #a55eea, #ff4757); color: #ffffff;\n}\n.lp-stage-pill {\n    font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 999px;\n    background: rgba(255, 255, 255, 0.1); color: #ffd166;\n}\n.lp-hub-sub { font-size: 13px; color: rgba(255, 255, 255, 0.72); margin-bottom: 10px; }\n\n.lp-bar-row { display: flex; gap: 16px; flex-wrap: wrap; }\n.lp-bar-col { flex: 1; min-width: 180px; }\n.lp-xp-bar-wrap { width: 100%; height: 8px; border-radius: 999px; background: rgba(255,255,255,0.1); overflow: hidden; margin-bottom: 4px; }\n.lp-xp-bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #a55eea, #70e4ff); }\n.lp-hp-bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #2ed573, #7bed9f); }\n.lp-hp-bar-fill.lp-hp-warn { background: linear-gradient(90deg, #ffa502, #ffd166); }\n.lp-hp-bar-fill.lp-hp-crit { background: linear-gradient(90deg, #ff4757, #ff6b81); }\n.lp-xp-label { font-size: 12px; color: rgba(255,255,255,0.68); display: flex; justify-content: space-between; }\n\n/* 6 Section Tabs */\n.lp-hub-tabs {\n    display: flex;\n    gap: 8px;\n    margin-bottom: 18px;\n    flex-wrap: wrap;\n}\n.lp-tab-btn {\n    padding: 10px 16px;\n    font-size: 14px;\n    font-weight: 700;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.06);\n    color: rgba(255, 255, 255, 0.78);\n    cursor: pointer;\n    border: 2px solid transparent;\n}\n.lp-tab-btn.lp-active {\n    background: rgba(165, 94, 234, 0.24);\n    color: #ffffff;\n    border-color: rgba(165, 94, 234, 0.65);\n}\n\n.lp-focusable.focus,\n.lp-focusable:hover {\n    background: rgba(255, 255, 255, 0.16) !important;\n    border-color: #ffd166 !important;\n    color: #ffffff !important;\n    box-shadow: 0 0 0 2px rgba(255, 209, 102, 0.35);\n    outline: none;\n}\n\n/* Grids & Cards */\n.lp-grid-2 { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; margin-bottom: 16px; }\n.lp-grid-3 { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 10px; margin-bottom: 16px; }\n\n.lp-card-btn {\n    padding: 13px 15px;\n    border-radius: 13px;\n    background: rgba(255, 255, 255, 0.055);\n    border: 2px solid rgba(255, 255, 255, 0.08);\n    color: #f3f5fa;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n}\n.lp-card-btn.lp-equipped { background: rgba(165, 94, 234, 0.18); border-color: rgba(165, 94, 234, 0.55); }\n.lp-card-btn.lp-locked { opacity: 0.52; }\n.lp-card-btn.lp-danger { background: rgba(255, 71, 87, 0.14); border-color: rgba(255, 71, 87, 0.35); color: #ff9b9b; }\n\n.lp-item-name { font-size: 14px; font-weight: 700; color: #ffffff; }\n.lp-item-sub { font-size: 12px; color: rgba(255, 255, 255, 0.64); margin-top: 3px; }\n.lp-item-tag { font-size: 12px; font-weight: 700; padding: 4px 9px; border-radius: 8px; background: rgba(255,255,255,0.09); color: #ffd166; flex-shrink: 0; }\n\n.lp-cat-pills { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 14px; }\n.lp-cat-pill {\n    padding: 7px 13px; border-radius: 999px; font-size: 12px; font-weight: 700;\n    background: rgba(255, 255, 255, 0.06); border: 2px solid rgba(255, 255, 255, 0.08);\n    color: rgba(255, 255, 255, 0.8); cursor: pointer;\n}\n.lp-cat-pill.lp-active { background: rgba(165, 94, 234, 0.28); border-color: #a55eea; color: #ffffff; }\n\n.lp-section-title { font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: rgba(255,255,255,0.52); margin: 14px 0 9px; font-weight: 700; }\n\n.lp-stat-box {\n    padding: 13px 15px; border-radius: 13px;\n    background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-stat-val { font-size: 20px; font-weight: 800; color: #ffd166; }\n.lp-stat-lbl { font-size: 12px; color: rgba(255, 255, 255, 0.65); margin-top: 3px; }\n\n.lp-history-row {\n    display: flex; justify-content: space-between; align-items: center;\n    padding: 9px 12px; border-radius: 10px; background: rgba(255, 255, 255, 0.04); margin-bottom: 6px; font-size: 13px;\n}\n.lp-history-xp { color: #7bed9f; font-weight: 700; margin-left: 10px; }\n\n/* Evolution Collection Grid (15 Levels) */\n.lp-evo-card {\n    padding: 12px; border-radius: 13px; text-align: center;\n    background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.09);\n}\n.lp-evo-card.lp-unlocked { border-color: rgba(165, 94, 234, 0.55); background: rgba(165, 94, 234, 0.14); }\n.lp-evo-card.lp-locked { opacity: 0.45; }\n.lp-evo-lvl { font-size: 11px; font-weight: 800; color: #ffd166; margin-bottom: 3px; }\n.lp-evo-title { font-size: 14px; font-weight: 700; color: #ffffff; margin-bottom: 3px; }\n.lp-evo-desc { font-size: 11px; color: rgba(255, 255, 255, 0.65); }\n";

    /* ==================== wardrobe.js ==================== */

    /* ==========================================================================
       LAMPA PET 2.0 — 15-Level Evolution Ranks & Pixel-Art Layered Wardrobe
       9 Categories: collar, bow, hat, glasses, scarf, costume, headphones, festive, rare
       All items render directly on the pixel-art cat in crispEdges vector layers.
       ========================================================================== */
    
    var LP_EVOLUTION_RANKS = [
        { level: 1,  title: 'Котёнок',        desc: 'Только поселился в Lampa' },
        { level: 2,  title: 'Подросток',      desc: 'Начинает исследовать постеры' },
        { level: 3,  title: 'Игривый',        desc: 'Обожает клубок и царапать карточки' },
        { level: 4,  title: 'Активный',       desc: 'Ловит бабочек и прыгает по краям' },
        { level: 5,  title: 'Любопытный',     desc: 'Заглядывает в настройки и поиск' },
        { level: 6,  title: 'Уютный',         desc: 'Открыт красный уютный шарф' },
        { level: 7,  title: 'Стильный',       desc: 'Открыты гогглы и золотой медальон' },
        { level: 8,  title: 'Путешественник', desc: 'Открыт рюкзак кинопутешественника' },
        { level: 9,  title: 'Геймер',         desc: 'Открыты фиолетовые наушники и худи' },
        { level: 10, title: 'Зимний',         desc: 'Открыта зимняя шапка с помпоном' },
        { level: 11, title: 'Городской',      desc: 'Открыта фиолетовая кепка назад' },
        { level: 12, title: 'Исследователь',  desc: 'Открыта жилетка исследователя' },
        { level: 13, title: 'Элитный',        desc: 'Открыт чёрно-золотой элитный плащ' },
        { level: 14, title: 'Легендарный',    desc: 'Открыт звёздный капюшон и плащ мага' },
        { level: 15, title: 'Максимальный',   desc: 'Корона и королевская мантия кинолегенды' }
    ];
    
    var LP_WARDROBE_CATEGORIES = [
        { id: 'collar',     title: 'Ошейники' },
        { id: 'bow',        title: 'Бантики' },
        { id: 'hat',        title: 'Шапки' },
        { id: 'glasses',    title: 'Очки' },
        { id: 'scarf',      title: 'Шарфы' },
        { id: 'costume',    title: 'Костюмы' },
        { id: 'headphones', title: 'Наушники' },
        { id: 'festive',    title: 'Праздничные' },
        { id: 'rare',       title: 'Редкие' }
    ];
    
    /* Pixel-art SVG items aligned to cat neck/body (neck ~x:42-58,y:64) and head (anchor group at x:14..60,y:36..76) */
    var LP_WARDROBE_CATALOG = [
        /* --- ОШЕЙНИКИ (collar) --- */
        {
            id: 'collar_red',
            category: 'collar',
            name: 'Классический красный ошейник',
            rarity: 'Обычный',
            unlockLevel: 1,
            unlockText: 'Открыто с самого начала',
            svg: '<g class="lp-w-collar">' +
                 '<rect x="42" y="64" width="16" height="6" fill="#11131b"/>' +
                 '<rect x="44" y="65" width="12" height="4" fill="#d63031"/>' +
                 '</g>'
        },
        {
            id: 'collar_gold_medal',
            category: 'collar',
            name: 'Ошейник с золотым медальоном',
            rarity: 'Необычный',
            unlockLevel: 7,
            unlockText: 'Достигните 7 уровня (Стильный)',
            svg: '<g class="lp-w-collar">' +
                 '<rect x="42" y="64" width="16" height="6" fill="#11131b"/>' +
                 '<rect x="44" y="65" width="12" height="4" fill="#3c2a4d"/>' +
                 '<rect x="43" y="69" width="6" height="6" fill="#11131b"/>' +
                 '<rect x="44" y="70" width="4" height="4" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'collar_neon',
            category: 'collar',
            name: 'Неоновый ошейник',
            rarity: 'Редкий',
            unlockLevel: 9,
            unlockText: 'Достигните 9 уровня (Геймер)',
            svg: '<g class="lp-w-collar">' +
                 '<rect x="42" y="64" width="16" height="6" fill="#11131b"/>' +
                 '<rect x="44" y="65" width="12" height="4" fill="#00d2d3"/>' +
                 '<rect x="48" y="66" width="4" height="2" fill="#ffffff"/>' +
                 '</g>'
        },
    
        /* --- БАНТИКИ (bow) --- */
        {
            id: 'bow_red',
            category: 'bow',
            name: 'Красный бантик',
            rarity: 'Обычный',
            unlockLevel: 1,
            unlockText: 'Открыто с самого начала',
            svg: '<g class="lp-w-bow">' +
                 '<rect x="54" y="52" width="16" height="16" fill="#11131b"/>' +
                 '<rect x="56" y="54" width="5" height="6" fill="#ff4757"/>' +
                 '<rect x="63" y="54" width="5" height="6" fill="#d63031"/>' +
                 '<rect x="60" y="56" width="4" height="4" fill="#a4161a"/>' +
                 '<rect x="57" y="61" width="4" height="6" fill="#d63031"/>' +
                 '<rect x="63" y="61" width="4" height="7" fill="#ff4757"/>' +
                 '</g>'
        },
        {
            id: 'bow_purple',
            category: 'bow',
            name: 'Фиолетовый бантик Lampa',
            rarity: 'Необычный',
            unlockLevel: 3,
            unlockText: 'Достигните 3 уровня (Игривый)',
            svg: '<g class="lp-w-bow">' +
                 '<rect x="54" y="52" width="16" height="16" fill="#11131b"/>' +
                 '<rect x="56" y="54" width="5" height="6" fill="#a55eea"/>' +
                 '<rect x="63" y="54" width="5" height="6" fill="#8854d0"/>' +
                 '<rect x="60" y="56" width="4" height="4" fill="#ffd166"/>' +
                 '<rect x="57" y="61" width="4" height="6" fill="#8854d0"/>' +
                 '<rect x="63" y="61" width="4" height="7" fill="#a55eea"/>' +
                 '</g>'
        },
        {
            id: 'bow_gold',
            category: 'bow',
            name: 'Золотой бант премьеры',
            rarity: 'Редкий',
            unlockLevel: 11,
            unlockText: 'Достигните 11 уровня (Городской)',
            svg: '<g class="lp-w-bow">' +
                 '<rect x="54" y="52" width="16" height="16" fill="#11131b"/>' +
                 '<rect x="56" y="54" width="5" height="6" fill="#ffd166"/>' +
                 '<rect x="63" y="54" width="5" height="6" fill="#f6b93b"/>' +
                 '<rect x="60" y="56" width="4" height="4" fill="#e58e26"/>' +
                 '<rect x="57" y="61" width="4" height="6" fill="#f6b93b"/>' +
                 '<rect x="63" y="61" width="4" height="7" fill="#ffd166"/>' +
                 '</g>'
        },
    
        /* --- ШАПКИ (hat, drawn in head coordinates x:14..60, y:24..48) --- */
        {
            id: 'hat_winter_beanie',
            category: 'hat',
            name: 'Зимняя шапка с помпоном',
            rarity: 'Необычный',
            unlockLevel: 10,
            unlockText: 'Достигните 10 уровня (Зимний)',
            svg: '<g class="lp-w-hat">' +
                 '<rect x="16" y="34" width="42" height="14" fill="#11131b"/>' +
                 '<rect x="18" y="36" width="38" height="10" fill="#c0392b"/>' +
                 '<rect x="22" y="30" width="30" height="8" fill="#11131b"/>' +
                 '<rect x="24" y="32" width="26" height="6" fill="#e74c3c"/>' +
                 '<rect x="18" y="42" width="38" height="4" fill="#922b21"/>' +
                 '<rect x="46" y="24" width="10" height="10" fill="#11131b"/>' +
                 '<rect x="48" y="26" width="6" height="6" fill="#f5f6fa"/>' +
                 '</g>'
        },
        {
            id: 'hat_urban_cap',
            category: 'hat',
            name: 'Городская кепка назад',
            rarity: 'Редкий',
            unlockLevel: 11,
            unlockText: 'Достигните 11 уровня (Городской)',
            svg: '<g class="lp-w-hat">' +
                 '<rect x="16" y="34" width="44" height="12" fill="#11131b"/>' +
                 '<rect x="18" y="36" width="38" height="8" fill="#5f4b8b"/>' +
                 '<rect x="48" y="40" width="18" height="6" fill="#11131b"/>' +
                 '<rect x="50" y="42" width="14" height="3" fill="#46366b"/>' +
                 '<rect x="28" y="38" width="10" height="3" fill="#a55eea"/>' +
                 '</g>'
        },
        {
            id: 'hat_mage_hood',
            category: 'hat',
            name: 'Капюшон звёздного мага',
            rarity: 'Эпический',
            unlockLevel: 14,
            unlockText: 'Достигните 14 уровня (Легендарный)',
            svg: '<g class="lp-w-hat">' +
                 '<rect x="12" y="34" width="50" height="14" fill="#11131b"/>' +
                 '<rect x="14" y="36" width="46" height="10" fill="#4b2d7f"/>' +
                 '<rect x="14" y="44" width="46" height="3" fill="#c56cf0"/>' +
                 '<rect x="34" y="37" width="5" height="5" fill="#ffd166"/>' +
                 '</g>'
        },
    
        /* --- ОЧКИ (glasses, head coords y:42..64) --- */
        {
            id: 'glasses_3d',
            category: 'glasses',
            name: '3D-очки кинотеатра',
            rarity: 'Обычный',
            unlockLevel: 1,
            unlockText: 'Открыто с самого начала',
            svg: '<g class="lp-w-glasses">' +
                 '<rect x="18" y="54" width="16" height="10" fill="#11131b"/>' +
                 '<rect x="20" y="56" width="12" height="6" fill="#00d2d3"/>' +
                 '<rect x="38" y="54" width="16" height="10" fill="#11131b"/>' +
                 '<rect x="40" y="56" width="12" height="6" fill="#ff4757"/>' +
                 '<rect x="34" y="56" width="4" height="3" fill="#f5f6fa"/>' +
                 '</g>'
        },
        {
            id: 'glasses_goggles',
            category: 'glasses',
            name: 'Стильные гогглы на лоб',
            rarity: 'Необычный',
            unlockLevel: 7,
            unlockText: 'Достигните 7 уровня (Стильный)',
            svg: '<g class="lp-w-glasses">' +
                 '<rect x="16" y="42" width="42" height="10" fill="#11131b"/>' +
                 '<rect x="20" y="44" width="12" height="6" fill="#5f27cd"/>' +
                 '<rect x="22" y="45" width="4" height="2" fill="#ffffff"/>' +
                 '<rect x="40" y="44" width="12" height="6" fill="#5f27cd"/>' +
                 '<rect x="42" y="45" width="4" height="2" fill="#ffffff"/>' +
                 '<rect x="32" y="46" width="8" height="3" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'glasses_cyber',
            category: 'glasses',
            name: 'Кибер-визор',
            rarity: 'Редкий',
            unlockLevel: 12,
            unlockText: 'Достигните 12 уровня (Исследователь)',
            svg: '<g class="lp-w-glasses">' +
                 '<rect x="16" y="53" width="42" height="10" fill="#11131b"/>' +
                 '<rect x="18" y="55" width="38" height="6" fill="#00d2d3"/>' +
                 '<rect x="22" y="56" width="14" height="2" fill="#ffffff"/>' +
                 '</g>'
        },
    
        /* --- ШАРФЫ (scarf) --- */
        {
            id: 'scarf_red',
            category: 'scarf',
            name: 'Красный уютный шарф',
            rarity: 'Обычный',
            unlockLevel: 6,
            unlockText: 'Достигните 6 уровня (Уютный)',
            svg: '<g class="lp-w-scarf">' +
                 '<rect x="38" y="64" width="24" height="10" fill="#11131b"/>' +
                 '<rect x="40" y="66" width="20" height="6" fill="#d63031"/>' +
                 '<rect x="42" y="72" width="10" height="14" fill="#11131b"/>' +
                 '<rect x="44" y="72" width="6" height="12" fill="#e74c3c"/>' +
                 '<rect x="44" y="80" width="6" height="2" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'scarf_plaid',
            category: 'scarf',
            name: 'Шарф в клетку',
            rarity: 'Необычный',
            unlockLevel: 8,
            unlockText: 'Достигните 8 уровня (Путешественник)',
            svg: '<g class="lp-w-scarf">' +
                 '<rect x="38" y="64" width="24" height="10" fill="#11131b"/>' +
                 '<rect x="40" y="66" width="20" height="6" fill="#2d6a4f"/>' +
                 '<rect x="42" y="72" width="10" height="14" fill="#11131b"/>' +
                 '<rect x="44" y="72" width="6" height="12" fill="#40916c"/>' +
                 '<rect x="44" y="76" width="6" height="2" fill="#f4a261"/>' +
                 '</g>'
        },
        {
            id: 'scarf_neon',
            category: 'scarf',
            name: 'Неоновый шарф',
            rarity: 'Редкий',
            unlockLevel: 10,
            unlockText: 'Достигните 10 уровня (Зимний)',
            svg: '<g class="lp-w-scarf">' +
                 '<rect x="38" y="64" width="24" height="10" fill="#11131b"/>' +
                 '<rect x="40" y="66" width="20" height="6" fill="#5f27cd"/>' +
                 '<rect x="42" y="72" width="10" height="14" fill="#11131b"/>' +
                 '<rect x="44" y="72" width="6" height="12" fill="#a55eea"/>' +
                 '<rect x="44" y="79" width="6" height="2" fill="#00d2d3"/>' +
                 '</g>'
        },
    
        /* --- КОСТЮМЫ (costume) --- */
        {
            id: 'costume_backpack',
            category: 'costume',
            name: 'Рюкзак путешественника',
            rarity: 'Необычный',
            unlockLevel: 8,
            unlockText: 'Достигните 8 уровня (Путешественник)',
            svg: '<g class="lp-w-costume">' +
                 '<rect x="64" y="48" width="24" height="26" fill="#11131b"/>' +
                 '<rect x="66" y="50" width="20" height="22" fill="#8b5a2b"/>' +
                 '<rect x="68" y="54" width="16" height="6" fill="#b87d4b"/>' +
                 '<rect x="74" y="62" width="4" height="4" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'costume_hoodie',
            category: 'costume',
            name: 'Геймерское худи',
            rarity: 'Необычный',
            unlockLevel: 9,
            unlockText: 'Достигните 9 уровня (Геймер)',
            svg: '<g class="lp-w-costume">' +
                 '<rect x="46" y="60" width="46" height="24" fill="#11131b"/>' +
                 '<rect x="48" y="62" width="42" height="20" fill="#3b2f5c"/>' +
                 '<rect x="52" y="66" width="34" height="4" fill="#7158e2"/>' +
                 '</g>'
        },
        {
            id: 'costume_explorer',
            category: 'costume',
            name: 'Жилетка исследователя',
            rarity: 'Редкий',
            unlockLevel: 12,
            unlockText: 'Достигните 12 уровня (Исследователь)',
            svg: '<g class="lp-w-costume">' +
                 '<rect x="46" y="60" width="46" height="24" fill="#11131b"/>' +
                 '<rect x="48" y="62" width="42" height="20" fill="#7c5333"/>' +
                 '<rect x="54" y="66" width="10" height="10" fill="#a67449"/>' +
                 '<rect x="70" y="66" width="10" height="10" fill="#a67449"/>' +
                 '<rect x="66" y="68" width="3" height="3" fill="#ffd166"/>' +
                 '</g>'
        },
    
        /* --- НАУШНИКИ (headphones, head coords) --- */
        {
            id: 'headphones_gamer',
            category: 'headphones',
            name: 'Фиолетовые наушники геймера',
            rarity: 'Необычный',
            unlockLevel: 9,
            unlockText: 'Достигните 9 уровня (Геймер)',
            svg: '<g class="lp-w-headphones">' +
                 '<rect x="14" y="38" width="46" height="5" fill="#11131b"/>' +
                 '<rect x="16" y="39" width="42" height="3" fill="#8854d0"/>' +
                 '<rect x="10" y="48" width="8" height="14" fill="#11131b"/>' +
                 '<rect x="12" y="50" width="4" height="10" fill="#a55eea"/>' +
                 '<rect x="56" y="48" width="8" height="14" fill="#11131b"/>' +
                 '<rect x="58" y="50" width="4" height="10" fill="#a55eea"/>' +
                 '</g>'
        },
        {
            id: 'headphones_studio',
            category: 'headphones',
            name: 'Студийные наушники',
            rarity: 'Обычный',
            unlockLevel: 4,
            unlockText: 'Достигните 4 уровня (Активный)',
            svg: '<g class="lp-w-headphones">' +
                 '<rect x="14" y="38" width="46" height="5" fill="#11131b"/>' +
                 '<rect x="16" y="39" width="42" height="3" fill="#ff9f43"/>' +
                 '<rect x="10" y="48" width="8" height="14" fill="#11131b"/>' +
                 '<rect x="12" y="50" width="4" height="10" fill="#2f3542"/>' +
                 '<rect x="56" y="48" width="8" height="14" fill="#11131b"/>' +
                 '<rect x="58" y="50" width="4" height="10" fill="#2f3542"/>' +
                 '</g>'
        },
    
        /* --- ПРАЗДНИЧНЫЕ (festive) --- */
        {
            id: 'festive_santa',
            category: 'festive',
            name: 'Новогодний колпак',
            rarity: 'Праздничный',
            unlockAchievement: 'marathon_3',
            unlockText: 'Достижение «Первый скачок роста» (3 просмотра)',
            svg: '<g class="lp-w-festive">' +
                 '<rect x="16" y="36" width="42" height="8" fill="#11131b"/>' +
                 '<rect x="18" y="38" width="38" height="4" fill="#ffffff"/>' +
                 '<rect x="22" y="26" width="28" height="12" fill="#e63946"/>' +
                 '<rect x="46" y="24" width="8" height="8" fill="#ffffff"/>' +
                 '</g>'
        },
        {
            id: 'festive_witch',
            category: 'festive',
            name: 'Хэллоуинская шляпа',
            rarity: 'Праздничный',
            unlockAchievement: 'night_owl',
            unlockText: 'Достижение «Ночной зритель» (после 22:00)',
            svg: '<g class="lp-w-festive">' +
                 '<rect x="10" y="38" width="54" height="6" fill="#11131b"/>' +
                 '<rect x="12" y="40" width="50" height="3" fill="#3c2369"/>' +
                 '<rect x="24" y="22" width="24" height="18" fill="#2d1b4e"/>' +
                 '<rect x="24" y="35" width="24" height="4" fill="#ff9f43"/>' +
                 '</g>'
        },
        {
            id: 'festive_bell',
            category: 'festive',
            name: 'Праздничный колокольчик',
            rarity: 'Праздничный',
            unlockLevel: 5,
            unlockText: 'Достигните 5 уровня (Любопытный)',
            svg: '<g class="lp-w-festive">' +
                 '<rect x="42" y="68" width="10" height="10" fill="#11131b"/>' +
                 '<rect x="44" y="70" width="6" height="6" fill="#ffd166"/>' +
                 '<rect x="46" y="74" width="2" height="2" fill="#c98a12"/>' +
                 '</g>'
        },
    
        /* --- РЕДКИЕ (rare) --- */
        {
            id: 'rare_elite_cape',
            category: 'rare',
            name: 'Элитный чёрно-золотой плащ',
            rarity: 'Эпический',
            unlockLevel: 13,
            unlockText: 'Достигните 13 уровня (Элитный)',
            svg: '<g class="lp-w-rare">' +
                 '<rect x="46" y="58" width="48" height="28" fill="#11131b"/>' +
                 '<rect x="48" y="60" width="44" height="24" fill="#1e2230"/>' +
                 '<rect x="48" y="80" width="44" height="4" fill="#ffd166"/>' +
                 '<rect x="52" y="62" width="6" height="6" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'rare_mage_cape',
            category: 'rare',
            name: 'Легендарный звёздный плащ',
            rarity: 'Легендарный',
            unlockLevel: 14,
            unlockText: 'Достигните 14 уровня (Легендарный)',
            svg: '<g class="lp-w-rare">' +
                 '<rect x="46" y="58" width="50" height="28" fill="#11131b"/>' +
                 '<rect x="48" y="60" width="46" height="24" fill="#4b2d7f"/>' +
                 '<rect x="48" y="80" width="46" height="4" fill="#c56cf0"/>' +
                 '<rect x="62" y="66" width="4" height="4" fill="#ffd166"/>' +
                 '<rect x="78" y="70" width="4" height="4" fill="#70e4ff"/>' +
                 '</g>'
        },
        {
            id: 'rare_royal_mantle',
            category: 'rare',
            name: 'Королевская мантия и Корона',
            rarity: 'Максимальный',
            unlockLevel: 15,
            unlockAchievement: 'season_master',
            unlockText: '15 уровень (Максимальный) или завершение сезона',
            svg: '<g class="lp-w-rare">' +
                 '<rect x="46" y="58" width="52" height="28" fill="#11131b"/>' +
                 '<rect x="48" y="60" width="48" height="22" fill="#b81d2c"/>' +
                 '<rect x="48" y="80" width="48" height="5" fill="#f5f6fa"/>' +
                 '<rect x="54" y="81" width="3" height="3" fill="#11131b"/>' +
                 '<rect x="70" y="81" width="3" height="3" fill="#11131b"/>' +
                 '<rect x="86" y="81" width="3" height="3" fill="#11131b"/>' +
                 '</g>',
            headSvg: '<g class="lp-w-rare-head">' +
                 '<rect x="24" y="28" width="26" height="12" fill="#11131b"/>' +
                 '<rect x="26" y="34" width="22" height="6" fill="#ffd166"/>' +
                 '<rect x="26" y="30" width="4" height="4" fill="#ffd166"/>' +
                 '<rect x="35" y="28" width="4" height="6" fill="#ffd166"/>' +
                 '<rect x="44" y="30" width="4" height="4" fill="#ffd166"/>' +
                 '<rect x="35" y="35" width="4" height="3" fill="#ff4757"/>' +
                 '</g>'
        }
    ];
    
    function lpGetEvolutionRank(level) {
        var lvl = Math.max(1, parseInt(level, 10) || 1);
        var idx = Math.min(LP_EVOLUTION_RANKS.length - 1, lvl - 1);
        return LP_EVOLUTION_RANKS[idx];
    }
    
    function lpGetWardrobeItem(itemId) {
        for (var i = 0; i < LP_WARDROBE_CATALOG.length; i++) {
            if (LP_WARDROBE_CATALOG[i].id === itemId) return LP_WARDROBE_CATALOG[i];
        }
        return null;
    }
    
    function lpIsItemUnlocked(item, state) {
        if (!item || !state) return false;
        if (state.unlockedItems && state.unlockedItems.indexOf(item.id) !== -1) return true;
        if (item.unlockLevel && state.level >= item.unlockLevel) return true;
        if (item.unlockAchievement && state.achievements && state.achievements.indexOf(item.unlockAchievement) !== -1) return true;
        return false;
    }
    


    /* ==================== svg-character.js ==================== */

    /* ==========================================================================
       LAMPA PET 2.0 — Multi-Pose Pixel-Art Gray Tabby Cat (5 Poses + Props)
       Poses: 'stand' (walk/run/jump/scratch/scared), 'sit' (sit/groom/watch),
              'sleep' (curled on poster edge with hanging tail), 'stretch', 'play'
       Consistent pixel grid, palette, proportions, and layered equipment.
       ========================================================================== */
    
    function lpRenderEquippedBody(equipped) {
        var html = '';
        var cats = ['costume', 'rare', 'collar', 'scarf', 'bow', 'festive'];
        if (!equipped) return html;
        for (var i = 0; i < cats.length; i++) {
            var id = equipped[cats[i]];
            if (!id) continue;
            var item = lpGetWardrobeItem(id);
            if (!item) continue;
            if (cats[i] === 'festive' && id !== 'festive_bell') continue;
            if (item.svg) html += item.svg;
        }
        return html;
    }
    
    function lpRenderEquippedHead(equipped) {
        var html = '';
        var cats = ['glasses', 'headphones', 'hat', 'festive', 'rare'];
        if (!equipped) return html;
        for (var i = 0; i < cats.length; i++) {
            var id = equipped[cats[i]];
            if (!id) continue;
            var item = lpGetWardrobeItem(id);
            if (!item) continue;
            if (cats[i] === 'festive' && id === 'festive_bell') continue;
            if (cats[i] === 'rare') {
                if (item.headSvg) html += item.headSvg;
            } else if (item.svg) {
                html += item.svg;
            }
        }
        return html;
    }
    
    function lpBuildCatHeadSVG(equipped, healthState) {
        var isDead = (healthState === 'dead');
        var isDying = (healthState === 'dying');
        var headGear = lpRenderEquippedHead(equipped);
    
        var eyesBlock = isDead
            ? '<g class="lp-eyes-dead">' +
                  '<rect x="22" y="56" width="3" height="3" fill="#141720"/><rect x="27" y="56" width="3" height="3" fill="#141720"/>' +
                  '<rect x="24.5" y="58.5" width="3" height="3" fill="#141720"/>' +
                  '<rect x="22" y="61" width="3" height="3" fill="#141720"/><rect x="27" y="61" width="3" height="3" fill="#141720"/>' +
                  '<rect x="42" y="56" width="3" height="3" fill="#141720"/><rect x="47" y="56" width="3" height="3" fill="#141720"/>' +
                  '<rect x="44.5" y="58.5" width="3" height="3" fill="#141720"/>' +
                  '<rect x="42" y="61" width="3" height="3" fill="#141720"/><rect x="47" y="61" width="3" height="3" fill="#141720"/>' +
              '</g>'
            : (isDying
                ? '<g class="lp-eyes-weak">' +
                      '<rect x="22" y="58" width="8" height="3" fill="#141720"/>' +
                      '<rect x="42" y="58" width="8" height="3" fill="#141720"/>' +
                      '<rect x="24" y="61" width="3" height="3" fill="#70d6ff"/>' +
                  '</g>'
                : '<g class="lp-eyes-open">' +
                      '<rect x="24" y="56" width="4" height="8" fill="#141720"/>' +
                      '<rect x="24" y="56" width="2" height="2" fill="#ffffff"/>' +
                      '<rect x="44" y="56" width="4" height="8" fill="#141720"/>' +
                      '<rect x="44" y="56" width="2" height="2" fill="#ffffff"/>' +
                  '</g>');
    
        return '' +
            '<g class="lp-head-group">' +
                '<g class="lp-ear-left">' +
                    '<path d="M18 36 h8 v4 h4 v8 h-16 v-8 h4 z" fill="#11131b"/>' +
                    '<rect x="20" y="40" width="8" height="8" fill="#8d929f"/>' +
                    '<rect x="22" y="42" width="4" height="4" fill="#f3a6b2"/>' +
                '</g>' +
                '<g class="lp-ear-right">' +
                    '<path d="M44 36 h8 v4 h4 v8 h-16 v-8 h4 z" fill="#11131b"/>' +
                    '<rect x="46" y="40" width="8" height="8" fill="#8d929f"/>' +
                    '<rect x="48" y="42" width="4" height="4" fill="#f3a6b2"/>' +
                '</g>' +
                '<rect x="14" y="44" width="46" height="32" fill="#11131b"/>' +
                '<rect x="18" y="48" width="38" height="24" fill="#8d929f"/>' +
                '<rect x="30" y="48" width="4" height="7" fill="#5c616e"/>' +
                '<rect x="38" y="48" width="4" height="7" fill="#5c616e"/>' +
                '<rect x="18" y="60" width="38" height="12" fill="#f5f6fa"/>' +
                '<rect x="26" y="56" width="20" height="8" fill="#f5f6fa"/>' +
                '<rect x="34" y="62" width="4" height="3" fill="#ee8d9d"/>' +
                '<rect x="32" y="66" width="3" height="2" fill="#3a3f4b"/>' +
                '<rect x="37" y="66" width="3" height="2" fill="#3a3f4b"/>' +
                eyesBlock +
                '<g class="lp-eyes-happy">' +
                    '<rect x="22" y="58" width="3" height="3" fill="#141720"/><rect x="25" y="56" width="3" height="3" fill="#141720"/><rect x="28" y="58" width="3" height="3" fill="#141720"/>' +
                    '<rect x="42" y="58" width="3" height="3" fill="#141720"/><rect x="45" y="56" width="3" height="3" fill="#141720"/><rect x="48" y="58" width="3" height="3" fill="#141720"/>' +
                '</g>' +
                '<g class="lp-eyes-closed">' +
                    '<rect x="22" y="59" width="8" height="3" fill="#141720"/>' +
                    '<rect x="42" y="59" width="8" height="3" fill="#141720"/>' +
                '</g>' +
                '<g class="lp-eyes-wide">' +
                    '<rect x="22" y="54" width="8" height="10" fill="#ffffff"/>' +
                    '<rect x="25" y="57" width="3" height="5" fill="#141720"/>' +
                    '<rect x="42" y="54" width="8" height="10" fill="#ffffff"/>' +
                    '<rect x="45" y="57" width="3" height="5" fill="#141720"/>' +
                '</g>' +
                (isDead ? '<ellipse cx="37" cy="28" rx="14" ry="3.5" fill="none" stroke="#9be7ff" stroke-width="2.5"/>' : '') +
                headGear +
            '</g>';
    }
    
    /* Pose 1: Standing / Walking / Running / Jumping / Scratching */
    function lpBuildStandingCatSVG(equipped, healthState) {
        var bodyLayers = lpRenderEquippedBody(equipped);
        return '' +
            '<svg class="lp-pet-svg lp-svg-stand" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect class="lp-shadow" x="24" y="102" width="72" height="6" rx="3" fill="rgba(0,0,0,0.42)"/>' +
                '<g class="lp-body-group">' +
                    '<g class="lp-tail">' +
                        '<path d="M92 64 h8 v-8 h4 v-16 h4 v-12 h12 v16 h-4 v16 h-4 v12 h-8 v8 h-12 z" fill="#11131b"/>' +
                        '<rect x="96" y="68" width="8" height="8" fill="#8b909d"/>' +
                        '<rect x="100" y="60" width="8" height="12" fill="#8b909d"/>' +
                        '<rect x="104" y="48" width="8" height="16" fill="#8b909d"/>' +
                        '<rect x="104" y="56" width="8" height="4" fill="#5b606d"/>' +
                        '<rect x="100" y="66" width="8" height="4" fill="#5b606d"/>' +
                        '<rect x="108" y="32" width="8" height="16" fill="#f2f4f8"/>' +
                    '</g>' +
                    '<g class="lp-paw-left">' +
                        '<rect x="76" y="84" width="16" height="20" fill="#11131b"/>' +
                        '<rect x="80" y="84" width="8" height="12" fill="#777c89"/>' +
                        '<rect x="80" y="96" width="12" height="4" fill="#f5f6fa"/>' +
                        '<rect x="64" y="84" width="14" height="20" fill="#11131b"/>' +
                        '<rect x="68" y="84" width="6" height="12" fill="#8b909d"/>' +
                        '<rect x="68" y="96" width="8" height="4" fill="#f5f6fa"/>' +
                    '</g>' +
                    '<rect x="44" y="56" width="52" height="32" fill="#11131b"/>' +
                    '<rect x="48" y="60" width="44" height="24" fill="#8d929f"/>' +
                    '<rect x="56" y="60" width="6" height="12" fill="#5c616e"/>' +
                    '<rect x="68" y="60" width="6" height="14" fill="#5c616e"/>' +
                    '<rect x="80" y="60" width="6" height="10" fill="#5c616e"/>' +
                    '<rect x="52" y="80" width="32" height="4" fill="#b4b9c5"/>' +
                    '<g class="lp-paw-right">' +
                        '<rect x="34" y="80" width="16" height="24" fill="#11131b"/>' +
                        '<rect x="38" y="80" width="8" height="14" fill="#8d929f"/>' +
                        '<rect x="38" y="94" width="8" height="6" fill="#f5f6fa"/>' +
                        '<rect x="48" y="82" width="14" height="22" fill="#11131b"/>' +
                        '<rect x="52" y="82" width="6" height="12" fill="#777c89"/>' +
                        '<rect x="52" y="94" width="8" height="6" fill="#f5f6fa"/>' +
                    '</g>' +
                    bodyLayers +
                    lpBuildCatHeadSVG(equipped, healthState) +
                '</g>' +
            '</svg>';
    }
    
    /* Pose 2: Sitting Upright / Grooming / Watching (matches evolution chart seated pose!) */
    function lpBuildSittingCatSVG(equipped, healthState) {
        var bodyLayers = lpRenderEquippedBody(equipped);
        return '' +
            '<svg class="lp-pet-svg lp-svg-sit" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect class="lp-shadow" x="30" y="102" width="64" height="6" rx="3" fill="rgba(0,0,0,0.42)"/>' +
                '<g class="lp-body-group">' +
                    '<g class="lp-tail">' +
                        '<path d="M84 82 h10 v-12 h4 v-14 h12 v18 h-4 v14 h-8 v8 h-14 z" fill="#11131b"/>' +
                        '<rect x="88" y="84" width="8" height="6" fill="#8b909d"/>' +
                        '<rect x="94" y="72" width="8" height="14" fill="#8b909d"/>' +
                        '<rect x="98" y="58" width="8" height="16" fill="#f2f4f8"/>' +
                    '</g>' +
                    /* Seated plump body */
                    '<rect x="42" y="60" width="44" height="42" fill="#11131b"/>' +
                    '<rect x="46" y="64" width="36" height="34" fill="#8d929f"/>' +
                    '<rect x="64" y="66" width="6" height="14" fill="#5c616e"/>' +
                    '<rect x="74" y="70" width="6" height="14" fill="#5c616e"/>' +
                    /* White chest */
                    '<rect x="46" y="68" width="14" height="22" fill="#f5f6fa"/>' +
                    /* Seated white paws */
                    '<g class="lp-paw-right">' +
                        '<rect x="38" y="92" width="16" height="10" fill="#11131b"/>' +
                        '<rect x="40" y="94" width="12" height="6" fill="#f5f6fa"/>' +
                    '</g>' +
                    '<rect x="56" y="92" width="16" height="10" fill="#11131b"/>' +
                    '<rect x="58" y="94" width="12" height="6" fill="#f5f6fa"/>' +
                    bodyLayers +
                    '<g transform="translate(8, -4)">' + lpBuildCatHeadSVG(equipped, healthState) + '</g>' +
                '</g>' +
            '</svg>';
    }
    
    /* Pose 3: Curled Sleeping on Top Border of Poster Card (tail dangling!) */
    function lpBuildSleepingCatSVG(equipped) {
        var headGear = lpRenderEquippedHead(equipped);
        return '' +
            '<svg class="lp-pet-svg lp-svg-sleep" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<g class="lp-sleep-group">' +
                    '<g class="lp-hanging-tail">' +
                        '<path d="M16 58 h14 v22 h4 v16 h-16 v-12 h-4 v-16 h2 z" fill="#11131b"/>' +
                        '<rect x="20" y="60" width="8" height="14" fill="#8d929f"/>' +
                        '<rect x="20" y="66" width="8" height="4" fill="#5c616e"/>' +
                        '<rect x="22" y="74" width="8" height="18" fill="#f5f6fa"/>' +
                    '</g>' +
                    '<path d="M14 40 h8 v-8 h10 v-6 h30 v6 h8 v28 h-56 z" fill="#11131b"/>' +
                    '<rect x="18" y="36" width="48" height="22" fill="#8d929f"/>' +
                    '<rect x="26" y="30" width="32" height="8" fill="#8d929f"/>' +
                    '<rect x="30" y="30" width="5" height="14" fill="#5c616e"/>' +
                    '<rect x="42" y="30" width="5" height="14" fill="#5c616e"/>' +
                    '<rect x="62" y="42" width="6" height="8" fill="#d63031"/>' +
                    '<rect x="68" y="24" width="12" height="12" fill="#11131b"/>' +
                    '<rect x="70" y="26" width="8" height="8" fill="#8d929f"/>' +
                    '<rect x="72" y="28" width="4" height="4" fill="#f3a6b2"/>' +
                    '<rect x="92" y="24" width="12" height="12" fill="#11131b"/>' +
                    '<rect x="94" y="26" width="8" height="8" fill="#8d929f"/>' +
                    '<rect x="96" y="28" width="4" height="4" fill="#f3a6b2"/>' +
                    '<rect x="64" y="34" width="42" height="26" fill="#11131b"/>' +
                    '<rect x="68" y="38" width="34" height="18" fill="#8d929f"/>' +
                    '<rect x="68" y="46" width="34" height="10" fill="#f5f6fa"/>' +
                    '<rect x="54" y="54" width="22" height="8" fill="#11131b"/>' +
                    '<rect x="56" y="56" width="18" height="4" fill="#f5f6fa"/>' +
                    '<rect x="92" y="54" width="18" height="8" fill="#11131b"/>' +
                    '<rect x="94" y="56" width="14" height="4" fill="#f5f6fa"/>' +
                    '<rect x="73" y="46" width="7" height="3" fill="#141720"/>' +
                    '<rect x="90" y="46" width="7" height="3" fill="#141720"/>' +
                    '<rect x="83" y="50" width="4" height="3" fill="#ee8d9d"/>' +
                    '<g transform="translate(50, -8)">' + headGear + '</g>' +
                '</g>' +
            '</svg>';
    }
    
    /* Pose 4: Cat Stretch Pose ("Потягивается" after waking up!) */
    function lpBuildStretchCatSVG(equipped, healthState) {
        return '' +
            '<svg class="lp-pet-svg lp-svg-stretch" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect class="lp-shadow" x="16" y="102" width="90" height="6" rx="3" fill="rgba(0,0,0,0.42)"/>' +
                '<g class="lp-body-group">' +
                    /* High arched tail */
                    '<g class="lp-tail">' +
                        '<path d="M92 54 h8 v-20 h12 v24 h-8 v12 h-12 z" fill="#11131b"/>' +
                        '<rect x="96" y="52" width="8" height="12" fill="#8b909d"/>' +
                        '<rect x="100" y="36" width="8" height="16" fill="#f5f6fa"/>' +
                    '</g>' +
                    /* Sloped stretching torso (front low, rear high) */
                    '<path d="M46 74 L96 54 L96 84 L46 92 Z" fill="#11131b"/>' +
                    '<path d="M50 76 L92 58 L92 80 L50 88 Z" fill="#8d929f"/>' +
                    '<rect x="68" y="64" width="6" height="12" fill="#5c616e"/>' +
                    '<rect x="80" y="60" width="6" height="12" fill="#5c616e"/>' +
                    /* Back legs straight */
                    '<rect x="82" y="76" width="14" height="26" fill="#11131b"/>' +
                    '<rect x="86" y="78" width="6" height="16" fill="#8d929f"/>' +
                    '<rect x="84" y="94" width="10" height="6" fill="#f5f6fa"/>' +
                    /* Front paws stretched far forward */
                    '<rect x="10" y="92" width="38" height="10" fill="#11131b"/>' +
                    '<rect x="14" y="94" width="20" height="6" fill="#f5f6fa"/>' +
                    '<rect x="34" y="94" width="12" height="6" fill="#8d929f"/>' +
                    '<g transform="translate(10, 22)">' + lpBuildCatHeadSVG(equipped, healthState) + '</g>' +
                '</g>' +
            '</svg>';
    }
    
    /* Pose 5: Playful Crouch with Red Yarn Ball ("Играет") */
    function lpBuildPlayCatSVG(equipped, healthState) {
        var bodyLayers = lpRenderEquippedBody(equipped);
        return '' +
            '<svg class="lp-pet-svg lp-svg-play" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect class="lp-shadow" x="18" y="102" width="84" height="6" rx="3" fill="rgba(0,0,0,0.42)"/>' +
                '<g class="lp-body-group">' +
                    '<g class="lp-tail">' +
                        '<path d="M92 64 h10 v-18 h12 v22 h-8 v10 h-14 z" fill="#11131b"/>' +
                        '<rect x="96" y="64" width="8" height="10" fill="#8b909d"/>' +
                        '<rect x="102" y="48" width="8" height="16" fill="#f5f6fa"/>' +
                    '</g>' +
                    '<rect x="46" y="64" width="48" height="28" fill="#11131b"/>' +
                    '<rect x="50" y="68" width="40" height="20" fill="#8d929f"/>' +
                    '<rect x="62" y="68" width="6" height="12" fill="#5c616e"/>' +
                    '<rect x="76" y="68" width="6" height="12" fill="#5c616e"/>' +
                    '<rect x="76" y="88" width="14" height="14" fill="#11131b"/>' +
                    '<rect x="78" y="94" width="10" height="6" fill="#f5f6fa"/>' +
                    /* Swiping playful paw batting yarn */
                    '<g class="lp-paw-right">' +
                        '<rect x="28" y="84" width="18" height="10" fill="#11131b"/>' +
                        '<rect x="30" y="86" width="14" height="6" fill="#f5f6fa"/>' +
                    '</g>' +
                    bodyLayers +
                    '<g transform="translate(8, 8)">' + lpBuildCatHeadSVG(equipped, healthState) + '</g>' +
                    /* Pixel Red Yarn Ball */
                    '<g class="lp-yarn-ball">' +
                        '<rect x="4" y="84" width="20" height="20" rx="10" fill="#11131b"/>' +
                        '<rect x="6" y="86" width="16" height="16" rx="8" fill="#d63031"/>' +
                        '<rect x="8" y="89" width="12" height="2" fill="#8f1d1d"/>' +
                        '<rect x="7" y="94" width="14" height="2" fill="#8f1d1d"/>' +
                        '<rect x="10" y="87" width="2" height="14" fill="#ff6b6b" opacity="0.6"/>' +
                        '<rect x="0" y="102" width="10" height="2" fill="#d63031"/>' +
                    '</g>' +
                '</g>' +
            '</svg>';
    }
    
    function lpBuildPetSVG(equipped, pose, healthState) {
        if (pose === 'sleep') return lpBuildSleepingCatSVG(equipped);
        if (pose === 'sit') return lpBuildSittingCatSVG(equipped, healthState);
        if (pose === 'stretch') return lpBuildStretchCatSVG(equipped, healthState);
        if (pose === 'play') return lpBuildPlayCatSVG(equipped, healthState);
        return lpBuildStandingCatSVG(equipped, healthState);
    }
    
    function lpBuildPawPrintSVG() {
        return '' +
            '<svg viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect x="2" y="3" width="3" height="3" fill="#b4b9c5"/>' +
                '<rect x="6" y="1" width="3" height="3" fill="#b4b9c5"/>' +
                '<rect x="11" y="3" width="3" height="3" fill="#b4b9c5"/>' +
                '<rect x="4" y="7" width="8" height="5" fill="#9ea4b2"/>' +
            '</svg>';
    }
    
    function lpBuildScratchMarksSVG() {
        return '' +
            '<svg viewBox="0 0 64 64" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<path d="M10 10 L36 44" stroke="#11131b" stroke-width="6" stroke-linecap="square"/>' +
                '<path d="M10 10 L36 44" stroke="#ffffff" stroke-width="3" stroke-linecap="square"/>' +
                '<path d="M24 6 L50 40" stroke="#11131b" stroke-width="6" stroke-linecap="square"/>' +
                '<path d="M24 6 L50 40" stroke="#ffd166" stroke-width="3" stroke-linecap="square"/>' +
                '<path d="M38 14 L58 46" stroke="#11131b" stroke-width="6" stroke-linecap="square"/>' +
                '<path d="M38 14 L58 46" stroke="#ffffff" stroke-width="3" stroke-linecap="square"/>' +
            '</svg>';
    }
    
    /* Decorative pixel butterfly for chasing interaction */
    function lpBuildButterflySVG() {
        return '' +
            '<svg viewBox="0 0 24 20" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect x="2" y="4" width="8" height="8" fill="#a55eea"/>' +
                '<rect x="4" y="6" width="4" height="4" fill="#ffd166"/>' +
                '<rect x="14" y="4" width="8" height="8" fill="#a55eea"/>' +
                '<rect x="16" y="6" width="4" height="4" fill="#ffd166"/>' +
                '<rect x="10" y="6" width="4" height="10" fill="#11131b"/>' +
                '<rect x="4" y="12" width="6" height="5" fill="#70e4ff"/>' +
                '<rect x="14" y="12" width="6" height="5" fill="#70e4ff"/>' +
            '</svg>';
    }
    
    function lpBuildHeadIconSVG() {
        return '' +
            '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                '<path d="M4 9L4 4L9 7H15L20 4V9C21 10.5 21 12 21 14C21 18 17 20.5 12 20.5C7 20.5 3 18 3 14C3 12 3 10.5 4 9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
                '<rect x="8" y="12" width="2" height="2.4" fill="currentColor"/>' +
                '<rect x="14" y="12" width="2" height="2.4" fill="currentColor"/>' +
                '<path d="M10.5 16L12 17L13.5 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
            '</svg>';
    }
    


    /* ==================== progression.js ==================== */

    /* ==========================================================================
       LAMPA PET 2.0 — Storage, Progression, 15 Evolution Ranks,
       Growth (Every 3 Watches), 3-Day Health & 12 Achievements
       ========================================================================== */
    
    var LP_STORAGE_STATE_KEY = 'lampa_pet_state_v1';
    var LP_STORAGE_SETTINGS_KEY = 'lampa_pet_settings_v1';
    
    var LP_GROWTH_STAGES = [
        { stage: 0, minWatches: 0,  scale: 0.52, label: 'Маленький котёнок' },
        { stage: 1, minWatches: 3,  scale: 0.62, label: 'Подросший котёнок' },
        { stage: 2, minWatches: 6,  scale: 0.72, label: 'Юный котик' },
        { stage: 3, minWatches: 9,  scale: 0.82, label: 'Бодрый кот' },
        { stage: 4, minWatches: 12, scale: 0.91, label: 'Крупный кот' },
        { stage: 5, minWatches: 15, scale: 1.00, label: 'Взрослый кот (макс.)' }
    ];
    
    var LP_ACHIEVEMENTS = [
        {
            id: 'first_watch',
            title: 'Первый сеанс',
            desc: 'Завершите первый просмотр фильма или серии',
            xpReward: 40,
            check: function (s) { return (s.stats.moviesCompleted + s.stats.episodesCompleted) >= 1; }
        },
        {
            id: 'marathon_3',
            title: 'Первый скачок роста',
            desc: 'Завершите 3 просмотра — котёнок вырастет!',
            xpReward: 80,
            rewardItem: 'festive_santa',
            check: function (s) { return (s.stats.moviesCompleted + s.stats.episodesCompleted) >= 3; }
        },
        {
            id: 'movies_5',
            title: 'Киноман',
            desc: 'Посмотрите до конца 5 фильмов',
            xpReward: 150,
            check: function (s) { return s.stats.moviesCompleted >= 5; }
        },
        {
            id: 'episodes_10',
            title: 'Сериаломан',
            desc: 'Посмотрите до конца 10 серий',
            xpReward: 140,
            check: function (s) { return s.stats.episodesCompleted >= 10; }
        },
        {
            id: 'full_grown',
            title: 'Взрослый кот',
            desc: 'Завершите 15 просмотров и вырастите кота до максимума',
            xpReward: 200,
            check: function (s) { return (s.stats.moviesCompleted + s.stats.episodesCompleted) >= 15; }
        },
        {
            id: 'season_master',
            title: 'Мастер сезонов',
            desc: 'Завершите целый сезон сериала',
            xpReward: 220,
            rewardItem: 'rare_royal_mantle',
            check: function (s) { return s.stats.seasonsCompleted >= 1; }
        },
        {
            id: 'night_owl',
            title: 'Ночной зритель',
            desc: 'Завершите просмотр после 22:00 или до 04:00',
            xpReward: 90,
            rewardItem: 'festive_witch',
            check: function (s) { return s.stats.nightWatches >= 1; }
        },
        {
            id: 'watch_3h',
            title: 'Уютный вечер',
            desc: 'Накопите 3 часа реального просмотра',
            xpReward: 100,
            check: function (s) { return s.stats.totalWatchSeconds >= 10800; }
        },
        {
            id: 'watch_10h',
            title: '10 часов в кино',
            desc: 'Накопите 10 часов реального просмотра',
            xpReward: 260,
            check: function (s) { return s.stats.totalWatchSeconds >= 36000; }
        },
        {
            id: 'poster_artist',
            title: 'Острые коготки',
            desc: 'Кот поцарапал постеры 5 раз',
            xpReward: 70,
            check: function (s) { return (s.stats.scratchesMade || 0) >= 5; }
        },
        {
            id: 'level_10',
            title: 'Зимняя легенда',
            desc: 'Достигните 10 уровня питомца',
            xpReward: 250,
            check: function (s) { return s.level >= 10; }
        },
        {
            id: 'level_15',
            title: 'Король Lampa',
            desc: 'Достигните 15 уровня эволюции (Максимальный)',
            xpReward: 400,
            check: function (s) { return s.level >= 15; }
        }
    ];
    
    function lpGetDefaultSettings() {
        return {
            enabled: true,
            size: 'auto',            /* 'auto' | 'small' | 'medium' | 'large' */
            speed: 'normal',         /* 'slow' | 'normal' | 'fast' */
            posterInteract: true,
            randomActions: true,
            healthMode: true,
            lowPower: false,         /* Reduced activity mode for weak TV boxes */
            tempHidden: false
        };
    }
    
    function lpGetDefaultState() {
        var now = Date.now();
        return {
            version: 3,
            name: 'Мурзик',
            level: 1,
            xp: 0,
            totalXp: 0,
            equipped: {
                collar: 'collar_red',
                bow: 'bow_red',
                hat: null,
                glasses: null,
                scarf: null,
                costume: null,
                headphones: null,
                festive: null,
                rare: null
            },
            unlockedItems: ['collar_red', 'bow_red', 'glasses_3d'],
            achievements: [],
            awardedKeys: {},
            seasonProgress: {},
            hashWatchSeconds: {},
            history: [],
            stats: {
                moviesCompleted: 0,
                moviesProgressed: 0,
                episodesCompleted: 0,
                seasonsCompleted: 0,
                totalWatchSeconds: 0,
                nightWatches: 0,
                scratchesMade: 0,
                rareEventsSeen: 0,
                createdAt: now,
                lastWatchAt: now
            }
        };
    }
    
    function lpGetGrowthInfo(state) {
        var totalWatches = ((state && state.stats) ? (state.stats.moviesCompleted + state.stats.episodesCompleted) : 0);
        var stageIdx = Math.min(LP_GROWTH_STAGES.length - 1, Math.floor(totalWatches / 3));
        var current = LP_GROWTH_STAGES[stageIdx];
        var isMax = (stageIdx >= LP_GROWTH_STAGES.length - 1);
        var nextIn = isMax ? 0 : ((stageIdx + 1) * 3 - totalWatches);
        return {
            stage: current.stage,
            maxStage: LP_GROWTH_STAGES.length - 1,
            scale: current.scale,
            label: current.label,
            totalWatches: totalWatches,
            nextGrowthIn: nextIn,
            isMax: isMax
        };
    }
    
    function lpGetHealthInfo(state, settings, nowTs) {
        if (settings && settings.healthMode === false) {
            return { status: 'healthy', hp: 100, hoursIdle: 0, label: 'Здоров (режим голодания выкл.)' };
        }
        var now = nowTs || Date.now();
        var last = (state && state.stats && state.stats.lastWatchAt) ? state.stats.lastWatchAt : now;
        var hoursIdle = Math.max(0, (now - last) / 3600000);
    
        if (hoursIdle < 48) {
            return { status: 'healthy', hp: 100, hoursIdle: hoursIdle, label: 'Бодрый и здоровый' };
        }
        if (hoursIdle < 72) {
            var hpLonely = Math.round(100 - ((hoursIdle - 48) / 24) * 60);
            return { status: 'lonely', hp: Math.max(40, Math.min(99, hpLonely)), hoursIdle: hoursIdle, label: 'Скучает без фильмов (' + Math.floor(72 - hoursIdle) + ' ч до ослабления)' };
        }
        if (hoursIdle < 96) {
            var hpDying = Math.round(40 - ((hoursIdle - 72) / 24) * 35);
            return { status: 'dying', hp: Math.max(5, Math.min(39, hpDying)), hoursIdle: hoursIdle, label: 'Начинает умирать! Посмотрите фильм' };
        }
        return { status: 'dead', hp: 0, hoursIdle: hoursIdle, label: 'Умер от тоски без кино — включите фильм, чтобы оживить' };
    }
    
    function lpStorageGet(key, fallback) {
        try {
            if (window.Lampa && Lampa.Storage && typeof Lampa.Storage.get === 'function') {
                var val = Lampa.Storage.get(key, '');
                if (val && typeof val === 'object') return val;
                if (typeof val === 'string' && val.length > 0) return JSON.parse(val);
            }
        } catch (e) {}
        try {
            if (window.localStorage) {
                var raw = window.localStorage.getItem(key);
                if (raw) return JSON.parse(raw);
            }
        } catch (e2) {}
        return fallback;
    }
    
    function lpStorageSet(key, value) {
        try {
            if (window.Lampa && Lampa.Storage && typeof Lampa.Storage.set === 'function') {
                Lampa.Storage.set(key, value);
            }
        } catch (e) {}
        try {
            if (window.localStorage) {
                window.localStorage.setItem(key, JSON.stringify(value));
            }
        } catch (e2) {}
    }
    
    function lpMergeDefaults(defaults, saved) {
        var out = {};
        var k;
        for (k in defaults) {
            if (Object.prototype.hasOwnProperty.call(defaults, k)) {
                if (defaults[k] && typeof defaults[k] === 'object' && !Array.isArray(defaults[k])) {
                    out[k] = lpMergeDefaults(defaults[k], (saved && saved[k]) ? saved[k] : {});
                } else if (saved && typeof saved[k] !== 'undefined') {
                    out[k] = saved[k];
                } else {
                    out[k] = Array.isArray(defaults[k]) ? defaults[k].slice() : defaults[k];
                }
            }
        }
        return out;
    }
    
    function lpXpForNextLevel(level) {
        var lvl = Math.max(1, parseInt(level, 10) || 1);
        return Math.round(120 + (lvl - 1) * 55 + Math.pow(lvl - 1, 1.45) * 18);
    }
    
    function lpCountUnlockedItems(state) {
        var count = 0;
        for (var i = 0; i < LP_WARDROBE_CATALOG.length; i++) {
            if (lpIsItemUnlocked(LP_WARDROBE_CATALOG[i], state)) count++;
        }
        return count;
    }
    
    function lpSyncUnlockedItems(state) {
        var newlyUnlocked = [];
        if (!state.unlockedItems) state.unlockedItems = [];
        for (var i = 0; i < LP_WARDROBE_CATALOG.length; i++) {
            var item = LP_WARDROBE_CATALOG[i];
            var already = state.unlockedItems.indexOf(item.id) !== -1;
            if (!already && lpIsItemUnlocked(item, state)) {
                state.unlockedItems.push(item.id);
                newlyUnlocked.push(item);
            }
        }
        return newlyUnlocked;
    }
    
    function lpAddHistoryEntry(state, label, xp) {
        if (!state.history) state.history = [];
        state.history.unshift({ label: label, xp: xp, ts: Date.now() });
        if (state.history.length > 40) state.history = state.history.slice(0, 40);
    }
    
    function lpFormatDuration(seconds) {
        var s = Math.max(0, Math.floor(seconds || 0));
        var h = Math.floor(s / 3600);
        var m = Math.floor((s % 3600) / 60);
        if (h > 0) return h + ' ч ' + m + ' мин';
        return m + ' мин';
    }
    
    function lpCreateProgressionManager(callbacks) {
        var savedState = lpStorageGet(LP_STORAGE_STATE_KEY, null);
        var savedSettings = lpStorageGet(LP_STORAGE_SETTINGS_KEY, null);
        var state = lpMergeDefaults(lpGetDefaultState(), savedState);
        var settings = lpMergeDefaults(lpGetDefaultSettings(), savedSettings);
        if (!state.stats.lastWatchAt) state.stats.lastWatchAt = state.stats.createdAt || Date.now();
        lpSyncUnlockedItems(state);
    
        function saveState() { lpStorageSet(LP_STORAGE_STATE_KEY, state); }
        function saveSettings() { lpStorageSet(LP_STORAGE_SETTINGS_KEY, settings); }
    
        function recordWatchActivity() {
            var prevHealth = lpGetHealthInfo(state, settings);
            state.stats.lastWatchAt = Date.now();
            saveState();
            var revived = (prevHealth.status === 'dying' || prevHealth.status === 'dead');
            if (revived && callbacks && typeof callbacks.onRevive === 'function') {
                callbacks.onRevive(state, prevHealth.status);
            }
            return revived;
        }
    
        function grantXP(amount, reason, awardKey) {
            var pts = parseInt(amount, 10) || 0;
            if (pts <= 0) return { awarded: false, reason: 'zero_xp' };
            if (awardKey) {
                if (state.awardedKeys[awardKey]) return { awarded: false, reason: 'duplicate' };
                state.awardedKeys[awardKey] = Date.now();
            }
    
            var prevGrowth = lpGetGrowthInfo(state);
            recordWatchActivity();
    
            state.xp += pts;
            state.totalXp += pts;
            lpAddHistoryEntry(state, reason, pts);
    
            var leveledUp = false;
            var levelsGained = 0;
            while (state.xp >= lpXpForNextLevel(state.level)) {
                state.xp -= lpXpForNextLevel(state.level);
                state.level += 1;
                leveledUp = true;
                levelsGained += 1;
            }
    
            var unlockedItems = lpSyncUnlockedItems(state);
            var unlockedAchievements = checkAchievements();
            var nextGrowth = lpGetGrowthInfo(state);
            var grewUp = nextGrowth.stage > prevGrowth.stage;
    
            saveState();
    
            var result = {
                awarded: true,
                xp: pts,
                reason: reason,
                leveledUp: leveledUp,
                levelsGained: levelsGained,
                newLevel: state.level,
                grewUp: grewUp,
                growth: nextGrowth,
                unlockedItems: unlockedItems,
                unlockedAchievements: unlockedAchievements
            };
    
            if (callbacks && typeof callbacks.onProgress === 'function') {
                callbacks.onProgress(result, state);
            }
            return result;
        }
    
        function checkAchievements() {
            var gained = [];
            for (var i = 0; i < LP_ACHIEVEMENTS.length; i++) {
                var ach = LP_ACHIEVEMENTS[i];
                if (state.achievements.indexOf(ach.id) === -1 && ach.check(state)) {
                    state.achievements.push(ach.id);
                    gained.push(ach);
                    if (ach.xpReward > 0) {
                        state.xp += ach.xpReward;
                        state.totalXp += ach.xpReward;
                        lpAddHistoryEntry(state, 'Достижение: ' + ach.title, ach.xpReward);
                        while (state.xp >= lpXpForNextLevel(state.level)) {
                            state.xp -= lpXpForNextLevel(state.level);
                            state.level += 1;
                        }
                    }
                    lpSyncUnlockedItems(state);
                }
            }
            return gained;
        }
    
        function toggleEquip(itemId) {
            var item = lpGetWardrobeItem(itemId);
            if (!item) return { ok: false, reason: 'not_found' };
            if (!lpIsItemUnlocked(item, state)) return { ok: false, reason: 'locked' };
            var cat = item.category;
            state.equipped[cat] = (state.equipped[cat] === itemId) ? null : itemId;
            saveState();
            if (callbacks && typeof callbacks.onAppearanceChange === 'function') {
                callbacks.onAppearanceChange(state);
            }
            return { ok: true, equipped: state.equipped[cat] === itemId, item: item };
        }
    
        function updateSetting(key, value) {
            settings[key] = value;
            saveSettings();
            if (callbacks && typeof callbacks.onSettingsChange === 'function') {
                callbacks.onSettingsChange(settings, key, value);
            }
        }
    
        function resetProgress() {
            state = lpGetDefaultState();
            lpSyncUnlockedItems(state);
            saveState();
            if (callbacks && typeof callbacks.onAppearanceChange === 'function') callbacks.onAppearanceChange(state);
            if (callbacks && typeof callbacks.onReset === 'function') callbacks.onReset(state);
        }
    
        return {
            getState: function () { return state; },
            getSettings: function () { return settings; },
            getGrowth: function () { return lpGetGrowthInfo(state); },
            getRank: function () { return lpGetEvolutionRank(state.level); },
            getHealth: function (nowTs) { return lpGetHealthInfo(state, settings, nowTs); },
            recordWatchActivity: recordWatchActivity,
            saveState: saveState,
            grantXP: grantXP,
            checkAchievements: checkAchievements,
            toggleEquip: toggleEquip,
            updateSetting: updateSetting,
            resetProgress: resetProgress
        };
    }
    


    /* ==================== tracker.js ==================== */

    /* ==========================================================================
       LAMPA PET — Verified Real Watch Tracker (Anti-Abuse & Anti-Duplicate)
       Uses real Lampa APIs verified in yumata/lampa-source:
         - Lampa.Listener.follow('full', ...)      -> maps card metadata & hash
         - Lampa.Player.listener.follow('start'/'destroy', ...)
         - Lampa.PlayerVideo.listener.follow('timeupdate'/'play'/'pause'/'ended', ...)
         - Lampa.Timeline.listener.follow('update', ...)
       ========================================================================== */
    
    var LP_WATCH_RULES = {
        MOVIE_PROGRESS_MIN_SEC: 600,      /* 10 min real watch for movie progress XP */
        MOVIE_PROGRESS_MIN_PCT: 35,
        MOVIE_COMPLETE_MIN_PCT: 80,
        MOVIE_COMPLETE_MIN_SEC: 900,      /* 15 min real watch to prevent seek-to-end abuse */
        EPISODE_PROGRESS_MIN_SEC: 300,    /* 5 min real watch for episode progress XP */
        EPISODE_COMPLETE_MIN_PCT: 80,
        EPISODE_COMPLETE_MIN_SEC: 600,    /* 10 min real watch */
        FALLBACK_SEASON_EPISODES: 6,      /* Used only if TMDB episode_count is unavailable */
        XP_MOVIE_PROGRESS: 35,
        XP_MOVIE_COMPLETE: 85,
        XP_EPISODE_PROGRESS: 20,
        XP_EPISODE_COMPLETE: 45,
        XP_SEASON_COMPLETE: 180
    };
    
    function lpSafeHash(str) {
        try {
            if (window.Lampa && Lampa.Utils && typeof Lampa.Utils.hash === 'function') {
                return String(Lampa.Utils.hash(str));
            }
        } catch (e) {}
        /* Deterministic fallback hash matching standard string hashing */
        var h = 0;
        var s = String(str || '');
        for (var i = 0; i < s.length; i++) {
            h = ((h << 5) - h) + s.charCodeAt(i);
            h |= 0;
        }
        return String(h);
    }
    
    function lpExtractCardInfo(card, playerData) {
        var c = card || {};
        var p = playerData || {};
        var isSeries = Boolean(
            c.original_name ||
            c.first_air_date ||
            c.number_of_seasons ||
            (p && (p.season || p.episode))
        );
        var title = c.title || c.name || p.title || 'Видео';
        var origTitle = c.original_name || c.original_title || title;
        var id = c.id ? String(c.id) : lpSafeHash(origTitle);
        var season = parseInt(p.season || (p.timeline && p.timeline.season) || 0, 10) || 0;
        var episode = parseInt(p.episode || (p.timeline && p.timeline.episode) || 0, 10) || 0;
    
        var seasonEpisodeCount = 0;
        if (isSeries && c.seasons && Array.isArray(c.seasons) && season > 0) {
            for (var i = 0; i < c.seasons.length; i++) {
                if (parseInt(c.seasons[i].season_number, 10) === season) {
                    seasonEpisodeCount = parseInt(c.seasons[i].episode_count, 10) || 0;
                    break;
                }
            }
        }
    
        return {
            id: id,
            title: title,
            origTitle: origTitle,
            isSeries: isSeries,
            season: season,
            episode: episode,
            seasonEpisodeCount: seasonEpisodeCount
        };
    }
    
    function lpCreateWatchTracker(progression, hooks) {
        var hashToCard = {};
        var activeSession = null;
        var pendingCelebration = null;
    
        function getActiveMovieCard() {
            try {
                if (window.Lampa && Lampa.Activity && typeof Lampa.Activity.active === 'function') {
                    var act = Lampa.Activity.active();
                    if (act && act.movie) return act.movie;
                    if (act && act.card) return act.card;
                }
            } catch (e) {}
            return null;
        }
    
        function registerCardHashes(card) {
            if (!card) return;
            var origMovie = card.original_title || card.title;
            if (origMovie && !card.original_name) {
                hashToCard[lpSafeHash(origMovie)] = card;
            }
            if (card.original_name) {
                hashToCard[lpSafeHash(card.original_name)] = card;
                /* Pre-map common season 1..3 episode hashes when opening card */
                var maxSeasons = Math.min(card.number_of_seasons || 1, 5);
                for (var s = 1; s <= maxSeasons; s++) {
                    var epCount = 24;
                    if (card.seasons && Array.isArray(card.seasons)) {
                        for (var k = 0; k < card.seasons.length; k++) {
                            if (parseInt(card.seasons[k].season_number, 10) === s && card.seasons[k].episode_count) {
                                epCount = Math.min(card.seasons[k].episode_count, 40);
                                break;
                            }
                        }
                    }
                    for (var ep = 1; ep <= epCount; ep++) {
                        var hKey = lpSafeHash([s, ep, card.original_name].join(''));
                        hashToCard[hKey] = {
                            card: card,
                            season: s,
                            episode: ep
                        };
                    }
                }
            }
        }
    
        function resolveHashContext(hash) {
            var mapped = hashToCard[String(hash)];
            if (mapped) {
                if (mapped.card) {
                    return lpExtractCardInfo(mapped.card, { season: mapped.season, episode: mapped.episode });
                }
                return lpExtractCardInfo(mapped, null);
            }
            if (activeSession && activeSession.info) {
                return activeSession.info;
            }
            var currentMovie = getActiveMovieCard();
            if (currentMovie) {
                return lpExtractCardInfo(currentMovie, activeSession ? activeSession.rawPlayer : null);
            }
            return {
                id: 'hash_' + String(hash),
                title: (activeSession && activeSession.title) ? activeSession.title : 'Просмотр',
                origTitle: '',
                isSeries: false,
                season: 0,
                episode: 0,
                seasonEpisodeCount: 0
            };
        }
    
        function startSession(playerData) {
            var movieCard = (playerData && playerData.movie) || getActiveMovieCard();
            var info = lpExtractCardInfo(movieCard, playerData);
            var hash = (playerData && playerData.timeline && playerData.timeline.hash)
                ? String(playerData.timeline.hash)
                : lpSafeHash(info.isSeries && info.season && info.episode
                    ? [info.season, info.episode, info.origTitle].join('')
                    : (info.origTitle || info.title));
    
            activeSession = {
                hash: hash,
                info: info,
                title: info.title,
                rawPlayer: playerData || {},
                startedAt: Date.now(),
                lastTickAt: Date.now(),
                lastVideoTime: null,
                watchedSeconds: 0,
                isPlaying: true,
                maxPercent: 0
            };
    
            if (hooks && typeof hooks.onPlayerState === 'function') {
                hooks.onPlayerState(true, activeSession);
            }
        }
    
        function endSession() {
            if (activeSession) {
                flushSessionSeconds(activeSession);
                activeSession = null;
            }
            if (hooks && typeof hooks.onPlayerState === 'function') {
                hooks.onPlayerState(false, null);
            }
        }
    
        function addWatchedDelta(hashKey, deltaSec) {
            if (deltaSec <= 0 || deltaSec > 15) return;
            var state = progression.getState();
            if (!state.hashWatchSeconds) state.hashWatchSeconds = {};
            state.hashWatchSeconds[hashKey] = (state.hashWatchSeconds[hashKey] || 0) + deltaSec;
            state.stats.totalWatchSeconds = (state.stats.totalWatchSeconds || 0) + deltaSec;
        }
    
        function flushSessionSeconds(session) {
            if (!session) return;
            progression.checkAchievements();
            progression.saveState();
        }
    
        function evaluateMilestones(hashKey, percent, durationSec, info) {
            var state = progression.getState();
            var totalForHash = (state.hashWatchSeconds && state.hashWatchSeconds[hashKey]) ? state.hashWatchSeconds[hashKey] : 0;
            var sessionSec = (activeSession && activeSession.hash === hashKey) ? activeSession.watchedSeconds : 0;
            var realWatched = Math.max(totalForHash, sessionSec);
    
            var pct = parseFloat(percent) || 0;
            var dur = parseFloat(durationSec) || 0;
            var isNight = (function () {
                var hr = new Date().getHours();
                return hr >= 22 || hr < 4;
            })();
    
            if (info.isSeries) {
                var epTag = (info.season > 0 && info.episode > 0)
                    ? ('s' + info.season + 'e' + info.episode)
                    : ('h_' + hashKey);
                var epProgressKey = 'ep_prog:' + info.id + ':' + epTag;
                var epCompleteKey = 'ep_done:' + info.id + ':' + epTag;
    
                /* Episode Progress XP */
                if (!state.awardedKeys[epProgressKey] &&
                    (realWatched >= LP_WATCH_RULES.EPISODE_PROGRESS_MIN_SEC ||
                     (pct >= 40 && realWatched >= 180))) {
                    progression.grantXP(
                        LP_WATCH_RULES.XP_EPISODE_PROGRESS,
                        'Просмотр серии: ' + info.title,
                        epProgressKey
                    );
                }
    
                /* Episode Completion XP (requires real watch time OR >= 25% of duration) */
                var epMinReq = dur > 0 ? Math.min(LP_WATCH_RULES.EPISODE_COMPLETE_MIN_SEC, Math.max(180, dur * 0.25)) : LP_WATCH_RULES.EPISODE_COMPLETE_MIN_SEC;
                if (!state.awardedKeys[epCompleteKey] &&
                    pct >= LP_WATCH_RULES.EPISODE_COMPLETE_MIN_PCT &&
                    realWatched >= epMinReq) {
                    state.stats.episodesCompleted += 1;
                    if (isNight) state.stats.nightWatches += 1;
    
                    var epRes = progression.grantXP(
                        LP_WATCH_RULES.XP_EPISODE_COMPLETE,
                        'Серия завершена: ' + info.title + (info.season && info.episode ? ' (S' + info.season + 'E' + info.episode + ')' : ''),
                        epCompleteKey
                    );
    
                    /* Track Season Progress */
                    var seasonNum = info.season || 1;
                    var seasonKey = info.id + ':s' + seasonNum;
                    if (!state.seasonProgress[seasonKey]) state.seasonProgress[seasonKey] = [];
                    if (state.seasonProgress[seasonKey].indexOf(epTag) === -1) {
                        state.seasonProgress[seasonKey].push(epTag);
                    }
    
                    var requiredForSeason = info.seasonEpisodeCount > 0
                        ? info.seasonEpisodeCount
                        : LP_WATCH_RULES.FALLBACK_SEASON_EPISODES;
                    var seasonCompleteKey = 'season_done:' + seasonKey;
    
                    if (!state.awardedKeys[seasonCompleteKey] &&
                        state.seasonProgress[seasonKey].length >= requiredForSeason) {
                        state.stats.seasonsCompleted += 1;
                        progression.grantXP(
                            LP_WATCH_RULES.XP_SEASON_COMPLETE,
                            'Сезон завершён: ' + info.title + ' (Сезон ' + seasonNum + ')',
                            seasonCompleteKey
                        );
                    }
    
                    progression.saveState();
                    pendingCelebration = {
                        title: info.title,
                        type: 'episode',
                        leveledUp: epRes.leveledUp
                    };
                }
            } else {
                var movProgressKey = 'mov_prog:' + info.id;
                var movCompleteKey = 'mov_done:' + info.id;
    
                /* Movie Progress XP */
                if (!state.awardedKeys[movProgressKey] &&
                    (realWatched >= LP_WATCH_RULES.MOVIE_PROGRESS_MIN_SEC ||
                     (pct >= LP_WATCH_RULES.MOVIE_PROGRESS_MIN_PCT && realWatched >= 300))) {
                    state.stats.moviesProgressed += 1;
                    progression.grantXP(
                        LP_WATCH_RULES.XP_MOVIE_PROGRESS,
                        'Просмотр фильма: ' + info.title,
                        movProgressKey
                    );
                }
    
                /* Movie Completion Bonus */
                var movMinReq = dur > 0 ? Math.min(LP_WATCH_RULES.MOVIE_COMPLETE_MIN_SEC, Math.max(300, dur * 0.25)) : LP_WATCH_RULES.MOVIE_COMPLETE_MIN_SEC;
                if (!state.awardedKeys[movCompleteKey] &&
                    pct >= LP_WATCH_RULES.MOVIE_COMPLETE_MIN_PCT &&
                    realWatched >= movMinReq) {
                    state.stats.moviesCompleted += 1;
                    if (isNight) state.stats.nightWatches += 1;
    
                    var movRes = progression.grantXP(
                        LP_WATCH_RULES.XP_MOVIE_COMPLETE,
                        'Фильм завершён: ' + info.title,
                        movCompleteKey
                    );
                    progression.saveState();
                    pendingCelebration = {
                        title: info.title,
                        type: 'movie',
                        leveledUp: movRes.leveledUp
                    };
                }
            }
        }
    
        function handleTimeUpdate(currentTime, duration) {
            if (!activeSession || !activeSession.isPlaying) return;
            var now = Date.now();
            var cur = parseFloat(currentTime);
            var dur = parseFloat(duration) || 0;
    
            if (!isNaN(cur)) {
                if (activeSession.lastVideoTime !== null) {
                    var videoDelta = cur - activeSession.lastVideoTime;
                    var wallDelta = (now - activeSession.lastTickAt) / 1000;
                    /* Accept only real forward playback (reject jumps/scrubbing) */
                    if (videoDelta > 0 && videoDelta <= 5 && wallDelta <= 10) {
                        activeSession.watchedSeconds += videoDelta;
                        addWatchedDelta(activeSession.hash, videoDelta);
                    }
                }
                activeSession.lastVideoTime = cur;
                activeSession.lastTickAt = now;
    
                if (dur > 0) {
                    var pct = Math.min(100, Math.round((cur / dur) * 100));
                    if (pct > activeSession.maxPercent) activeSession.maxPercent = pct;
                    /* Check milestones periodically every ~15 seconds of playback */
                    if (Math.floor(activeSession.watchedSeconds) % 15 === 0) {
                        evaluateMilestones(activeSession.hash, pct, dur, activeSession.info);
                    }
                }
            }
        }
    
        function handleTimelineUpdate(data) {
            if (!data || !data.hash) return;
            var hashKey = String(data.hash);
            var pct = parseFloat(data.percent) || 0;
            var dur = parseFloat(data.duration) || 0;
            var time = parseFloat(data.time) || 0;
            if (!pct && dur > 0 && time > 0) {
                pct = Math.min(100, Math.round((time / dur) * 100));
            }
    
            var info = resolveHashContext(hashKey);
    
            /* If Timeline updated via an external player (no active internal PlayerVideo ticks),
               credit conservative real delta based on timecode if within reasonable bounds */
            if (!activeSession && time > 0) {
                var state = progression.getState();
                var prev = (state.hashWatchSeconds && state.hashWatchSeconds[hashKey]) ? state.hashWatchSeconds[hashKey] : 0;
                if (time > prev) {
                    var externalDelta = Math.min(time - prev, 1200); /* cap single external report to 20 min */
                    state.hashWatchSeconds[hashKey] = prev + externalDelta;
                    state.stats.totalWatchSeconds = (state.stats.totalWatchSeconds || 0) + externalDelta;
                }
            }
    
            evaluateMilestones(hashKey, pct, dur, info);
        }
    
        function attachListeners() {
            if (!window.Lampa) return;
    
            /* 1. Capture opened card metadata for hash mapping */
            if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
                Lampa.Listener.follow('full', function (e) {
                    if (e && (e.type === 'complite' || e.type === 'complete') && e.data && e.data.movie) {
                        registerCardHashes(e.data.movie);
                    }
                });
            }
    
            /* 2. Internal Lampa Player start/destroy */
            if (Lampa.Player && Lampa.Player.listener && typeof Lampa.Player.listener.follow === 'function') {
                Lampa.Player.listener.follow('start', function (e) {
                    startSession(e);
                });
                Lampa.Player.listener.follow('destroy', function () {
                    endSession();
                });
            }
    
            /* 3. Internal Lampa PlayerVideo real playback ticks */
            if (Lampa.PlayerVideo && Lampa.PlayerVideo.listener && typeof Lampa.PlayerVideo.listener.follow === 'function') {
                Lampa.PlayerVideo.listener.follow('play', function () {
                    if (activeSession) {
                        activeSession.isPlaying = true;
                        activeSession.lastTickAt = Date.now();
                    }
                });
                Lampa.PlayerVideo.listener.follow('pause', function () {
                    if (activeSession) activeSession.isPlaying = false;
                });
                Lampa.PlayerVideo.listener.follow('timeupdate', function (e) {
                    if (e) handleTimeUpdate(e.current || e.time, e.duration);
                });
                Lampa.PlayerVideo.listener.follow('ended', function (e) {
                    if (activeSession) {
                        var dur = (e && e.duration) ? e.duration : 0;
                        evaluateMilestones(activeSession.hash, 100, dur, activeSession.info);
                    }
                });
            }
    
            /* 4. Official Lampa Timeline updates (internal + external players reporting timecode) */
            if (Lampa.Timeline && Lampa.Timeline.listener && typeof Lampa.Timeline.listener.follow === 'function') {
                Lampa.Timeline.listener.follow('update', function (e) {
                    if (e && e.data) handleTimelineUpdate(e.data);
                });
            }
        }
    
        function consumePendingCelebration() {
            var c = pendingCelebration;
            pendingCelebration = null;
            return c;
        }
    
        return {
            attachListeners: attachListeners,
            registerCardHashes: registerCardHashes,
            startSession: startSession,
            endSession: endSession,
            handleTimeUpdate: handleTimeUpdate,
            handleTimelineUpdate: handleTimelineUpdate,
            consumePendingCelebration: consumePendingCelebration
        };
    }
    


    /* ==================== behavior.js ==================== */

    /* ==========================================================================
       LAMPA PET 2.0 — 15-State Context-Aware AI Finite State Machine
       States: idle, walking, running, sitting, sleeping, playing, exploring,
               watching, climbing, jumping, interacting, reacting, celebrating,
               scared, curious
       Context-aware across Main, Movie/Series Card, Seasons, Settings, Search,
       Favorites, History & Sidebar Menu. Zero input blocking, TV-optimized.
       ========================================================================== */
    
    var LP_FSM_STATES = [
        'idle', 'walking', 'running', 'sitting', 'sleeping',
        'playing', 'exploring', 'watching', 'climbing', 'jumping',
        'interacting', 'reacting', 'celebrating', 'scared', 'curious'
    ];
    
    var LP_STATUS_LABELS = {
        idle:        'Спокойно осматривается',
        walking:     'Прогуливается со следами лапок',
        running:     'Носится по экрану!',
        sitting:     'Сидит и отдыхает',
        sleeping:    'Сладко спит',
        playing:     'Играет с клубком или бабочкой',
        exploring:   'Исследует интерфейс Lampa',
        watching:    'Внимательно наблюдает за экраном',
        climbing:    'Забирается на край постера',
        jumping:     'Игриво прыгает!',
        interacting: 'Взаимодействует с постером',
        reacting:    'Реагирует на открытый раздел',
        celebrating: 'Радуется вместе с тобой!',
        scared:      'Ой! Слегка испугался!',
        curious:     'С любопытством изучает детали'
    };
    
    function lpCreateBehaviorEngine(progression) {
        var stageEl = null;
        var petEl = null;
        var innerEl = null;
        var flipEl = null;
        var bubbleEl = null;
        var fxEl = null;
        var butterflyEl = null;
    
        var x = 120;
        var y = 500;
        var targetX = 120;
        var targetY = 500;
        var direction = 'left';
    
        var currentState = 'idle';
        var currentSub = '';
        var currentPose = 'stand';
        var lastRenderedHealth = 'healthy';
        var stateHistory = [];
        var contextHistory = {};
        var lastContext = 'main';
    
        var isVisible = false;
        var isPaused = false;
        var isPlayerActive = false;
        var isHubActive = false;
    
        var rafId = null;
        var stateTimer = null;
        var fxTimer = null;
        var bubbleTimer = null;
        var healthCheckTimer = null;
        var lastFrameTs = 0;
        var lastFocusReactionAt = 0;
        var lastRareEventAt = 0;
        var pawDistAccum = 0;
        var activePawCount = 0;
    
        function getEffectiveScale() {
            var set = progression.getSettings();
            if (set.size === 'small') return 0.56;
            if (set.size === 'medium') return 0.78;
            if (set.size === 'large') return 1.00;
            return progression.getGrowth().scale;
        }
    
        function getPetBoxSize() {
            var sc = getEffectiveScale();
            return { w: Math.round(154 * sc), h: Math.round(135 * sc), scale: sc };
        }
    
        function getSpeedPxPerSec(isRunning) {
            var sp = progression.getSettings().speed;
            var base = sp === 'slow' ? 62 : (sp === 'fast' ? 148 : 98);
            return isRunning ? Math.round(base * 1.95) : base;
        }
    
        function getSafeBounds() {
            var w = window.innerWidth || 1280;
            var h = window.innerHeight || 720;
            var box = getPetBoxSize();
            var headH = 68;
            var headEl = document.querySelector('.head');
            if (headEl && headEl.getBoundingClientRect) {
                var hr = headEl.getBoundingClientRect();
                if (hr.height > 30 && hr.height < 180) headH = Math.ceil(hr.bottom) + 6;
            }
            return {
                minX: 16,
                maxX: Math.max(16, w - box.w - 20),
                minY: headH,
                maxY: Math.max(headH, h - box.h - 14),
                viewportW: w,
                viewportH: h,
                headH: headH,
                boxW: box.w,
                boxH: box.h
            };
        }
    
        function clampPosition(px, py) {
            var b = getSafeBounds();
            return {
                x: Math.max(b.minX, Math.min(b.maxX, px)),
                y: Math.max(b.minY, Math.min(b.maxY, py))
            };
        }
    
        function applyTransform() {
            if (!petEl) return;
            var sc = getEffectiveScale();
            petEl.style.webkitTransform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
            petEl.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
            if (innerEl) {
                innerEl.style.webkitTransform = 'scale(' + sc.toFixed(3) + ')';
                innerEl.style.transform = 'scale(' + sc.toFixed(3) + ')';
            }
            if (direction === 'right') petEl.classList.add('lp-dir-right');
            else petEl.classList.remove('lp-dir-right');
        }
    
        function renderCharacterSvg(poseOverride) {
            if (!flipEl) return;
            var health = progression.getHealth();
            var pose = poseOverride || currentPose || 'stand';
            currentPose = pose;
            lastRenderedHealth = health.status;
            flipEl.innerHTML = lpBuildPetSVG(progression.getState().equipped, pose, health.status);
    
            if (petEl) {
                petEl.classList.remove('lp-health-healthy', 'lp-health-lonely', 'lp-health-dying', 'lp-health-dead');
                petEl.classList.add('lp-health-' + health.status);
            }
        }
    
        function showBubble(text, durationMs) {
            if (!bubbleEl || !text) return;
            bubbleEl.textContent = text;
            bubbleEl.classList.add('lp-bubble-show');
            clearTimeout(bubbleTimer);
            bubbleTimer = setTimeout(function () {
                if (bubbleEl) bubbleEl.classList.remove('lp-bubble-show');
            }, durationMs || 2800);
        }
    
        function spawnParticle(symbol) {
            if (!fxEl || isPaused || !isVisible) return;
            if (fxEl.children && fxEl.children.length >= 4) return;
            var node = document.createElement('div');
            node.className = 'lp-fx-item';
            node.textContent = symbol;
            node.style.left = (48 + Math.random() * 24) + '%';
            fxEl.appendChild(node);
            setTimeout(function () {
                if (node.parentNode) node.parentNode.removeChild(node);
            }, 1900);
        }
    
        function spawnPawPrint() {
            if (!stageEl || isPaused || !isVisible) return;
            var maxPaws = progression.getSettings().lowPower ? 2 : 6;
            if (activePawCount >= maxPaws) return;
            var box = getPetBoxSize();
            var paw = document.createElement('div');
            paw.className = 'lp-pawprint';
            paw.innerHTML = lpBuildPawPrintSVG();
            paw.style.left = Math.round(x + box.w * 0.45) + 'px';
            paw.style.top = Math.round(y + box.h - 14) + 'px';
            stageEl.appendChild(paw);
            activePawCount++;
            setTimeout(function () {
                if (paw.parentNode) paw.parentNode.removeChild(paw);
                activePawCount = Math.max(0, activePawCount - 1);
            }, 3250);
        }
    
        function spawnPosterScratchMarks(cardRect) {
            if (!stageEl || !cardRect) return;
            var fx = document.createElement('div');
            fx.className = 'lp-scratch-fx';
            fx.innerHTML = lpBuildScratchMarksSVG();
            fx.style.left = Math.max(12, Math.round(cardRect.right - 84)) + 'px';
            fx.style.top = Math.max(60, Math.round(cardRect.bottom - 90)) + 'px';
            stageEl.appendChild(fx);
            setTimeout(function () {
                if (fx.parentNode) fx.parentNode.removeChild(fx);
            }, 4250);
        }
    
        function removeButterfly() {
            if (butterflyEl && butterflyEl.parentNode) {
                butterflyEl.parentNode.removeChild(butterflyEl);
            }
            butterflyEl = null;
        }
    
        function spawnButterflyNear(tx, ty) {
            if (!stageEl || progression.getSettings().lowPower) return;
            removeButterfly();
            butterflyEl = document.createElement('div');
            butterflyEl.className = 'lp-butterfly';
            butterflyEl.innerHTML = lpBuildButterflySVG();
            butterflyEl.style.left = Math.round(tx) + 'px';
            butterflyEl.style.top = Math.max(64, Math.round(ty - 24)) + 'px';
            stageEl.appendChild(butterflyEl);
            setTimeout(removeButterfly, 4200);
        }
    
        function clearStateClasses() {
            if (!petEl) return;
            for (var i = 0; i < LP_FSM_STATES.length; i++) {
                petEl.classList.remove('lp-state-' + LP_FSM_STATES[i]);
            }
            petEl.classList.remove('lp-sub-groom', 'lp-sub-scratch', 'lp-sub-wave', 'lp-sub-chase_tail', 'lp-hiding');
        }
    
        function transition(nextState, durationMs, opts) {
            if (!petEl) return;
            var o = opts || {};
            clearStateClasses();
            clearInterval(fxTimer);
            fxTimer = null;
    
            currentState = nextState;
            currentSub = o.sub || '';
            petEl.classList.add('lp-state-' + currentState);
            if (currentSub) petEl.classList.add('lp-sub-' + currentSub);
            if (o.hiding) petEl.classList.add('lp-hiding');
    
            var targetPose = o.pose || (
                currentState === 'sleeping' ? 'sleep' :
                (currentState === 'sitting' || currentState === 'watching' ? 'sit' :
                (currentState === 'playing' && currentSub === 'yarn' ? 'play' : 'stand'))
            );
            if (targetPose !== currentPose) {
                renderCharacterSvg(targetPose);
            }
    
            stateHistory.push(currentState + (currentSub ? ':' + currentSub : ''));
            if (stateHistory.length > 5) stateHistory.shift();
    
            if (currentState === 'sleeping') {
                spawnParticle('z');
                fxTimer = setInterval(function () { spawnParticle(Math.random() > 0.5 ? 'Z' : 'z'); }, 1300);
            } else if (currentState === 'celebrating') {
                spawnParticle('♥');
                fxTimer = setInterval(function () { spawnParticle(Math.random() > 0.5 ? '♥' : '★'); }, 850);
            } else if (currentState === 'curious') {
                spawnParticle('?');
            } else if (currentState === 'scared') {
                spawnParticle('!');
            } else if (o.particle) {
                spawnParticle(o.particle);
            }
    
            if (o.bubble) showBubble(o.bubble, o.bubbleMs || 2800);
    
            if (durationMs && durationMs > 0) {
                scheduleNextDecision(durationMs, o.after);
            }
        }
    
        function scheduleNextDecision(delayMs, afterFn) {
            clearTimeout(stateTimer);
            var mult = progression.getSettings().lowPower ? 1.45 : 1.0;
            stateTimer = setTimeout(function () {
                if (!isVisible || isPaused) return;
                if (typeof afterFn === 'function') afterFn();
                else decideNextBehavior();
            }, Math.round(delayMs * mult));
        }
    
        function stopMovement() {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }
    
        function moveTo(tx, ty, mode, onArrive) {
            var clamped = clampPosition(tx, ty);
            targetX = clamped.x;
            targetY = clamped.y;
            var dx = targetX - x;
            if (Math.abs(dx) > 4) direction = dx >= 0 ? 'right' : 'left';
            applyTransform();
    
            var isRun = (mode === 'running');
            var moveState = mode || 'walking';
            transition(moveState, 0, { pose: 'stand' });
    
            stopMovement();
            lastFrameTs = Date.now();
            pawDistAccum = 0;
    
            function step() {
                if (!isVisible || isPaused || (currentState !== 'walking' && currentState !== 'running' && currentState !== 'exploring' && currentState !== 'climbing')) {
                    rafId = null;
                    return;
                }
                var now = Date.now();
                var dt = Math.min(0.08, (now - lastFrameTs) / 1000);
                lastFrameTs = now;
    
                var remX = targetX - x;
                var remY = targetY - y;
                var dist = Math.sqrt(remX * remX + remY * remY);
                var stepDist = getSpeedPxPerSec(isRun) * dt;
    
                if (dist <= stepDist + 2) {
                    x = targetX;
                    y = targetY;
                    applyTransform();
                    rafId = null;
                    if (typeof onArrive === 'function') onArrive();
                    return;
                }
    
                x += (remX / dist) * stepDist;
                y += (remY / dist) * stepDist;
                pawDistAccum += stepDist;
                if (pawDistAccum >= (isRun ? 54 : 42)) {
                    pawDistAccum = 0;
                    spawnPawPrint();
                }
                applyTransform();
                rafId = requestAnimationFrame(step);
            }
    
            rafId = requestAnimationFrame(step);
        }
    
        /* Detect current active Lampa UI context */
        function detectUIContext() {
            if (document.querySelector('.settings') || document.querySelector('.settings__content')) return 'settings';
            if (document.querySelector('.search') || document.querySelector('.search__input')) return 'search';
            try {
                if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.enabled === 'function') {
                    var ctrl = Lampa.Controller.enabled();
                    if (ctrl && ctrl.name === 'menu') return 'menu';
                }
                if (window.Lampa && Lampa.Activity && typeof Lampa.Activity.active === 'function') {
                    var act = Lampa.Activity.active();
                    if (act && act.component) {
                        if (act.component === 'lampa_pet_hub') return 'hub';
                        if (act.component === 'full') return 'full';
                        if (act.component === 'bookmarks' || act.component === 'favorite') return 'favorites';
                        if (act.component === 'history') return 'history';
                        if (act.component === 'main') return 'main';
                        return act.component;
                    }
                }
            } catch (e) {}
            return 'main';
        }
    
        function getVisibleCards() {
            var b = getSafeBounds();
            var cards = document.querySelectorAll('.activity--active .card, .activity--active .card--wide, .card');
            var list = [];
            for (var i = 0; i < cards.length; i++) {
                var r = cards[i].getBoundingClientRect();
                if (r.width > 70 && r.height > 70 && r.top >= b.headH - 12 && r.bottom <= b.viewportH - 8 && r.left >= 0 && r.right <= b.viewportW) {
                    list.push(cards[i]);
                }
            }
            return list;
        }
    
        /* Contextual Actions */
        function sleepOnPoster(specificCard) {
            var cards = specificCard ? [specificCard] : getVisibleCards();
            if (cards.length === 0) {
                transition('sleeping', 6500, {
                    pose: 'sleep',
                    after: function () { stretchAfterSleep(); }
                });
                return false;
            }
            var card = cards[Math.floor(Math.random() * cards.length)];
            var rect = card.getBoundingClientRect();
            var b = getSafeBounds();
            var tx = Math.max(b.minX, Math.min(b.maxX, rect.left + rect.width * 0.48 - b.boxW * 0.5));
            var ty = Math.max(b.headH - 16, rect.top - Math.round(b.boxH * 0.56));
    
            moveTo(tx, ty, 'climbing', function () {
                direction = 'left';
                applyTransform();
                transition('sleeping', 7200 + Math.random() * 4200, {
                    pose: 'sleep',
                    after: function () { stretchAfterSleep(); }
                });
            });
            return true;
        }
    
        function stretchAfterSleep() {
            transition('sitting', 2400, {
                pose: 'stretch',
                bubble: 'Мррр... хорошо поспал!',
                bubbleMs: 2200
            });
        }
    
        function scratchPoster(specificCard) {
            var cards = specificCard ? [specificCard] : getVisibleCards();
            if (cards.length === 0) return false;
            var card = cards[Math.floor(Math.random() * cards.length)];
            var rect = card.getBoundingClientRect();
            var b = getSafeBounds();
            var tx = Math.max(b.minX, Math.min(b.maxX, rect.right - Math.round(b.boxW * 0.72)));
            var ty = Math.max(b.headH, Math.min(b.maxY, rect.bottom - Math.round(b.boxH * 0.76)));
    
            moveTo(tx, ty, 'walking', function () {
                direction = 'left';
                applyTransform();
                spawnPosterScratchMarks(card.getBoundingClientRect());
                var st = progression.getState();
                st.stats.scratchesMade = (st.stats.scratchesMade || 0) + 1;
                progression.checkAchievements();
                progression.saveState();
                transition('interacting', 2600, {
                    sub: 'scratch',
                    pose: 'stand',
                    bubble: 'Царап-царап! Точу когти!'
                });
            });
            return true;
        }
    
        function triggerRareEvent() {
            var now = Date.now();
            if (now - lastRareEventAt < 42000) return false;
            lastRareEventAt = now;
    
            var st = progression.getState();
            st.stats.rareEventsSeen = (st.stats.rareEventsSeen || 0) + 1;
            progression.saveState();
    
            var b = getSafeBounds();
            var level = st.level || 1;
            var events = ['sneeze', 'chase_tail', 'groom', 'yarn_play', 'wave_user', 'stretch'];
            if (level >= 3 && !progression.getSettings().lowPower) events.push('chase_butterfly');
            if (level >= 4) events.push('zoomies');
    
            var pick = events[Math.floor(Math.random() * events.length)];
            if (pick === 'sneeze') {
                transition('scared', 1900, { pose: 'stand', bubble: 'Апчхи! Будь здоров!', particle: '💨' });
            } else if (pick === 'chase_tail') {
                transition('playing', 3200, { sub: 'chase_tail', pose: 'stand', bubble: 'Поймаю свой хвост!' });
            } else if (pick === 'groom') {
                transition('sitting', 3600, { sub: 'groom', pose: 'sit', bubble: 'Умываю мордочку...' });
            } else if (pick === 'yarn_play') {
                transition('playing', 4200, { sub: 'yarn', pose: 'play', bubble: 'Мой любимый клубок!' });
            } else if (pick === 'wave_user') {
                transition('reacting', 2600, { sub: 'wave', pose: 'sit', bubble: 'Мяу! Привет!', particle: '♥' });
            } else if (pick === 'stretch') {
                transition('sitting', 2400, { pose: 'stretch', bubble: 'Потягиваюсь...' });
            } else if (pick === 'chase_butterfly') {
                var bx = b.minX + Math.random() * (b.maxX - b.minX);
                var by = Math.max(b.minY + 40, b.maxY - 60);
                spawnButterflyNear(bx, by);
                moveTo(bx, by, 'running', function () {
                    transition('jumping', 1600, { pose: 'stand', bubble: 'Почти поймал бабочку!' });
                });
            } else if (pick === 'zoomies') {
                var zx = x < b.viewportW * 0.5 ? b.maxX - 30 : b.minX + 30;
                moveTo(zx, b.maxY, 'running', function () {
                    transition('jumping', 1500, { pose: 'stand', bubble: 'Тыгыдык!' });
                });
            }
            return true;
        }
    
        function pickNonRepeating(contextKey, options) {
            var prev = contextHistory[contextKey] || '';
            var filtered = [];
            for (var i = 0; i < options.length; i++) {
                if (options[i] !== prev) filtered.push(options[i]);
            }
            var pool = filtered.length > 0 ? filtered : options;
            var chosen = pool[Math.floor(Math.random() * pool.length)];
            contextHistory[contextKey] = chosen;
            return chosen;
        }
    
        /* React intelligently to opened Lampa screens (Settings, Movie Card, Search, Menu, Favorites, History) */
        function reactToContextChange(ctxName) {
            if (!isVisible || isPaused) return;
            var health = progression.getHealth();
            if (health.status === 'dying' || health.status === 'dead') return;
    
            lastContext = ctxName;
            var b = getSafeBounds();
    
            if (ctxName === 'settings') {
                /* Find Settings panel edge (usually on the right) and sit cleanly beside it without covering text */
                var setPanel = document.querySelector('.settings__content, .settings');
                var sx = b.minX + 30;
                var sy = b.maxY - 24;
                if (setPanel && setPanel.getBoundingClientRect) {
                    var sr = setPanel.getBoundingClientRect();
                    if (sr.left > b.boxW + 24) {
                        sx = sr.left - b.boxW - 10;
                        sy = Math.min(b.maxY, Math.max(b.minY + 40, sr.top + sr.height * 0.55));
                    }
                }
                var setAct = pickNonRepeating('settings', ['peek', 'sit_watch', 'curious']);
                moveTo(sx, sy, 'exploring', function () {
                    direction = 'right';
                    applyTransform();
                    if (setAct === 'peek') {
                        transition('interacting', 4200, { pose: 'stand', hiding: true, bubble: 'Что там в настройках?' });
                    } else if (setAct === 'curious') {
                        transition('curious', 4000, { pose: 'sit', bubble: 'Изучаю меню настроек...' });
                    } else {
                        transition('watching', 4600, { pose: 'sit' });
                    }
                });
                return;
            }
    
            if (ctxName === 'search') {
                var sAct = pickNonRepeating('search', ['watch_input', 'curious']);
                moveTo(b.maxX - 40, b.minY + 34, 'walking', function () {
                    direction = 'left';
                    applyTransform();
                    transition(sAct === 'curious' ? 'curious' : 'watching', 4600, {
                        pose: 'sit',
                        bubble: 'Что будем искать?'
                    });
                });
                return;
            }
    
            if (ctxName === 'menu') {
                /* Step neatly beside the left sidebar edge so it never blocks menu text */
                var menuEl = document.querySelector('.menu');
                var mx = 260;
                if (menuEl && menuEl.getBoundingClientRect) {
                    var mr = menuEl.getBoundingClientRect();
                    if (mr.right > 60 && mr.right < b.viewportW - b.boxW - 20) mx = mr.right + 10;
                }
                var mAct = pickNonRepeating('menu', ['peek_menu', 'step_aside']);
                moveTo(mx, b.maxY - 28, 'walking', function () {
                    direction = 'left';
                    applyTransform();
                    transition('reacting', 3600, {
                        pose: mAct === 'peek_menu' ? 'stand' : 'sit',
                        bubble: mAct === 'peek_menu' ? 'Куда пойдём дальше?' : null
                    });
                });
                return;
            }
    
            if (ctxName === 'full') {
                /* Movie or Series detail page: inspect poster or sit near description */
                var poster = document.querySelector('.full-start-new__poster, .full-start__poster, .full-start__img');
                var px = b.minX + 36;
                var py = b.maxY - 12;
                var fAct = pickNonRepeating('full', ['inspect_poster', 'sleep_poster_top', 'sit_details', 'peek_poster']);
                if (poster && poster.getBoundingClientRect) {
                    var pr = poster.getBoundingClientRect();
                    if (pr.width > 50 && pr.height > 50) {
                        if (fAct === 'sleep_poster_top') {
                            moveTo(pr.left + pr.width * 0.5 - b.boxW * 0.5, Math.max(b.headH - 12, pr.top - b.boxH * 0.52), 'climbing', function () {
                                direction = 'left';
                                applyTransform();
                                transition('sleeping', 6800, { pose: 'sleep', after: stretchAfterSleep });
                            });
                            return;
                        }
                        px = Math.min(b.maxX, pr.right + 8);
                        py = Math.min(b.maxY, pr.bottom - b.boxH * 0.85);
                    }
                }
                moveTo(px, py, 'exploring', function () {
                    direction = 'left';
                    applyTransform();
                    if (fAct === 'peek_poster') {
                        transition('interacting', 4200, { pose: 'stand', hiding: true, bubble: 'Выглядит интересно!' });
                    } else if (fAct === 'sit_details') {
                        transition('watching', 4600, { pose: 'sit', bubble: 'Читаю описание фильма...' });
                    } else {
                        transition('curious', 4000, { pose: 'sit', bubble: 'Классный постер!' });
                    }
                });
                return;
            }
    
            if (ctxName === 'favorites' || ctxName === 'history') {
                moveTo(b.maxX - 48, b.maxY - 14, 'exploring', function () {
                    transition('curious', 3800, {
                        pose: 'sit',
                        bubble: ctxName === 'favorites' ? 'Осматриваю избранное!' : 'Вспоминаю просмотренное...'
                    });
                });
            }
        }
    
        function evaluateHealthBehavior() {
            var health = progression.getHealth();
            if (health.status !== lastRenderedHealth) {
                renderCharacterSvg();
            }
            if (health.status === 'dead') {
                stopMovement();
                transition('idle', 9000, { pose: 'stand', bubble: 'Котёнок ослаб без фильмов... Включите фильм!', bubbleMs: 4000 });
                return true;
            }
            if (health.status === 'dying') {
                stopMovement();
                transition('idle', 6500, { pose: 'sit', bubble: 'Мяу... мне плохо без кино (3+ дня)...', bubbleMs: 3600 });
                return true;
            }
            return false;
        }
    
        /* Core Autonomous AI Decision Loop (Never repeats simple left-right pacing) */
        function decideNextBehavior() {
            if (evaluateHealthBehavior()) return;
    
            var settings = progression.getSettings();
            var health = progression.getHealth();
            if (!settings.randomActions) {
                transition('sitting', 6000, { pose: 'sit' });
                return;
            }
    
            if (health.status === 'lonely' && Math.random() < 0.55) {
                transition(Math.random() < 0.5 ? 'sitting' : 'sleeping', 5500, {
                    pose: Math.random() < 0.5 ? 'sit' : 'sleep',
                    bubble: Math.random() < 0.5 ? 'Скучаю... посмотрим фильм?' : null
                });
                return;
            }
    
            /* 14% chance of a special rare event */
            if (Math.random() < 0.14 && triggerRareEvent()) return;
    
            var ctx = detectUIContext();
            var cards = getVisibleCards();
            var roll = Math.random();
    
            /* Poster / Environment interactions (55% weight when cards exist!) */
            if (settings.posterInteract && cards.length > 0 && roll < 0.58) {
                var card = cards[Math.floor(Math.random() * cards.length)];
                var rect = card.getBoundingClientRect();
                var b = getSafeBounds();
                var actionRoll = Math.random();
    
                if (actionRoll < 0.24) {
                    sleepOnPoster(card);
                    return;
                }
                if (actionRoll < 0.44) {
                    scratchPoster(card);
                    return;
                }
                if (actionRoll < 0.64) {
                    /* Hide / peek behind poster edge */
                    var hx = Math.max(b.minX, Math.min(b.maxX, rect.left - Math.round(b.boxW * 0.48)));
                    var hy = Math.max(b.headH, Math.min(b.maxY, rect.bottom - Math.round(b.boxH * 0.85)));
                    moveTo(hx, hy, 'exploring', function () {
                        direction = 'right';
                        applyTransform();
                        transition('interacting', 3800, { pose: 'stand', hiding: true, bubble: 'Прячусь за постером!' });
                    });
                    return;
                }
                /* Sit beside poster and watch it */
                var sx = Math.max(b.minX, Math.min(b.maxX, rect.right - Math.round(b.boxW * 0.65)));
                var sy = Math.max(b.headH, Math.min(b.maxY, rect.bottom - Math.round(b.boxH * 0.78)));
                moveTo(sx, sy, 'walking', function () {
                    direction = 'left';
                    applyTransform();
                    transition(Math.random() < 0.5 ? 'watching' : 'curious', 4000, { pose: 'sit' });
                });
                return;
            }
    
            /* Rich non-repetitive cat activities (no boring back-and-forth!) */
            var actPick = pickNonRepeating('idle_mix', ['play_yarn', 'groom', 'stretch', 'sit_watch', 'jump_hop', 'sleep_floor', 'explore_corner']);
            var bounds = getSafeBounds();
    
            if (actPick === 'play_yarn') {
                transition('playing', 4400, { sub: 'yarn', pose: 'play', bubble: 'Играю с клубком!' });
            } else if (actPick === 'groom') {
                transition('sitting', 3800, { sub: 'groom', pose: 'sit' });
            } else if (actPick === 'stretch') {
                transition('sitting', 2400, { pose: 'stretch' });
            } else if (actPick === 'jump_hop') {
                transition('jumping', 2000, { pose: 'stand' });
            } else if (actPick === 'sleep_floor') {
                transition('sleeping', 6200, { pose: 'sleep', after: stretchAfterSleep });
            } else if (actPick === 'explore_corner') {
                var nx = bounds.minX + Math.random() * (bounds.maxX - bounds.minX);
                var ny = bounds.maxY - Math.random() * Math.min(90, bounds.maxY - bounds.minY);
                moveTo(nx, ny, 'exploring', function () {
                    transition('idle', 2800, { pose: 'sit' });
                });
            } else {
                transition('watching', 3600, { pose: 'sit' });
            }
        }
    
        function reactToFocusedElement(el) {
            if (!isVisible || isPaused || !progression.getSettings().posterInteract) return;
            var health = progression.getHealth();
            if (health.status === 'dying' || health.status === 'dead') return;
            if (!el || !el.getBoundingClientRect) return;
    
            var now = Date.now();
            if (now - lastFocusReactionAt < 2600) return;
            lastFocusReactionAt = now;
    
            var rect = el.getBoundingClientRect();
            if (!rect || rect.width < 30) return;
    
            /* Turn head/body smoothly toward focused element */
            var center = rect.left + rect.width * 0.5;
            direction = (center >= x + 40) ? 'right' : 'left';
            applyTransform();
    
            /* Occasional contextual move to focused card */
            var isCard = el.classList && (el.classList.contains('card') || el.classList.contains('full-episode'));
            if (isCard && Math.random() < 0.35) {
                var b = getSafeBounds();
                var tx = Math.max(b.minX, Math.min(b.maxX, rect.right - Math.round(b.boxW * 0.72)));
                var ty = Math.max(b.headH, Math.min(b.maxY, rect.bottom - Math.round(b.boxH * 0.78)));
                moveTo(tx, ty, 'walking', function () {
                    transition('curious', 3200, { pose: 'sit' });
                });
            } else {
                transition('reacting', 2200, { pose: 'sit' });
            }
        }
    
        function celebrate(message) {
            if (!isVisible) return;
            stopMovement();
            transition('celebrating', 4600, {
                pose: 'stand',
                bubble: message || 'Мурр! Отличный просмотр!',
                bubbleMs: 4000
            });
        }
    
        function petInteraction() {
            var health = progression.getHealth();
            if (health.status === 'dead' || health.status === 'dying') {
                showBubble('Включите фильм или серию, чтобы спасти котика!', 3400);
                return;
            }
            stopMovement();
            transition('celebrating', 3200, { pose: 'sit', bubble: 'Мурр-мяу! ♥' });
        }
    
        function evaluateVisibility() {
            var s = progression.getSettings();
            var ctx = detectUIContext();
            isHubActive = (ctx === 'hub');
            var shouldShow = Boolean(s.enabled && !s.tempHidden && !isPlayerActive && !isHubActive);
            isVisible = shouldShow;
            if (!stageEl) return;
            if (shouldShow) {
                stageEl.classList.remove('lp-hidden');
                if (!document.hidden && !isPaused) {
                    stageEl.classList.remove('lp-paused');
                    if (!stateTimer && currentState !== 'walking' && currentState !== 'running' && currentState !== 'exploring' && currentState !== 'climbing') {
                        scheduleNextDecision(1800);
                    }
                }
            } else {
                stageEl.classList.add('lp-hidden');
                stopMovement();
                removeButterfly();
                clearTimeout(stateTimer);
                stateTimer = null;
                clearInterval(fxTimer);
                fxTimer = null;
            }
        }
    
        function setPaused(paused) {
            isPaused = Boolean(paused);
            if (!stageEl) return;
            if (isPaused) {
                stageEl.classList.add('lp-paused');
                stopMovement();
                clearTimeout(stateTimer);
                stateTimer = null;
            } else if (isVisible) {
                stageEl.classList.remove('lp-paused');
                scheduleNextDecision(1500);
            }
        }
    
        function setPlayerActive(active) {
            isPlayerActive = Boolean(active);
            evaluateVisibility();
        }
    
        function mount() {
            if (stageEl) return;
            stageEl = document.createElement('div');
            stageEl.className = 'lp-stage lp-hidden';
            stageEl.id = 'lampa-pet-stage';
    
            petEl = document.createElement('div');
            petEl.className = 'lp-pet';
    
            innerEl = document.createElement('div');
            innerEl.className = 'lp-pet-inner';
    
            bubbleEl = document.createElement('div');
            bubbleEl.className = 'lp-bubble';
    
            fxEl = document.createElement('div');
            fxEl.className = 'lp-fx-layer';
    
            flipEl = document.createElement('div');
            flipEl.className = 'lp-pet-flip';
    
            innerEl.appendChild(bubbleEl);
            innerEl.appendChild(fxEl);
            innerEl.appendChild(flipEl);
            petEl.appendChild(innerEl);
            stageEl.appendChild(petEl);
            document.body.appendChild(stageEl);
    
            renderCharacterSvg('stand');
            var b = getSafeBounds();
            x = Math.max(b.minX, b.maxX - 42);
            y = b.maxY;
            applyTransform();
    
            window.addEventListener('resize', function () {
                var clamped = clampPosition(x, y);
                x = clamped.x;
                y = clamped.y;
                applyTransform();
            });
    
            document.addEventListener('visibilitychange', function () {
                setPaused(document.hidden);
            });
    
            if (window.Lampa && Lampa.Controller && Lampa.Controller.listener && typeof Lampa.Controller.listener.follow === 'function') {
                Lampa.Controller.listener.follow('focus', function (e) {
                    if (e && e.target) reactToFocusedElement(e.target);
                });
                Lampa.Controller.listener.follow('toggle', function (e) {
                    if (e && e.name === 'menu') reactToContextChange('menu');
                    if (e && e.name === 'settings') reactToContextChange('settings');
                    if (e && e.name === 'search') reactToContextChange('search');
                });
            }
    
            healthCheckTimer = setInterval(function () {
                if (isVisible && !isPaused) evaluateHealthBehavior();
            }, 300000);
    
            evaluateVisibility();
            if (!evaluateHealthBehavior()) {
                transition('reacting', 2600, { sub: 'wave', pose: 'sit', bubble: 'Мяу! Я ' + progression.getState().name });
            }
        }
    
        return {
            mount: mount,
            refreshAppearance: function () { renderCharacterSvg(); applyTransform(); },
            applySettings: function () {
                var clamped = clampPosition(x, y);
                x = clamped.x; y = clamped.y;
                renderCharacterSvg(); applyTransform(); evaluateVisibility();
            },
            evaluateVisibility: evaluateVisibility,
            evaluateHealthBehavior: evaluateHealthBehavior,
            reactToContextChange: reactToContextChange,
            detectUIContext: detectUIContext,
            setPaused: setPaused,
            setPlayerActive: setPlayerActive,
            celebrate: celebrate,
            petInteraction: petInteraction,
            scratchPoster: scratchPoster,
            sleepOnPoster: sleepOnPoster,
            triggerRareEvent: triggerRareEvent,
            showBubble: showBubble,
            getStatusLabel: function () { return LP_STATUS_LABELS[currentState] || 'Исследует Lampa'; },
            getCurrentState: function () { return currentState; },
            getPosition: function () { return { x: x, y: y }; },
            getEffectiveScale: getEffectiveScale
        };
    }
    


    /* ==================== ui-panel.js ==================== */

    /* ==========================================================================
       LAMPA PET 2.0 — Native Lampa Menu Hub Component (6 Sections + TV D-Pad)
       Sections:
         1. Мой питомец
         2. Гардероб (9 pixel-art categories)
         3. Коллекция (15-Level Evolution Showcase)
         4. Достижения (12 achievements)
         5. Статистика
         6. Настройки (including Low-Power TV mode)
       ========================================================================== */
    
    function lpEscapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
    
    function lpShowLevelUpToast(title, desc, badgeText) {
        var existing = document.getElementById('lp-levelup-toast');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    
        var el = document.createElement('div');
        el.id = 'lp-levelup-toast';
        el.className = 'lp-levelup-toast';
        el.innerHTML = '' +
            '<div class="lp-toast-badge">' + lpEscapeHtml(badgeText || '★') + '</div>' +
            '<div>' +
                '<div class="lp-toast-title">' + lpEscapeHtml(title) + '</div>' +
                '<div class="lp-toast-desc">' + lpEscapeHtml(desc) + '</div>' +
            '</div>';
    
        document.body.appendChild(el);
        setTimeout(function () { el.classList.add('lp-toast-show'); }, 30);
        setTimeout(function () {
            el.classList.remove('lp-toast-show');
            setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 400);
        }, 4600);
    }
    
    function lpCreateHubComponent(progression, behavior) {
        var activeTab = 'pet'; /* pet | wardrobe | collection | achievements | stats | settings */
        var activeCat = 'collar';
        var confirmResetPending = false;
    
        function sizeLabel(val) {
            if (val === 'small') return 'Маленький';
            if (val === 'medium') return 'Средний';
            if (val === 'large') return 'Макс. (как на фото)';
            return 'Авто (рост каждые 3 просмотра)';
        }
    
        function speedLabel(val) {
            if (val === 'slow') return 'Спокойная';
            if (val === 'fast') return 'Бодрая';
            return 'Обычная';
        }
    
        function cycleValue(list, current) {
            var idx = list.indexOf(current);
            return list[(idx + 1) % list.length];
        }
    
        function renderHubHtml() {
            var st = progression.getState();
            var set = progression.getSettings();
            var growth = progression.getGrowth();
            var rank = progression.getRank();
            var health = progression.getHealth();
            var nextXp = lpXpForNextLevel(st.level);
            var pct = Math.min(100, Math.round((st.xp / nextXp) * 100));
            var hpCls = 'lp-hp-bar-fill' + (health.hp <= 35 ? ' lp-hp-crit' : (health.hp < 85 ? ' lp-hp-warn' : ''));
    
            var tabs = [
                { id: 'pet',          label: 'Мой питомец' },
                { id: 'wardrobe',     label: 'Гардероб' },
                { id: 'collection',   label: 'Коллекция' },
                { id: 'achievements', label: 'Достижения' },
                { id: 'stats',        label: 'Статистика' },
                { id: 'settings',     label: 'Настройки' }
            ];
    
            var tabsHtml = '<div class="lp-hub-tabs">';
            for (var t = 0; t < tabs.length; t++) {
                var cls = 'lp-tab-btn lp-focusable' + (activeTab === tabs[t].id ? ' lp-active' : '');
                tabsHtml += '<div class="' + cls + '" data-lp-action="tab" data-lp-val="' + tabs[t].id + '">' + lpEscapeHtml(tabs[t].label) + '</div>';
            }
            tabsHtml += '</div>';
    
            var bodyHtml = '';
    
            if (activeTab === 'pet') {
                bodyHtml = '' +
                    '<div class="lp-grid-2">' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="pet"><div><div class="lp-item-name">Погладить питомца</div><div class="lp-item-sub">Поднять настроение котику</div></div><div class="lp-item-tag">♥</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="tab" data-lp-val="wardrobe"><div><div class="lp-item-name">Открыть гардероб</div><div class="lp-item-sub">Открыто ' + lpCountUnlockedItems(st) + ' из ' + LP_WARDROBE_CATALOG.length + ' предметов</div></div><div class="lp-item-tag">→</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="tab" data-lp-val="collection"><div><div class="lp-item-name">Эволюция питомца</div><div class="lp-item-sub">Текущий ранг: ' + lpEscapeHtml(rank.title) + ' (Ур. ' + st.level + '/15)</div></div><div class="lp-item-tag">★</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="toggle_temp_hide"><div><div class="lp-item-name">' + (set.tempHidden ? 'Показать кота на экране' : 'Временно скрыть кота') + '</div><div class="lp-item-sub">Питомец продолжит сохранять прогресс</div></div><div class="lp-item-tag">' + (set.tempHidden ? '👁' : '✕') + '</div></div>' +
                    '</div>' +
                    '<div class="lp-section-title">Правила роста и жизни питомца</div>' +
                    '<div class="lp-history-row"><span>Рост размера котика</span><span class="lp-history-xp">Каждые 3 просмотра (до 15 просм.)</span></div>' +
                    '<div class="lp-history-row"><span>Просмотр и завершение фильма</span><span class="lp-history-xp">+35 / +85 XP</span></div>' +
                    '<div class="lp-history-row"><span>Серия и завершение сезона</span><span class="lp-history-xp">+65 / +180 XP</span></div>' +
                    '<div class="lp-history-row"><span>Без просмотров более 3 дней</span><span class="lp-history-xp" style="color:#ff6b81">Начинает умирать (оживает после фильма)</span></div>';
            } else if (activeTab === 'wardrobe') {
                bodyHtml += '<div class="lp-cat-pills">';
                for (var c = 0; c < LP_WARDROBE_CATEGORIES.length; c++) {
                    var cat = LP_WARDROBE_CATEGORIES[c];
                    var aCls = activeCat === cat.id ? ' lp-active' : '';
                    bodyHtml += '<div class="lp-cat-pill lp-focusable' + aCls + '" data-lp-action="cat" data-lp-val="' + cat.id + '">' + lpEscapeHtml(cat.title) + '</div>';
                }
                bodyHtml += '</div><div class="lp-grid-2">';
                for (var i = 0; i < LP_WARDROBE_CATALOG.length; i++) {
                    var item = LP_WARDROBE_CATALOG[i];
                    if (item.category !== activeCat) continue;
                    var unlocked = lpIsItemUnlocked(item, st);
                    var eq = st.equipped[item.category] === item.id;
                    var cardCls = 'lp-card-btn lp-focusable' + (eq ? ' lp-equipped' : '') + (!unlocked ? ' lp-locked' : '');
                    bodyHtml += '' +
                        '<div class="' + cardCls + '" data-lp-action="equip" data-lp-val="' + item.id + '">' +
                            '<div><div class="lp-item-name">' + lpEscapeHtml(item.name) + '</div><div class="lp-item-sub">' + lpEscapeHtml(unlocked ? item.rarity : item.unlockText) + '</div></div>' +
                            '<div class="lp-item-tag">' + (!unlocked ? 'Закрыто' : (eq ? 'Надето' : 'Надеть')) + '</div>' +
                        '</div>';
                }
                bodyHtml += '</div>';
            } else if (activeTab === 'collection') {
                bodyHtml += '<div class="lp-section-title">Эволюция кошки от 1 до 15 уровня</div><div class="lp-grid-3">';
                for (var e = 0; e < LP_EVOLUTION_RANKS.length; e++) {
                    var r = LP_EVOLUTION_RANKS[e];
                    var isUnl = st.level >= r.level;
                    bodyHtml += '' +
                        '<div class="lp-evo-card ' + (isUnl ? 'lp-unlocked' : 'lp-locked') + '">' +
                            '<div class="lp-evo-lvl">Ур. ' + r.level + (isUnl ? ' ✓' : ' 🔒') + '</div>' +
                            '<div class="lp-evo-title">' + lpEscapeHtml(r.title) + '</div>' +
                            '<div class="lp-evo-desc">' + lpEscapeHtml(r.desc) + '</div>' +
                        '</div>';
                }
                bodyHtml += '</div>';
            } else if (activeTab === 'achievements') {
                bodyHtml += '<div class="lp-grid-2">';
                for (var a = 0; a < LP_ACHIEVEMENTS.length; a++) {
                    var ach = LP_ACHIEVEMENTS[a];
                    var done = st.achievements.indexOf(ach.id) !== -1;
                    bodyHtml += '' +
                        '<div class="lp-card-btn lp-focusable ' + (done ? 'lp-equipped' : 'lp-locked') + '" data-lp-action="noop">' +
                            '<div><div class="lp-item-name">' + lpEscapeHtml(ach.title) + '</div><div class="lp-item-sub">' + lpEscapeHtml(ach.desc) + '</div></div>' +
                            '<div class="lp-item-tag">' + (done ? 'Получено' : '+' + ach.xpReward + ' XP') + '</div>' +
                        '</div>';
                }
                bodyHtml += '</div>';
            } else if (activeTab === 'stats') {
                bodyHtml += '' +
                    '<div class="lp-grid-3">' +
                        '<div class="lp-stat-box"><div class="lp-stat-val">' + st.stats.moviesCompleted + '</div><div class="lp-stat-lbl">Фильмов завершено</div></div>' +
                        '<div class="lp-stat-box"><div class="lp-stat-val">' + st.stats.episodesCompleted + '</div><div class="lp-stat-lbl">Серий завершено</div></div>' +
                        '<div class="lp-stat-box"><div class="lp-stat-val">' + st.stats.seasonsCompleted + '</div><div class="lp-stat-lbl">Сезонов завершено</div></div>' +
                        '<div class="lp-stat-box"><div class="lp-stat-val">' + lpEscapeHtml(lpFormatDuration(st.stats.totalWatchSeconds)) + '</div><div class="lp-stat-lbl">Реального просмотра</div></div>' +
                        '<div class="lp-stat-box"><div class="lp-stat-val">' + growth.stage + ' / ' + growth.maxStage + ' (' + Math.round(growth.scale * 100) + '%)</div><div class="lp-stat-lbl">Стадия роста кота</div></div>' +
                        '<div class="lp-stat-box"><div class="lp-stat-val">' + (st.stats.scratchesMade || 0) + '</div><div class="lp-stat-lbl">Поцарапано постеров</div></div>' +
                    '</div>' +
                    '<div class="lp-section-title">История наград</div>';
                if (!st.history || st.history.length === 0) {
                    bodyHtml += '<div class="lp-history-row"><span>Пока нет записей — начните смотреть фильм или сериал!</span></div>';
                } else {
                    var lim = Math.min(st.history.length, 12);
                    for (var h = 0; h < lim; h++) {
                        bodyHtml += '<div class="lp-history-row"><span>' + lpEscapeHtml(st.history[h].label) + '</span><span class="lp-history-xp">+' + st.history[h].xp + ' XP</span></div>';
                    }
                }
            } else if (activeTab === 'settings') {
                bodyHtml += '' +
                    '<div class="lp-grid-2">' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_enabled"><div class="lp-item-name">Питомец на экране</div><div class="lp-item-tag">' + (set.enabled ? 'Вкл' : 'Выкл') + '</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_size"><div class="lp-item-name">Размер питомца</div><div class="lp-item-tag">' + sizeLabel(set.size) + '</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_speed"><div class="lp-item-name">Скорость кота</div><div class="lp-item-tag">' + speedLabel(set.speed) + '</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_poster"><div class="lp-item-name">Взаимодействие с постерами</div><div class="lp-item-tag">' + (set.posterInteract ? 'Вкл' : 'Выкл') + '</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_random"><div class="lp-item-name">Случайные и редкие события</div><div class="lp-item-tag">' + (set.randomActions ? 'Вкл' : 'Выкл') + '</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_health"><div class="lp-item-name">Ослабление без фильмов (3 дня)</div><div class="lp-item-tag">' + (set.healthMode ? 'Вкл' : 'Выкл') + '</div></div>' +
                        '<div class="lp-card-btn lp-focusable" data-lp-action="set_lowpower"><div class="lp-item-name">Режим слабых устройств (ТВ)</div><div class="lp-item-tag">' + (set.lowPower ? 'Вкл' : 'Выкл') + '</div></div>' +
                        '<div class="lp-card-btn lp-danger lp-focusable" data-lp-action="reset_progress"><div class="lp-item-name">' + (confirmResetPending ? 'Подтвердить сброс?' : 'Сбросить прогресс') + '</div><div class="lp-item-tag">' + (confirmResetPending ? 'Да!' : '↺') + '</div></div>' +
                    '</div>';
            }
    
            return '' +
                '<div class="lp-hub-top">' +
                    '<div class="lp-hub-avatar">' + lpBuildPetSVG(st.equipped, 'sit', health.status) + '</div>' +
                    '<div class="lp-hub-info">' +
                        '<div class="lp-hub-title-row">' +
                            '<div class="lp-hub-name">' + lpEscapeHtml(st.name) + '</div>' +
                            '<div class="lp-lvl-pill">Ур. ' + st.level + ' • ' + lpEscapeHtml(rank.title) + '</div>' +
                            '<div class="lp-stage-pill">' + lpEscapeHtml(growth.label) + '</div>' +
                        '</div>' +
                        '<div class="lp-hub-sub">' + lpEscapeHtml(behavior.getStatusLabel()) + '</div>' +
                        '<div class="lp-bar-row">' +
                            '<div class="lp-bar-col">' +
                                '<div class="lp-xp-bar-wrap"><div class="lp-xp-bar-fill" style="width:' + pct + '%"></div></div>' +
                                '<div class="lp-xp-label"><span>Опыт: ' + st.xp + ' / ' + nextXp + ' XP</span><span>' + (growth.isMax ? 'Макс. размер' : 'Рост через ' + growth.nextGrowthIn + ' просм.') + '</span></div>' +
                            '</div>' +
                            '<div class="lp-bar-col">' +
                                '<div class="lp-xp-bar-wrap"><div class="' + hpCls + '" style="width:' + health.hp + '%"></div></div>' +
                                '<div class="lp-xp-label"><span>Здоровье: ' + health.hp + '%</span><span>' + lpEscapeHtml(health.label) + '</span></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                tabsHtml +
                '<div class="lp-hub-content">' + bodyHtml + '</div>';
        }
    
        /* Native Lampa Activity Component Constructor */
        function LampaPetHubComponent() {
            var rootEl = document.createElement('div');
            rootEl.className = 'lp-hub';
            var focusables = [];
            var focusIdx = 0;
    
            function applyFocus(idx) {
                if (focusables.length === 0) return;
                focusIdx = Math.max(0, Math.min(focusables.length - 1, idx));
                for (var i = 0; i < focusables.length; i++) {
                    if (i === focusIdx) {
                        focusables[i].classList.add('focus');
                        try { focusables[i].scrollIntoView({ block: 'nearest' }); } catch (e) {}
                    } else {
                        focusables[i].classList.remove('focus');
                    }
                }
            }
    
            function handleAction(node) {
                if (!node) return;
                var act = node.getAttribute('data-lp-action');
                var val = node.getAttribute('data-lp-val');
                if (act !== 'reset_progress') confirmResetPending = false;
    
                if (act === 'tab' && val) { activeTab = val; focusIdx = 0; redraw(); }
                else if (act === 'cat' && val) { activeCat = val; redraw(); }
                else if (act === 'equip' && val) {
                    var r = progression.toggleEquip(val);
                    if (!r.ok && r.reason === 'locked' && window.Lampa && Lampa.Noty && Lampa.Noty.show) {
                        Lampa.Noty.show('Предмет откроется по мере развития питомца!');
                    }
                    redraw();
                }
                else if (act === 'pet') { behavior.petInteraction(); redraw(); }
                else if (act === 'toggle_temp_hide') { progression.updateSetting('tempHidden', !progression.getSettings().tempHidden); redraw(); }
                else if (act === 'set_enabled') { progression.updateSetting('enabled', !progression.getSettings().enabled); redraw(); }
                else if (act === 'set_size') { progression.updateSetting('size', cycleValue(['auto', 'small', 'medium', 'large'], progression.getSettings().size)); redraw(); }
                else if (act === 'set_speed') { progression.updateSetting('speed', cycleValue(['slow', 'normal', 'fast'], progression.getSettings().speed)); redraw(); }
                else if (act === 'set_poster') { progression.updateSetting('posterInteract', !progression.getSettings().posterInteract); redraw(); }
                else if (act === 'set_random') { progression.updateSetting('randomActions', !progression.getSettings().randomActions); redraw(); }
                else if (act === 'set_health') { progression.updateSetting('healthMode', !progression.getSettings().healthMode); redraw(); }
                else if (act === 'set_lowpower') { progression.updateSetting('lowPower', !progression.getSettings().lowPower); redraw(); }
                else if (act === 'reset_progress') {
                    if (!confirmResetPending) { confirmResetPending = true; redraw(); }
                    else {
                        confirmResetPending = false;
                        progression.resetProgress();
                        if (window.Lampa && Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('Прогресс Lampa Pet сброшен');
                        redraw();
                    }
                }
            }
    
            function redraw() {
                rootEl.innerHTML = renderHubHtml();
                focusables = [];
                var nodes = rootEl.querySelectorAll('.lp-focusable');
                for (var i = 0; i < nodes.length; i++) {
                    focusables.push(nodes[i]);
                    (function (idx, n) {
                        n.addEventListener('click', function () {
                            focusIdx = idx;
                            applyFocus(idx);
                            handleAction(n);
                        });
                    })(i, nodes[i]);
                }
                if (focusIdx >= focusables.length) focusIdx = Math.max(0, focusables.length - 1);
                applyFocus(focusIdx);
            }
    
            this.create = function () {
                redraw();
                return this.render();
            };
    
            this.start = function () {
                if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.add === 'function') {
                    Lampa.Controller.add('content', {
                        toggle: function () { applyFocus(focusIdx); },
                        left: function () {
                            if (focusIdx === 0 && Lampa.Controller.toggle) Lampa.Controller.toggle('menu');
                            else applyFocus(focusIdx - 1);
                        },
                        right: function () { applyFocus(focusIdx + 1); },
                        up: function () { applyFocus(focusIdx - 1); },
                        down: function () { applyFocus(focusIdx + 1); },
                        enter: function () { handleAction(focusables[focusIdx]); },
                        back: function () {
                            if (window.Lampa && Lampa.Activity && typeof Lampa.Activity.backward === 'function') {
                                Lampa.Activity.backward();
                            }
                        }
                    });
                    Lampa.Controller.toggle('content');
                }
            };
    
            this.pause = function () {};
            this.stop = function () {};
            this.destroy = function () {
                rootEl.innerHTML = '';
                focusables = [];
            };
            this.render = function () {
                if (window.$) return $(rootEl);
                return rootEl;
            };
        }
    
        return LampaPetHubComponent;
    }
    


    /* ==================== main.js ==================== */

    /* ==========================================================================
       LAMPA PET 2.0 — Main Entry Point, Native Lampa Menu Item & Event Wiring
       ========================================================================== */
    
    var LP_VERSION = '2.0.0';
    
    function lpInjectStyles(cssText) {
        if (document.getElementById('lampa-pet-styles')) return;
        var style = document.createElement('style');
        style.id = 'lampa-pet-styles';
        style.type = 'text/css';
        style.appendChild(document.createTextNode(cssText));
        document.head.appendChild(style);
    }
    
    function lpOpenHubActivity() {
        if (window.Lampa && Lampa.Activity && typeof Lampa.Activity.push === 'function') {
            Lampa.Activity.push({
                url: '',
                title: 'Lampa Pet',
                component: 'lampa_pet_hub',
                page: 1
            });
        }
    }
    
    /* Register native item "Lampa Pet" in Lampa's main sidebar menu */
    function lpRegisterMenuItem() {
        if (document.querySelector('[data-action="lampa_pet"]')) return;
    
        /* 1. Native Lampa.Menu.addButton API if available in Lampa 3.x */
        try {
            if (window.Lampa && Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
                Lampa.Menu.addButton(lpBuildHeadIconSVG(), 'Lampa Pet', function () {
                    lpOpenHubActivity();
                });
                return;
            }
        } catch (e) {}
    
        /* 2. Canonical Lampa 2.x/3.x sidebar .menu .menu__list injection */
        try {
            if (window.$) {
                var $list = $('.menu .menu__list').eq(0);
                if ($list && $list.length) {
                    var $item = $('<li class="menu__item selector" data-action="lampa_pet">' +
                        '<div class="menu__ico">' + lpBuildHeadIconSVG() + '</div>' +
                        '<div class="menu__text">Lampa Pet</div>' +
                    '</li>');
                    $item.on('hover:enter', function () {
                        lpOpenHubActivity();
                    });
                    $item.on('click', function () {
                        lpOpenHubActivity();
                    });
                    $list.append($item);
                    return;
                }
            }
        } catch (e2) {}
    
        /* 3. Vanilla DOM fallback if jQuery is absent */
        var listEl = document.querySelector('.menu .menu__list');
        if (listEl) {
            var li = document.createElement('li');
            li.className = 'menu__item selector';
            li.setAttribute('data-action', 'lampa_pet');
            li.innerHTML = '<div class="menu__ico">' + lpBuildHeadIconSVG() + '</div><div class="menu__text">Lampa Pet</div>';
            li.addEventListener('click', lpOpenHubActivity);
            listEl.appendChild(li);
        }
    }
    
    function lpRegisterSettingsApi(progression) {
        if (!window.Lampa || !Lampa.SettingsApi || typeof Lampa.SettingsApi.addComponent !== 'function') return;
        try {
            Lampa.SettingsApi.addComponent({
                component: 'lampa_pet',
                name: 'Lampa Pet',
                icon: lpBuildHeadIconSVG()
            });
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_enabled', type: 'trigger', default: progression.getSettings().enabled },
                field: { name: 'Включить питомца', description: 'Пиксельный котик живёт на интерфейсе Lampa' },
                onChange: function (val) { progression.updateSetting('enabled', Boolean(val)); }
            });
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: {
                    name: 'lp_size',
                    type: 'select',
                    values: { auto: 'Авто (рост каждые 3 просмотра)', small: 'Маленький', medium: 'Средний', large: 'Макс. (как на фото)' },
                    default: progression.getSettings().size
                },
                field: { name: 'Размер питомца', description: 'По умолчанию котёнок растёт каждые 3 просмотра' },
                onChange: function (val) { progression.updateSetting('size', val); }
            });
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_lowpower', type: 'trigger', default: progression.getSettings().lowPower },
                field: { name: 'Режим слабых устройств', description: 'Уменьшает число эффектов и частоту действий на ТВ-приставках' },
                onChange: function (val) { progression.updateSetting('lowPower', Boolean(val)); }
            });
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_health_mode', type: 'trigger', default: progression.getSettings().healthMode },
                field: { name: 'Ослабление без фильмов (3 дня)', description: 'Через 3 дня без просмотров котёнок слабеет (оживает после фильма)' },
                onChange: function (val) { progression.updateSetting('healthMode', Boolean(val)); }
            });
        } catch (e) {}
    }
    
    function lpStartPlugin() {
        if (window.lampa_pet_loaded) return;
        window.lampa_pet_loaded = true;
    
        lpInjectStyles(LP_EMBEDDED_CSS);
    
        try {
            if (window.Lampa && Lampa.Manifest) {
                var manifest = {
                    type: 'other',
                    version: LP_VERSION,
                    name: 'Lampa Pet',
                    description: 'LAMPA PET 2.0 — живой пиксельный кот с 15 состояниями ИИ, эволюцией до 15 уровня и отдельным разделом в меню Lampa.',
                    component: 'lampa_pet_hub'
                };
                if (Array.isArray(Lampa.Manifest.plugins)) Lampa.Manifest.plugins.push(manifest);
                else if (!Lampa.Manifest.plugins) Lampa.Manifest.plugins = manifest;
            }
        } catch (e) {}
    
        var behavior = null;
    
        var progression = lpCreateProgressionManager({
            onProgress: function (res) {
                if (behavior) behavior.refreshAppearance();
                if (res.grewUp && res.growth) {
                    lpShowLevelUpToast('Котёнок подрос!', res.growth.label + ' (' + Math.round(res.growth.scale * 100) + '% размера)', '🐾');
                    if (behavior) behavior.celebrate('Я подрос! ' + res.growth.label + '!');
                } else if (res.leveledUp) {
                    var rank = lpGetEvolutionRank(res.newLevel);
                    var itemHint = (res.unlockedItems && res.unlockedItems.length > 0)
                        ? ('Открыто: ' + res.unlockedItems[0].name)
                        : ('Ранг: ' + rank.title);
                    lpShowLevelUpToast('Уровень ' + res.newLevel + ' — ' + rank.title + '!', itemHint, '★ ' + res.newLevel);
                    if (behavior) behavior.celebrate('Мурр! Уровень ' + res.newLevel + '!');
                } else if (res.unlockedAchievements && res.unlockedAchievements.length > 0) {
                    var ach = res.unlockedAchievements[0];
                    lpShowLevelUpToast('Достижение: ' + ach.title, ach.desc, '🏆');
                }
            },
            onRevive: function () {
                lpShowLevelUpToast('Котик спасён!', 'Спасибо за просмотр — здоровье восстановлено на 100%!', '♥');
                if (behavior) {
                    behavior.refreshAppearance();
                    behavior.celebrate('Мурр! Я снова полон сил!');
                }
            },
            onAppearanceChange: function () { if (behavior) behavior.refreshAppearance(); },
            onSettingsChange: function () { if (behavior) behavior.applySettings(); },
            onReset: function () {
                if (behavior) {
                    behavior.refreshAppearance();
                    behavior.showBubble('Снова маленький котёнок!', 2500);
                }
            }
        });
    
        behavior = lpCreateBehaviorEngine(progression);
    
        /* Register native Lampa Component for the Menu Hub */
        var HubComponent = lpCreateHubComponent(progression, behavior);
        if (window.Lampa && Lampa.Component && typeof Lampa.Component.add === 'function') {
            Lampa.Component.add('lampa_pet_hub', HubComponent);
        }
    
        var tracker = lpCreateWatchTracker(progression, {
            onPlayerState: function (isPlaying) {
                behavior.setPlayerActive(isPlaying);
            }
        });
    
        behavior.mount();
        tracker.attachListeners();
        lpRegisterMenuItem();
        lpRegisterSettingsApi(progression);
    
        /* Wire Lampa UI events for contextual cat reactions across all sections */
        if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
            Lampa.Listener.follow('activity', function (e) {
                if (!e) return;
                if (e.type === 'start' || e.type === 'active' || e.type === 'backward' || e.type === 'destroy') {
                    setTimeout(function () {
                        behavior.evaluateVisibility();
                        var ctx = behavior.detectUIContext();
                        if (ctx === 'main') {
                            var cel = tracker.consumePendingCelebration();
                            if (cel) behavior.celebrate('С возвращением! Отличный просмотр!');
                            else behavior.evaluateHealthBehavior();
                        } else if (ctx !== 'hub') {
                            behavior.reactToContextChange(ctx);
                        }
                    }, 140);
                }
            });
    
            Lampa.Listener.follow('settings', function (e) {
                if (e && (e.type === 'open' || e.type === 'show')) {
                    setTimeout(function () { behavior.reactToContextChange('settings'); }, 150);
                }
            });
    
            Lampa.Listener.follow('search', function (e) {
                if (e && (e.type === 'open' || e.type === 'start')) {
                    setTimeout(function () { behavior.reactToContextChange('search'); }, 150);
                }
            });
    
            Lampa.Listener.follow('menu', function (e) {
                if (e && (e.type === 'open' || e.type === 'action')) {
                    setTimeout(function () { behavior.reactToContextChange('menu'); }, 120);
                }
            });
        }
    
        window.LampaPet = {
            version: LP_VERSION,
            openHub: lpOpenHubActivity,
            getState: function () { return progression.getState(); },
            getSettings: function () { return progression.getSettings(); },
            getGrowth: function () { return progression.getGrowth(); },
            getRank: function () { return progression.getRank(); },
            getHealth: function () { return progression.getHealth(); },
            scratchPoster: function () { return behavior.scratchPoster(null); },
            sleepOnPoster: function () { return behavior.sleepOnPoster(null); },
            triggerRareEvent: function () { return behavior.triggerRareEvent(); },
            registerWardrobeItem: function (item) {
                if (item && item.id && item.category && item.svg && !lpGetWardrobeItem(item.id)) {
                    LP_WARDROBE_CATALOG.push(item);
                    lpSyncUnlockedItems(progression.getState());
                    return true;
                }
                return false;
            },
            _internal: {
                progression: progression,
                tracker: tracker,
                behavior: behavior
            }
        };
    }
    
    if (typeof window !== 'undefined') {
        if (window.appready) {
            lpStartPlugin();
        } else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
            Lampa.Listener.follow('app', function (e) {
                if (e && e.type === 'ready') lpStartPlugin();
            });
        }
    }
    


})();
