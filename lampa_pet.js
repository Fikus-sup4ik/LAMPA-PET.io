/*!
 * LAMPA PET v1.0.0 — Living Virtual Companion for Lampa
 * Standalone ES5 Plugin (Zero External Dependencies)
 * Compatible with Android TV, Smart TV (Tizen/WebOS), TV Boxes & Browsers
 * Built from modular src/ sources via build.js
 */
(function () {
    'use strict';

    var LP_EMBEDDED_CSS = "/* ==========================================================================\n   LAMPA PET v1.1.0 — Pixel-Art Cat Styles, Growth Scaling, Paw Prints,\n   Poster Claw Scratches & 3-Day Vitality States\n   ========================================================================== */\n\n.lp-stage {\n    position: fixed;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    pointer-events: none;\n    z-index: 42;\n    overflow: hidden;\n    -webkit-transform: translateZ(0);\n    transform: translateZ(0);\n}\n\n.lp-stage.lp-hidden {\n    display: none !important;\n}\n\n.lp-stage.lp-paused * {\n    -webkit-animation-play-state: paused !important;\n    animation-play-state: paused !important;\n}\n\n/* Pet Container — base max size matches reference photo (~154x135px), scaled smoothly by growth stage */\n.lp-pet {\n    position: absolute;\n    left: 0;\n    top: 0;\n    width: 154px;\n    height: 135px;\n    pointer-events: auto;\n    cursor: pointer;\n    user-select: none;\n    -webkit-user-select: none;\n    will-change: transform;\n    -webkit-transition: opacity 0.35s ease, filter 0.4s ease;\n    transition: opacity 0.35s ease, filter 0.4s ease;\n    -webkit-tap-highlight-color: transparent;\n}\n\n.lp-pet-inner {\n    position: relative;\n    width: 100%;\n    height: 100%;\n    -webkit-transform-origin: 50% 92%;\n    transform-origin: 50% 92%;\n    -webkit-transition: -webkit-transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);\n    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n/* Reference standing cat faces LEFT by default; flip horizontally when walking RIGHT */\n.lp-pet.lp-dir-right .lp-pet-flip {\n    -webkit-transform: scaleX(-1);\n    transform: scaleX(-1);\n}\n\n.lp-pet-flip {\n    width: 100%;\n    height: 100%;\n    -webkit-transition: -webkit-transform 0.22s ease;\n    transition: transform 0.22s ease;\n}\n\n.lp-pet-svg {\n    width: 100%;\n    height: 100%;\n    display: block;\n    overflow: visible;\n    image-rendering: pixelated;\n    image-rendering: crisp-edges;\n    filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.58));\n}\n\n/* Health / Vitality Visual Filters (3-day inactivity mechanic) */\n.lp-pet.lp-health-lonely .lp-pet-svg {\n    filter: saturate(0.75) drop-shadow(0 6px 12px rgba(0, 0, 0, 0.55));\n}\n\n.lp-pet.lp-health-dying .lp-pet-svg {\n    filter: saturate(0.35) brightness(0.88) drop-shadow(0 0 12px rgba(255, 71, 87, 0.55));\n    -webkit-animation: lp-shiver 0.5s ease-in-out infinite;\n    animation: lp-shiver 0.5s ease-in-out infinite;\n}\n\n.lp-pet.lp-health-dead .lp-pet-svg {\n    opacity: 0.62;\n    filter: grayscale(0.9) brightness(1.12) drop-shadow(0 0 14px rgba(130, 220, 255, 0.5));\n}\n\n@-webkit-keyframes lp-shiver {\n    0%, 100% { -webkit-transform: translateX(0); }\n    25% { -webkit-transform: translateX(-1.5px); }\n    75% { -webkit-transform: translateX(1.5px); }\n}\n@keyframes lp-shiver {\n    0%, 100% { transform: translateX(0); }\n    25% { transform: translateX(-1.5px); }\n    75% { transform: translateX(1.5px); }\n}\n\n/* Hover / Focus Halo */\n.lp-pet:hover .lp-pet-svg,\n.lp-pet.lp-focused .lp-pet-svg {\n    filter: drop-shadow(0 0 12px rgba(255, 168, 76, 0.72)) drop-shadow(0 6px 12px rgba(0, 0, 0, 0.58));\n}\n\n/* Pixel Paw Prints left on screen while walking (matches photo!) */\n.lp-pawprint {\n    position: fixed;\n    width: 22px;\n    height: 19px;\n    pointer-events: none;\n    z-index: 41;\n    opacity: 0.85;\n    -webkit-animation: lp-paw-fade 3.6s ease-out forwards;\n    animation: lp-paw-fade 3.6s ease-out forwards;\n}\n\n.lp-pawprint svg {\n    width: 100%;\n    height: 100%;\n    display: block;\n}\n\n@-webkit-keyframes lp-paw-fade {\n    0% { opacity: 0.85; -webkit-transform: scale(0.95); }\n    70% { opacity: 0.55; }\n    100% { opacity: 0; -webkit-transform: scale(0.85); }\n}\n@keyframes lp-paw-fade {\n    0% { opacity: 0.85; transform: scale(0.95); }\n    70% { opacity: 0.55; }\n    100% { opacity: 0; transform: scale(0.85); }\n}\n\n/* Poster Claw Scratch Marks Overlay */\n.lp-scratch-fx {\n    position: fixed;\n    width: 78px;\n    height: 78px;\n    pointer-events: none;\n    z-index: 43;\n    -webkit-animation: lp-scratch-pop 4.4s ease-out forwards;\n    animation: lp-scratch-pop 4.4s ease-out forwards;\n}\n\n.lp-scratch-fx svg {\n    width: 100%;\n    height: 100%;\n    display: block;\n    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.75));\n}\n\n@-webkit-keyframes lp-scratch-pop {\n    0% { opacity: 0; -webkit-transform: scale(0.45) rotate(-8deg); }\n    10% { opacity: 1; -webkit-transform: scale(1.08) rotate(0deg); }\n    20% { opacity: 1; -webkit-transform: scale(1) rotate(0deg); }\n    80% { opacity: 0.85; }\n    100% { opacity: 0; -webkit-transform: scale(0.96); }\n}\n@keyframes lp-scratch-pop {\n    0% { opacity: 0; transform: scale(0.45) rotate(-8deg); }\n    10% { opacity: 1; transform: scale(1.08) rotate(0deg); }\n    20% { opacity: 1; transform: scale(1) rotate(0deg); }\n    80% { opacity: 0.85; }\n    100% { opacity: 0; transform: scale(0.96); }\n}\n\n/* Thought / Reaction Bubble */\n.lp-bubble {\n    position: absolute;\n    left: 50%;\n    bottom: 98%;\n    -webkit-transform: translateX(-50%) translateY(8px) scale(0.85);\n    transform: translateX(-50%) translateY(8px) scale(0.85);\n    background: rgba(18, 21, 29, 0.94);\n    border: 1px solid rgba(255, 180, 96, 0.42);\n    color: #f6f7fb;\n    font-size: 12px;\n    font-weight: 600;\n    line-height: 1.3;\n    padding: 5px 10px;\n    border-radius: 10px;\n    white-space: nowrap;\n    max-width: 220px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    opacity: 0;\n    pointer-events: none;\n    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5);\n    -webkit-transition: opacity 0.25s ease, -webkit-transform 0.25s ease;\n    transition: opacity 0.25s ease, transform 0.25s ease;\n}\n\n.lp-bubble:after {\n    content: '';\n    position: absolute;\n    left: 50%;\n    top: 100%;\n    margin-left: -5px;\n    border-width: 5px 5px 0 5px;\n    border-style: solid;\n    border-color: rgba(18, 21, 29, 0.94) transparent transparent transparent;\n}\n\n.lp-bubble.lp-bubble-show {\n    opacity: 1;\n    -webkit-transform: translateX(-50%) translateY(0) scale(1);\n    transform: translateX(-50%) translateY(0) scale(1);\n}\n\n/* Floating Pixel Particles (Z Z Z, Hearts, Notes, Claw sparks) */\n.lp-fx-layer {\n    position: absolute;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    pointer-events: none;\n}\n\n.lp-fx-item {\n    position: absolute;\n    left: 62%;\n    top: 6%;\n    font-family: monospace, sans-serif;\n    font-size: 15px;\n    font-weight: 900;\n    color: #ffffff;\n    text-shadow: 2px 2px 0 #11131b, -1px -1px 0 #11131b;\n    opacity: 0;\n    -webkit-animation: lp-fx-float 1.85s ease-out forwards;\n    animation: lp-fx-float 1.85s ease-out forwards;\n}\n\n@-webkit-keyframes lp-fx-float {\n    0% { opacity: 0; -webkit-transform: translate(-50%, 6px) scale(0.75); }\n    20% { opacity: 1; }\n    100% { opacity: 0; -webkit-transform: translate(-30%, -36px) scale(1.2); }\n}\n@keyframes lp-fx-float {\n    0% { opacity: 0; transform: translate(-50%, 6px) scale(0.75); }\n    20% { opacity: 1; }\n    100% { opacity: 0; transform: translate(-30%, -36px) scale(1.2); }\n}\n\n/* ==========================================================================\n   SVG Part Keyframe Animations by State\n   ========================================================================== */\n\n.lp-pet-svg .lp-body-group,\n.lp-pet-svg .lp-sleep-group {\n    -webkit-transform-origin: 64px 90px;\n    transform-origin: 64px 90px;\n    -webkit-animation: lp-breathe 3.2s ease-in-out infinite;\n    animation: lp-breathe 3.2s ease-in-out infinite;\n}\n\n.lp-pet-svg .lp-head-group {\n    -webkit-transform-origin: 37px 62px;\n    transform-origin: 37px 62px;\n    -webkit-transition: -webkit-transform 0.3s ease;\n    transition: transform 0.3s ease;\n}\n\n.lp-pet-svg .lp-tail {\n    -webkit-transform-origin: 96px 72px;\n    transform-origin: 96px 72px;\n    -webkit-animation: lp-tail-sway 2.6s ease-in-out infinite;\n    animation: lp-tail-sway 2.6s ease-in-out infinite;\n}\n\n.lp-pet-svg .lp-hanging-tail {\n    -webkit-transform-origin: 24px 60px;\n    transform-origin: 24px 60px;\n    -webkit-animation: lp-hang-sway 3.6s ease-in-out infinite;\n    animation: lp-hang-sway 3.6s ease-in-out infinite;\n}\n\n.lp-pet-svg .lp-eyes-open {\n    -webkit-transform-origin: 36px 60px;\n    transform-origin: 36px 60px;\n    -webkit-animation: lp-blink 4.6s ease-in-out infinite;\n    animation: lp-blink 4.6s ease-in-out infinite;\n}\n\n.lp-pet-svg .lp-eyes-closed,\n.lp-pet-svg .lp-eyes-happy,\n.lp-pet-svg .lp-prop-popcorn,\n.lp-pet-svg .lp-prop-clapper {\n    opacity: 0;\n    -webkit-transition: opacity 0.2s ease;\n    transition: opacity 0.2s ease;\n}\n\n@-webkit-keyframes lp-breathe {\n    0%, 100% { -webkit-transform: translateY(0) scaleY(1); }\n    50% { -webkit-transform: translateY(-1.5px) scaleY(1.018); }\n}\n@keyframes lp-breathe {\n    0%, 100% { transform: translateY(0) scaleY(1); }\n    50% { transform: translateY(-1.5px) scaleY(1.018); }\n}\n\n@-webkit-keyframes lp-tail-sway {\n    0%, 100% { -webkit-transform: rotate(-5deg); }\n    50% { -webkit-transform: rotate(8deg); }\n}\n@keyframes lp-tail-sway {\n    0%, 100% { transform: rotate(-5deg); }\n    50% { transform: rotate(8deg); }\n}\n\n@-webkit-keyframes lp-hang-sway {\n    0%, 100% { -webkit-transform: rotate(-4deg); }\n    50% { -webkit-transform: rotate(5deg); }\n}\n@keyframes lp-hang-sway {\n    0%, 100% { transform: rotate(-4deg); }\n    50% { transform: rotate(5deg); }\n}\n\n@-webkit-keyframes lp-blink {\n    0%, 93%, 100% { -webkit-transform: scaleY(1); }\n    96% { -webkit-transform: scaleY(0.1); }\n}\n@keyframes lp-blink {\n    0%, 93%, 100% { transform: scaleY(1); }\n    96% { transform: scaleY(0.1); }\n}\n\n/* State: WALK */\n.lp-pet.lp-state-walk .lp-body-group {\n    -webkit-animation: lp-walk-bob 0.42s ease-in-out infinite;\n    animation: lp-walk-bob 0.42s ease-in-out infinite;\n}\n.lp-pet.lp-state-walk .lp-paw-left {\n    -webkit-animation: lp-paw-walk-a 0.42s ease-in-out infinite;\n    animation: lp-paw-walk-a 0.42s ease-in-out infinite;\n}\n.lp-pet.lp-state-walk .lp-paw-right {\n    -webkit-animation: lp-paw-walk-b 0.42s ease-in-out infinite;\n    animation: lp-paw-walk-b 0.42s ease-in-out infinite;\n}\n@-webkit-keyframes lp-walk-bob {\n    0%, 100% { -webkit-transform: translateY(0); }\n    50% { -webkit-transform: translateY(-3px); }\n}\n@keyframes lp-walk-bob {\n    0%, 100% { transform: translateY(0); }\n    50% { transform: translateY(-3px); }\n}\n@-webkit-keyframes lp-paw-walk-a {\n    0%, 100% { -webkit-transform: translateX(0); }\n    50% { -webkit-transform: translateX(-4px) translateY(-2px); }\n}\n@keyframes lp-paw-walk-a {\n    0%, 100% { transform: translateX(0); }\n    50% { transform: translateX(-4px) translateY(-2px); }\n}\n@-webkit-keyframes lp-paw-walk-b {\n    0%, 100% { -webkit-transform: translateX(-4px) translateY(-2px); }\n    50% { -webkit-transform: translateX(0); }\n}\n@keyframes lp-paw-walk-b {\n    0%, 100% { transform: translateX(-4px) translateY(-2px); }\n    50% { transform: translateX(0); }\n}\n\n/* State: SCRATCH POSTER */\n.lp-pet.lp-state-scratch_poster .lp-body-group {\n    -webkit-animation: lp-scratch-swipe 0.34s ease-in-out infinite;\n    animation: lp-scratch-swipe 0.34s ease-in-out infinite;\n}\n.lp-pet.lp-state-scratch_poster .lp-paw-right {\n    -webkit-animation: lp-paw-swipe 0.34s ease-in-out infinite;\n    animation: lp-paw-swipe 0.34s ease-in-out infinite;\n}\n@-webkit-keyframes lp-scratch-swipe {\n    0%, 100% { -webkit-transform: translateY(0) rotate(0deg); }\n    50% { -webkit-transform: translateY(-6px) rotate(6deg); }\n}\n@keyframes lp-scratch-swipe {\n    0%, 100% { transform: translateY(0) rotate(0deg); }\n    50% { transform: translateY(-6px) rotate(6deg); }\n}\n@-webkit-keyframes lp-paw-swipe {\n    0%, 100% { -webkit-transform: translateY(0); }\n    50% { -webkit-transform: translateY(-14px) translateX(-6px); }\n}\n@keyframes lp-paw-swipe {\n    0%, 100% { transform: translateY(0); }\n    50% { transform: translateY(-14px) translateX(-6px); }\n}\n\n/* State: LOOK AROUND */\n.lp-pet.lp-state-look_around .lp-head-group {\n    -webkit-animation: lp-look-head 3s ease-in-out infinite;\n    animation: lp-look-head 3s ease-in-out infinite;\n}\n@-webkit-keyframes lp-look-head {\n    0%, 100% { -webkit-transform: rotate(0deg); }\n    25% { -webkit-transform: rotate(-6deg); }\n    75% { -webkit-transform: rotate(6deg); }\n}\n@keyframes lp-look-head {\n    0%, 100% { transform: rotate(0deg); }\n    25% { transform: rotate(-6deg); }\n    75% { transform: rotate(6deg); }\n}\n\n/* State: SIT */\n.lp-pet.lp-state-sit .lp-body-group {\n    -webkit-transform: translateY(4px) scaleY(0.95);\n    transform: translateY(4px) scaleY(0.95);\n}\n\n/* State: SLEEP & SLEEP ON CARD */\n.lp-pet.lp-state-sleep .lp-eyes-open,\n.lp-pet.lp-state-sleep_on_card .lp-eyes-open { opacity: 0; -webkit-animation: none; animation: none; }\n.lp-pet.lp-state-sleep .lp-eyes-closed,\n.lp-pet.lp-state-sleep_on_card .lp-eyes-closed { opacity: 1; }\n.lp-pet.lp-state-sleep .lp-body-group {\n    -webkit-animation: lp-sleep-breathe 4s ease-in-out infinite;\n    animation: lp-sleep-breathe 4s ease-in-out infinite;\n}\n@-webkit-keyframes lp-sleep-breathe {\n    0%, 100% { -webkit-transform: translateY(7px) scaleY(0.88); }\n    50% { -webkit-transform: translateY(6px) scaleY(0.91); }\n}\n@keyframes lp-sleep-breathe {\n    0%, 100% { transform: translateY(7px) scaleY(0.88); }\n    50% { transform: translateY(6px) scaleY(0.91); }\n}\n\n/* State: JUMP */\n.lp-pet.lp-state-jump .lp-body-group {\n    -webkit-animation: lp-jump 0.8s ease-in-out infinite;\n    animation: lp-jump 0.8s ease-in-out infinite;\n}\n@-webkit-keyframes lp-jump {\n    0%, 100% { -webkit-transform: translateY(0); }\n    45% { -webkit-transform: translateY(-18px); }\n}\n@keyframes lp-jump {\n    0%, 100% { transform: translateY(0); }\n    45% { transform: translateY(-18px); }\n}\n\n/* State: HAPPY & DANCE & WAVE */\n.lp-pet.lp-state-happy .lp-eyes-open,\n.lp-pet.lp-state-dance .lp-eyes-open,\n.lp-pet.lp-state-wave .lp-eyes-open { opacity: 0; }\n.lp-pet.lp-state-happy .lp-eyes-happy,\n.lp-pet.lp-state-dance .lp-eyes-happy,\n.lp-pet.lp-state-wave .lp-eyes-happy { opacity: 1; }\n.lp-pet.lp-state-happy .lp-body-group {\n    -webkit-animation: lp-happy-bounce 0.6s ease-in-out infinite;\n    animation: lp-happy-bounce 0.6s ease-in-out infinite;\n}\n.lp-pet.lp-state-dance .lp-body-group {\n    -webkit-animation: lp-dance 0.68s ease-in-out infinite;\n    animation: lp-dance 0.68s ease-in-out infinite;\n}\n.lp-pet.lp-state-wave .lp-paw-right {\n    -webkit-animation: lp-paw-swipe 0.55s ease-in-out infinite;\n    animation: lp-paw-swipe 0.55s ease-in-out infinite;\n}\n@-webkit-keyframes lp-happy-bounce {\n    0%, 100% { -webkit-transform: translateY(0) rotate(-2deg); }\n    50% { -webkit-transform: translateY(-10px) rotate(2deg); }\n}\n@keyframes lp-happy-bounce {\n    0%, 100% { transform: translateY(0) rotate(-2deg); }\n    50% { transform: translateY(-10px) rotate(2deg); }\n}\n@-webkit-keyframes lp-dance {\n    0%, 100% { -webkit-transform: translateX(-4px) rotate(-6deg); }\n    50% { -webkit-transform: translateX(4px) translateY(-6px) rotate(6deg); }\n}\n@keyframes lp-dance {\n    0%, 100% { transform: translateX(-4px) rotate(-6deg); }\n    50% { transform: translateX(4px) translateY(-6px) rotate(6deg); }\n}\n\n/* State: PLAY PROP (Red Yarn Ball / Clapperboard) */\n.lp-pet.lp-state-play_prop .lp-prop-popcorn { opacity: 1; }\n.lp-pet.lp-state-play_prop.lp-prop-alt .lp-prop-popcorn { opacity: 0; }\n.lp-pet.lp-state-play_prop.lp-prop-alt .lp-prop-clapper { opacity: 1; }\n.lp-pet.lp-state-play_prop .lp-body-group {\n    -webkit-animation: lp-happy-bounce 0.85s ease-in-out infinite;\n    animation: lp-happy-bounce 0.85s ease-in-out infinite;\n}\n\n/* State: CURIOUS / PEEK / WATCH USER */\n.lp-pet.lp-state-curious .lp-head-group { -webkit-transform: rotate(-8deg); transform: rotate(-8deg); }\n.lp-pet.lp-state-peek .lp-head-group { -webkit-transform: rotate(7deg); transform: rotate(7deg); }\n.lp-pet.lp-state-watch_user .lp-head-group { -webkit-transform: scale(1.03); transform: scale(1.03); }\n\n/* State: DYING / DEAD (3+ days without watching) */\n.lp-pet.lp-state-dying .lp-body-group {\n    -webkit-transform: translateY(9px) scaleY(0.86);\n    transform: translateY(9px) scaleY(0.86);\n}\n.lp-pet.lp-state-dead .lp-body-group {\n    -webkit-animation: lp-ghost-float 3.4s ease-in-out infinite;\n    animation: lp-ghost-float 3.4s ease-in-out infinite;\n}\n@-webkit-keyframes lp-ghost-float {\n    0%, 100% { -webkit-transform: translateY(6px); }\n    50% { -webkit-transform: translateY(-4px); }\n}\n@keyframes lp-ghost-float {\n    0%, 100% { transform: translateY(6px); }\n    50% { transform: translateY(-4px); }\n}\n\n/* ==========================================================================\n   Level-Up & Growth Toast Notification\n   ========================================================================== */\n.lp-levelup-toast {\n    position: fixed;\n    right: 28px;\n    top: 76px;\n    z-index: 95;\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    padding: 14px 18px;\n    border-radius: 16px;\n    background: linear-gradient(135deg, rgba(24, 28, 40, 0.96), rgba(44, 24, 28, 0.96));\n    border: 1px solid rgba(255, 179, 71, 0.65);\n    box-shadow: 0 18px 42px rgba(0, 0, 0, 0.65);\n    color: #ffffff;\n    max-width: 390px;\n    pointer-events: none;\n    opacity: 0;\n    -webkit-transform: translateY(-16px) scale(0.94);\n    transform: translateY(-16px) scale(0.94);\n    -webkit-transition: opacity 0.35s ease, -webkit-transform 0.35s ease;\n    transition: opacity 0.35s ease, transform 0.35s ease;\n}\n\n.lp-levelup-toast.lp-toast-show {\n    opacity: 1;\n    -webkit-transform: translateY(0) scale(1);\n    transform: translateY(0) scale(1);\n}\n\n.lp-toast-badge {\n    width: 44px;\n    height: 44px;\n    border-radius: 12px;\n    background: linear-gradient(135deg, #ff9f43, #ff4757);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 18px;\n    font-weight: 800;\n    color: #ffffff;\n    flex-shrink: 0;\n}\n\n.lp-toast-title { font-size: 15px; font-weight: 700; color: #ffd166; margin-bottom: 2px; }\n.lp-toast-desc { font-size: 13px; color: rgba(255, 255, 255, 0.88); line-height: 1.35; }\n\n/* ==========================================================================\n   Compact Pet Control Panel (TV Remote & Mouse Friendly)\n   ========================================================================== */\n.lp-panel-backdrop {\n    position: fixed;\n    left: 0;\n    top: 0;\n    width: 100%;\n    height: 100%;\n    z-index: 90;\n    background: rgba(5, 7, 12, 0.62);\n    backdrop-filter: blur(6px);\n    -webkit-backdrop-filter: blur(6px);\n    display: flex;\n    align-items: center;\n    justify-content: flex-end;\n    padding: 24px 32px;\n    box-sizing: border-box;\n    opacity: 0;\n    -webkit-transition: opacity 0.24s ease;\n    transition: opacity 0.24s ease;\n}\n\n.lp-panel-backdrop.lp-open { opacity: 1; }\n\n.lp-panel {\n    width: 490px;\n    max-width: 94vw;\n    max-height: 86vh;\n    display: flex;\n    flex-direction: column;\n    background: linear-gradient(165deg, rgba(24, 27, 36, 0.98), rgba(15, 17, 23, 0.98));\n    border: 1px solid rgba(255, 255, 255, 0.12);\n    border-radius: 20px;\n    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);\n    color: #f3f5fa;\n    overflow: hidden;\n    font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n    -webkit-transform: translateX(22px);\n    transform: translateX(22px);\n    -webkit-transition: -webkit-transform 0.26s ease;\n    transition: transform 0.26s ease;\n}\n\n.lp-panel-backdrop.lp-open .lp-panel { -webkit-transform: translateX(0); transform: translateX(0); }\n\n.lp-panel-header {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    padding: 16px 18px 14px;\n    background: linear-gradient(180deg, rgba(255, 71, 87, 0.12), rgba(255, 71, 87, 0));\n    border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n\n.lp-panel-avatar {\n    width: 72px;\n    height: 72px;\n    border-radius: 16px;\n    background: radial-gradient(circle at 50% 42%, rgba(255, 174, 82, 0.2), rgba(18, 21, 30, 0.92));\n    border: 1px solid rgba(255, 174, 82, 0.32);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n    padding: 4px;\n    box-sizing: border-box;\n}\n\n.lp-panel-avatar svg { width: 64px; height: 64px; }\n.lp-panel-meta { flex: 1; min-width: 0; }\n.lp-panel-title-row { display: flex; align-items: center; gap: 8px; margin-bottom: 3px; flex-wrap: wrap; }\n.lp-panel-name { font-size: 18px; font-weight: 700; color: #ffffff; }\n.lp-lvl-pill {\n    font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px;\n    background: linear-gradient(135deg, #ff9f43, #ff4757); color: #ffffff;\n}\n.lp-stage-pill {\n    font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px;\n    background: rgba(255, 255, 255, 0.1); color: #dfe4ea;\n}\n.lp-panel-status { font-size: 12px; color: rgba(255, 255, 255, 0.72); margin-bottom: 7px; }\n.lp-xp-bar-wrap { width: 100%; height: 7px; border-radius: 999px; background: rgba(255, 255, 255, 0.1); overflow: hidden; margin-bottom: 4px; }\n.lp-xp-bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #ff9f43, #ffd166); }\n.lp-hp-bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #2ed573, #7bed9f); }\n.lp-hp-bar-fill.lp-hp-warn { background: linear-gradient(90deg, #ffa502, #ffd166); }\n.lp-hp-bar-fill.lp-hp-crit { background: linear-gradient(90deg, #ff4757, #ff6b81); }\n.lp-xp-label { font-size: 11px; color: rgba(255, 255, 255, 0.62); display: flex; justify-content: space-between; margin-bottom: 4px; }\n\n.lp-panel-tabs {\n    display: flex; gap: 6px; padding: 10px 14px;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.08); background: rgba(0, 0, 0, 0.18);\n}\n\n.lp-tab-btn {\n    flex: 1; text-align: center; padding: 8px 6px; font-size: 12px; font-weight: 600;\n    border-radius: 10px; background: rgba(255, 255, 255, 0.05); color: rgba(255, 255, 255, 0.75);\n    cursor: pointer; border: 1px solid transparent;\n}\n.lp-tab-btn.lp-active { background: rgba(255, 159, 67, 0.18); color: #ffd166; border-color: rgba(255, 159, 67, 0.45); }\n\n.lp-focusable.focus,\n.lp-focusable:hover {\n    background: rgba(255, 255, 255, 0.14) !important;\n    border-color: #ff9f43 !important;\n    color: #ffffff !important;\n    box-shadow: 0 0 0 2px rgba(255, 159, 67, 0.35);\n    outline: none;\n}\n\n.lp-panel-body { flex: 1; overflow-y: auto; padding: 14px 16px 18px; }\n.lp-panel-body::-webkit-scrollbar { width: 5px; }\n.lp-panel-body::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.18); border-radius: 999px; }\n\n.lp-btn-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }\n.lp-action-btn {\n    flex: 1 1 46%; padding: 10px 12px; border-radius: 12px;\n    background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09);\n    color: #f3f5fa; font-size: 13px; font-weight: 600; cursor: pointer;\n    display: flex; align-items: center; justify-content: space-between; box-sizing: border-box;\n}\n.lp-action-btn.lp-danger { background: rgba(255, 82, 82, 0.12); border-color: rgba(255, 82, 82, 0.28); color: #ff9b9b; }\n.lp-section-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.7px; color: rgba(255, 255, 255, 0.5); margin: 12px 0 8px; font-weight: 700; }\n.lp-cat-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }\n.lp-cat-pill {\n    padding: 5px 10px; border-radius: 999px; font-size: 11px; font-weight: 600;\n    background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.08);\n    color: rgba(255, 255, 255, 0.78); cursor: pointer;\n}\n.lp-cat-pill.lp-active { background: rgba(255, 159, 67, 0.22); border-color: rgba(255, 159, 67, 0.55); color: #ffd166; }\n\n.lp-item-list { display: flex; flex-direction: column; gap: 7px; }\n.lp-item-card {\n    display: flex; align-items: center; justify-content: space-between; gap: 10px;\n    padding: 10px 12px; border-radius: 12px;\n    background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08); cursor: pointer;\n}\n.lp-item-card.lp-equipped { background: rgba(255, 159, 67, 0.14); border-color: rgba(255, 159, 67, 0.45); }\n.lp-item-card.lp-locked { opacity: 0.55; }\n.lp-item-info { min-width: 0; flex: 1; }\n.lp-item-name { font-size: 13px; font-weight: 600; color: #ffffff; }\n.lp-item-sub { font-size: 11px; color: rgba(255, 255, 255, 0.62); margin-top: 2px; }\n.lp-item-tag { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 8px; background: rgba(255, 255, 255, 0.08); color: #ffd166; flex-shrink: 0; }\n.lp-item-card.lp-locked .lp-item-tag { color: rgba(255, 255, 255, 0.55); }\n\n.lp-stats-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }\n.lp-stat-box { flex: 1 1 45%; padding: 10px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.07); box-sizing: border-box; }\n.lp-stat-val { font-size: 18px; font-weight: 700; color: #ffd166; }\n.lp-stat-lbl { font-size: 11px; color: rgba(255, 255, 255, 0.64); margin-top: 2px; }\n\n.lp-history-row {\n    display: flex; justify-content: space-between; align-items: center;\n    padding: 7px 10px; border-radius: 9px; background: rgba(255, 255, 255, 0.035); margin-bottom: 5px; font-size: 12px;\n}\n.lp-history-xp { color: #7bed9f; font-weight: 700; margin-left: 8px; flex-shrink: 0; }\n\n.lp-setting-row {\n    display: flex; align-items: center; justify-content: space-between;\n    padding: 10px 12px; border-radius: 12px;\n    background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08);\n    margin-bottom: 7px; cursor: pointer; font-size: 13px;\n}\n.lp-setting-val { font-size: 12px; font-weight: 700; color: #ffd166; }\n\n.lp-panel-footer {\n    padding: 10px 16px; border-top: 1px solid rgba(255, 255, 255, 0.08);\n    display: flex; justify-content: space-between; align-items: center;\n    font-size: 11px; color: rgba(255, 255, 255, 0.48); background: rgba(0, 0, 0, 0.22);\n}\n\n.lp-head-icon { display: flex; align-items: center; justify-content: center; }\n.lp-head-icon svg { width: 1.45em; height: 1.45em; }\n";

    /* ==================== wardrobe.js ==================== */

    /* ==========================================================================
       LAMPA PET — Wardrobe Catalog (Data-Driven, Extensible SVG Items)
       8 Categories: hat, glasses, scarf, costume, headphones, accessory, festive, rare
       ========================================================================== */
    
    var LP_WARDROBE_CATEGORIES = [
        { id: 'hat',        title: 'Шапки' },
        { id: 'glasses',    title: 'Очки' },
        { id: 'scarf',      title: 'Шарфы' },
        { id: 'costume',    title: 'Костюмы' },
        { id: 'headphones', title: 'Наушники' },
        { id: 'accessory',  title: 'Аксессуары' },
        { id: 'festive',    title: 'Праздничная' },
        { id: 'rare',       title: 'Редкие' }
    ];
    
    var LP_WARDROBE_CATALOG = [
        /* --- ШАПКИ (hat) --- */
        {
            id: 'hat_director_cap',
            category: 'hat',
            name: 'Кепка режиссёра',
            rarity: 'Обычный',
            unlockLevel: 2,
            unlockText: 'Достигните 2 уровня',
            svg: '<g class="lp-item-hat">' +
                 '<path d="M40 31 C42 19, 78 19, 80 31 Z" fill="#232836" stroke="#3c445c" stroke-width="1.5"/>' +
                 '<path d="M38 30 C52 27, 74 27, 89 32 C84 35, 62 34, 38 32 Z" fill="#171a24"/>' +
                 '<circle cx="60" cy="21" r="2.2" fill="#ff9f43"/>' +
                 '<rect x="52" y="25" width="16" height="3.2" rx="1.5" fill="#ff9f43"/>' +
                 '</g>'
        },
        {
            id: 'hat_beret',
            category: 'hat',
            name: 'Кино-берет',
            rarity: 'Необычный',
            unlockLevel: 4,
            unlockText: 'Достигните 4 уровня',
            svg: '<g class="lp-item-hat">' +
                 '<ellipse cx="58" cy="27" rx="22" ry="9" transform="rotate(-8 58 27)" fill="#b8324b" stroke="#851f33" stroke-width="1.4"/>' +
                 '<path d="M57 18 C59 13, 62 13, 61 18" stroke="#851f33" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
                 '</g>'
        },
        {
            id: 'hat_noir_fedora',
            category: 'hat',
            name: 'Шляпа нуар-детектива',
            rarity: 'Редкий',
            unlockLevel: 7,
            unlockText: 'Достигните 7 уровня',
            svg: '<g class="lp-item-hat">' +
                 '<ellipse cx="60" cy="31" rx="27" ry="5.5" fill="#2b2e3a" stroke="#181a22" stroke-width="1.2"/>' +
                 '<path d="M44 30 L48 16 C54 19, 66 19, 72 16 L76 30 Z" fill="#353947"/>' +
                 '<path d="M45 27 L75 27 L76 30 L44 30 Z" fill="#d9822b"/>' +
                 '</g>'
        },
    
        /* --- ОЧКИ (glasses) --- */
        {
            id: 'glasses_3d',
            category: 'glasses',
            name: '3D-очки кинотеатра',
            rarity: 'Обычный',
            unlockLevel: 1,
            unlockText: 'Открыто с самого начала',
            svg: '<g class="lp-item-glasses">' +
                 '<rect x="41" y="43" width="16" height="11" rx="2.5" fill="rgba(46,213,255,0.65)" stroke="#f5f6fa" stroke-width="2"/>' +
                 '<rect x="63" y="43" width="16" height="11" rx="2.5" fill="rgba(255,71,87,0.68)" stroke="#f5f6fa" stroke-width="2"/>' +
                 '<line x1="57" y1="47" x2="63" y2="47" stroke="#f5f6fa" stroke-width="2.2"/>' +
                 '</g>'
        },
        {
            id: 'glasses_cyber',
            category: 'glasses',
            name: 'Кибер-визор',
            rarity: 'Необычный',
            unlockLevel: 5,
            unlockText: 'Достигните 5 уровня',
            svg: '<g class="lp-item-glasses">' +
                 '<path d="M39 44 L81 44 L78 54 L63 53 L60 50 L57 53 L42 54 Z" fill="rgba(0, 210, 255, 0.58)" stroke="#70e4ff" stroke-width="1.8"/>' +
                 '<line x1="44" y1="47" x2="76" y2="47" stroke="#ffffff" stroke-width="1.2" opacity="0.75"/>' +
                 '</g>'
        },
        {
            id: 'glasses_aviator',
            category: 'glasses',
            name: 'Золотые авиаторы',
            rarity: 'Редкий',
            unlockLevel: 9,
            unlockText: 'Достигните 9 уровня',
            svg: '<g class="lp-item-glasses">' +
                 '<path d="M41 44 C41 42, 57 42, 57 46 C57 53, 52 55, 47 55 C42 55, 41 51, 41 44 Z" fill="rgba(30,34,44,0.82)" stroke="#f6c953" stroke-width="1.8"/>' +
                 '<path d="M63 46 C63 42, 79 42, 79 44 C79 51, 78 55, 73 55 C68 55, 63 53, 63 46 Z" fill="rgba(30,34,44,0.82)" stroke="#f6c953" stroke-width="1.8"/>' +
                 '<line x1="56" y1="45" x2="64" y2="45" stroke="#f6c953" stroke-width="1.8"/>' +
                 '<line x1="44" y1="47" x2="49" y2="45" stroke="#ffffff" stroke-width="1" opacity="0.5"/>' +
                 '</g>'
        },
    
        /* --- ШАРФЫ (scarf) --- */
        {
            id: 'scarf_cinema_red',
            category: 'scarf',
            name: 'Красный киношарф',
            rarity: 'Обычный',
            unlockLevel: 3,
            unlockText: 'Достигните 3 уровня',
            svg: '<g class="lp-item-scarf">' +
                 '<path d="M42 64 C52 70, 68 70, 78 64 C79 69, 76 73, 60 74 C44 73, 41 69, 42 64 Z" fill="#d63031" stroke="#991b1b" stroke-width="1.2"/>' +
                 '<path d="M64 71 L73 70 L76 86 L67 87 Z" fill="#e14142" stroke="#991b1b" stroke-width="1.1"/>' +
                 '<line x1="66" y1="81" x2="75" y2="80" stroke="#ffd166" stroke-width="2"/>' +
                 '</g>'
        },
        {
            id: 'scarf_cozy_plaid',
            category: 'scarf',
            name: 'Уютный шарф в полоску',
            rarity: 'Необычный',
            unlockLevel: 6,
            unlockText: 'Достигните 6 уровня',
            svg: '<g class="lp-item-scarf">' +
                 '<path d="M41 64 C52 71, 68 71, 79 64 C80 70, 75 74, 60 75 C45 74, 40 70, 41 64 Z" fill="#2d6a4f" stroke="#1b4332" stroke-width="1.2"/>' +
                 '<path d="M45 71 L53 72 L50 88 L42 86 Z" fill="#40916c" stroke="#1b4332" stroke-width="1.1"/>' +
                 '<line x1="44" y1="78" x2="52" y2="79" stroke="#f4a261" stroke-width="2"/>' +
                 '<line x1="43" y1="83" x2="51" y2="84" stroke="#e9c46a" stroke-width="1.8"/>' +
                 '</g>'
        },
        {
            id: 'scarf_neon',
            category: 'scarf',
            name: 'Неоновый шарф',
            rarity: 'Редкий',
            unlockLevel: 10,
            unlockText: 'Достигните 10 уровня',
            svg: '<g class="lp-item-scarf">' +
                 '<path d="M42 64 C52 71, 68 71, 78 64 C79 70, 75 74, 60 75 C45 74, 41 70, 42 64 Z" fill="#5f27cd" stroke="#00d2d3" stroke-width="1.4"/>' +
                 '<path d="M65 71 L74 70 L78 86 L69 88 Z" fill="#341f97" stroke="#00d2d3" stroke-width="1.3"/>' +
                 '</g>'
        },
    
        /* --- КОСТЮМЫ (costume) --- */
        {
            id: 'costume_vest',
            category: 'costume',
            name: 'Жилетка киномеханика',
            rarity: 'Обычный',
            unlockLevel: 3,
            unlockText: 'Достигните 3 уровня',
            svg: '<g class="lp-item-costume">' +
                 '<path d="M44 68 L55 72 L53 91 L41 88 Z" fill="#2c3e50" stroke="#1a252f" stroke-width="1.2"/>' +
                 '<path d="M76 68 L65 72 L67 91 L79 88 Z" fill="#2c3e50" stroke="#1a252f" stroke-width="1.2"/>' +
                 '<circle cx="51" cy="78" r="1.4" fill="#ffd166"/>' +
                 '<circle cx="51" cy="84" r="1.4" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'costume_tuxedo',
            category: 'costume',
            name: 'Смокинг премьеры',
            rarity: 'Редкий',
            unlockLevel: 8,
            unlockText: 'Достигните 8 уровня',
            svg: '<g class="lp-item-costume">' +
                 '<path d="M43 68 L60 78 L77 68 L80 91 L40 91 Z" fill="#181a24" stroke="#32374a" stroke-width="1.2"/>' +
                 '<path d="M54 70 L60 80 L66 70 Z" fill="#f5f6fa"/>' +
                 '<path d="M55 69 L60 72 L55 75 Z M65 69 L60 72 L65 75 Z" fill="#ff4757"/>' +
                 '<circle cx="60" cy="72" r="1.6" fill="#ff6b81"/>' +
                 '</g>'
        },
        {
            id: 'costume_scifi',
            category: 'costume',
            name: 'Скафандр фантаста',
            rarity: 'Эпический',
            unlockLevel: 12,
            unlockText: 'Достигните 12 уровня',
            svg: '<g class="lp-item-costume">' +
                 '<path d="M42 68 C50 74, 70 74, 78 68 L81 91 L39 91 Z" fill="#dfe4ea" stroke="#747d8c" stroke-width="1.4"/>' +
                 '<rect x="52" y="76" width="16" height="9" rx="2.5" fill="#2f3542" stroke="#00d2d3" stroke-width="1.2"/>' +
                 '<circle cx="56" cy="80.5" r="1.6" fill="#2ed573"/>' +
                 '<circle cx="61" cy="80.5" r="1.6" fill="#ffa502"/>' +
                 '<circle cx="65" cy="80.5" r="1.6" fill="#1e90ff"/>' +
                 '</g>'
        },
    
        /* --- НАУШНИКИ (headphones) --- */
        {
            id: 'headphones_studio',
            category: 'headphones',
            name: 'Студийные наушники',
            rarity: 'Обычный',
            unlockLevel: 2,
            unlockText: 'Достигните 2 уровня',
            svg: '<g class="lp-item-headphones">' +
                 '<path d="M37 46 C37 22, 83 22, 83 46" fill="none" stroke="#2f3542" stroke-width="4" stroke-linecap="round"/>' +
                 '<rect x="33" y="42" width="7" height="15" rx="3.5" fill="#1e222d" stroke="#ff9f43" stroke-width="1.5"/>' +
                 '<rect x="80" y="42" width="7" height="15" rx="3.5" fill="#1e222d" stroke="#ff9f43" stroke-width="1.5"/>' +
                 '</g>'
        },
        {
            id: 'headphones_neon',
            category: 'headphones',
            name: 'Неоновые наушники',
            rarity: 'Необычный',
            unlockLevel: 6,
            unlockText: 'Достигните 6 уровня',
            svg: '<g class="lp-item-headphones">' +
                 '<path d="M37 46 C37 21, 83 21, 83 46" fill="none" stroke="#1e272e" stroke-width="4.2" stroke-linecap="round"/>' +
                 '<path d="M42 29 C50 23, 70 23, 78 29" fill="none" stroke="#00d2d3" stroke-width="1.8" stroke-linecap="round"/>' +
                 '<rect x="32" y="41" width="8" height="16" rx="4" fill="#2c2c54" stroke="#00d2d3" stroke-width="1.8"/>' +
                 '<rect x="80" y="41" width="8" height="16" rx="4" fill="#2c2c54" stroke="#00d2d3" stroke-width="1.8"/>' +
                 '</g>'
        },
        {
            id: 'headphones_gold',
            category: 'headphones',
            name: 'Золотые аудиофильские',
            rarity: 'Редкий',
            unlockLevel: 11,
            unlockText: 'Достигните 11 уровня',
            svg: '<g class="lp-item-headphones">' +
                 '<path d="M37 46 C37 21, 83 21, 83 46" fill="none" stroke="#d4af37" stroke-width="4" stroke-linecap="round"/>' +
                 '<rect x="32" y="41" width="8" height="16" rx="4" fill="#2b2114" stroke="#ffd166" stroke-width="1.8"/>' +
                 '<rect x="80" y="41" width="8" height="16" rx="4" fill="#2b2114" stroke="#ffd166" stroke-width="1.8"/>' +
                 '</g>'
        },
    
        /* --- АКСЕССУАРЫ (accessory) --- */
        {
            id: 'acc_popcorn',
            category: 'accessory',
            name: 'Ведёрко попкорна',
            rarity: 'Обычный',
            unlockLevel: 1,
            unlockText: 'Открыто с самого начала',
            svg: '<g class="lp-item-accessory">' +
                 '<polygon points="82,80 98,80 95,97 85,97" fill="#ffffff" stroke="#d63031" stroke-width="1.4"/>' +
                 '<line x1="87" y1="80" x2="88" y2="97" stroke="#d63031" stroke-width="2.2"/>' +
                 '<line x1="93" y1="80" x2="92" y2="97" stroke="#d63031" stroke-width="2.2"/>' +
                 '<circle cx="85" cy="78" r="3" fill="#ffeaa7"/>' +
                 '<circle cx="90" cy="76" r="3.4" fill="#fff3c4"/>' +
                 '<circle cx="95" cy="78" r="3" fill="#ffeaa7"/>' +
                 '</g>'
        },
        {
            id: 'acc_clapper',
            category: 'accessory',
            name: 'Кинохлопушка',
            rarity: 'Необычный',
            unlockLevel: 4,
            unlockText: 'Достигните 4 уровня',
            svg: '<g class="lp-item-accessory">' +
                 '<rect x="81" y="81" width="18" height="14" rx="2" fill="#222634" stroke="#dfe4ea" stroke-width="1.2"/>' +
                 '<path d="M81 81 L99 77 L100 81 L81 84 Z" fill="#f5f6fa"/>' +
                 '<line x1="85" y1="80" x2="87" y2="83" stroke="#181a24" stroke-width="2"/>' +
                 '<line x1="92" y1="78.5" x2="94" y2="81.5" stroke="#181a24" stroke-width="2"/>' +
                 '</g>'
        },
        {
            id: 'acc_oscar',
            category: 'accessory',
            name: 'Мини-Оскар',
            rarity: 'Редкий',
            unlockAchievement: 'movies_5',
            unlockText: 'Достижение «Киноман» (5 фильмов)',
            svg: '<g class="lp-item-accessory">' +
                 '<rect x="85" y="93" width="11" height="4" rx="1" fill="#1e222d"/>' +
                 '<path d="M88 93 L89 81 C89 79, 92 79, 92 81 L93 93 Z" fill="#ffd166" stroke="#c9971c" stroke-width="0.9"/>' +
                 '<circle cx="90.5" cy="76.5" r="2.8" fill="#ffe082" stroke="#c9971c" stroke-width="0.9"/>' +
                 '</g>'
        },
    
        /* --- ПРАЗДНИЧНАЯ ОДЕЖДА (festive) --- */
        {
            id: 'festive_santa',
            category: 'festive',
            name: 'Новогодний колпак',
            rarity: 'Праздничный',
            unlockAchievement: 'marathon_3',
            unlockText: 'Достижение «Киномарафон» (3 просмотра)',
            svg: '<g class="lp-item-festive">' +
                 '<path d="M40 31 C45 14, 68 12, 82 26 C72 25, 68 29, 77 31 Z" fill="#e63946" stroke="#a4161a" stroke-width="1.2"/>' +
                 '<rect x="38" y="28" width="43" height="6" rx="3" fill="#ffffff"/>' +
                 '<circle cx="83" cy="26" r="4.2" fill="#ffffff"/>' +
                 '</g>'
        },
        {
            id: 'festive_bowtie',
            category: 'festive',
            name: 'Праздничная бабочка',
            rarity: 'Праздничный',
            unlockLevel: 5,
            unlockText: 'Достигните 5 уровня',
            svg: '<g class="lp-item-festive">' +
                 '<polygon points="49,64 60,69 49,74" fill="#ff4757" stroke="#ffd166" stroke-width="1"/>' +
                 '<polygon points="71,64 60,69 71,74" fill="#ff4757" stroke="#ffd166" stroke-width="1"/>' +
                 '<circle cx="60" cy="69" r="3" fill="#ffd166"/>' +
                 '</g>'
        },
        {
            id: 'festive_witch',
            category: 'festive',
            name: 'Хэллоуинская шляпа',
            rarity: 'Праздничный',
            unlockAchievement: 'night_owl',
            unlockText: 'Достижение «Ночной зритель» (после 22:00)',
            svg: '<g class="lp-item-festive">' +
                 '<ellipse cx="60" cy="31" rx="28" ry="5" fill="#2d1b4e" stroke="#180d2b" stroke-width="1.2"/>' +
                 '<path d="M45 30 L61 8 L74 30 Z" fill="#3c2369"/>' +
                 '<path d="M47 26 L73 26 L74 30 L46 30 Z" fill="#ff9f43"/>' +
                 '<rect x="57" y="25.5" width="6" height="5" rx="1" fill="#ffd166"/>' +
                 '</g>'
        },
    
        /* --- РЕДКИЕ ПРЕДМЕТЫ (rare) --- */
        {
            id: 'rare_crown',
            category: 'rare',
            name: 'Корона Кинолегенды',
            rarity: 'Легендарный',
            unlockAchievement: 'season_master',
            unlockText: 'Завершите сезон сериала или 15 уровень',
            unlockLevel: 15,
            svg: '<g class="lp-item-rare">' +
                 '<polygon points="45,30 47,16 54,23 60,13 66,23 73,16 75,30" fill="#ffd166" stroke="#c98a12" stroke-width="1.4" stroke-linejoin="round"/>' +
                 '<circle cx="60" cy="24" r="2.2" fill="#ff4757"/>' +
                 '<circle cx="51" cy="25" r="1.7" fill="#00d2d3"/>' +
                 '<circle cx="69" cy="25" r="1.7" fill="#00d2d3"/>' +
                 '</g>'
        },
        {
            id: 'rare_halo',
            category: 'rare',
            name: 'Голографический нимб',
            rarity: 'Легендарный',
            unlockAchievement: 'watch_10h',
            unlockText: 'Достижение «10 часов в кино»',
            svg: '<g class="lp-item-rare">' +
                 '<ellipse cx="60" cy="14" rx="18" ry="4.5" fill="none" stroke="#70e4ff" stroke-width="2.6" opacity="0.9"/>' +
                 '<ellipse cx="60" cy="14" rx="18" ry="4.5" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.8"/>' +
                 '</g>'
        },
        {
            id: 'rare_cape',
            category: 'rare',
            name: 'Звёздный плащ',
            rarity: 'Легендарный',
            unlockLevel: 20,
            unlockText: 'Достигните 20 уровня',
            svg: '<g class="lp-item-rare">' +
                 '<path d="M42 66 C28 74, 24 88, 30 96 L44 90 Z" fill="#5f27cd" stroke="#ffd166" stroke-width="1.2"/>' +
                 '<path d="M78 66 C92 74, 96 88, 90 96 L76 90 Z" fill="#5f27cd" stroke="#ffd166" stroke-width="1.2"/>' +
                 '<circle cx="34" cy="84" r="1.3" fill="#ffd166"/>' +
                 '<circle cx="86" cy="84" r="1.3" fill="#ffd166"/>' +
                 '</g>'
        }
    ];
    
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
       LAMPA PET v1.1.0 — Pixel-Art Gray Tabby Cat with Red Ribbon Bow
       Matches reference art: crisp pixel outline, gray tabby stripes, white face,
       white paws & tail tip, red bow collar, sleeping-on-card pose (tail hanging),
       walking/standing pose, red yarn ball prop, pixel paw prints & claw scratches.
       ========================================================================== */
    
    function lpRenderEquippedLayer(equipped, categories) {
        var html = '';
        if (!equipped) return html;
        for (var i = 0; i < categories.length; i++) {
            var cat = categories[i];
            var itemId = equipped[cat];
            if (itemId) {
                var item = lpGetWardrobeItem(itemId);
                if (item && item.svg) html += item.svg;
            }
        }
        return html;
    }
    
    /* Crisp pixel-art walking/standing cat (32x28 pixel grid, viewBox 0 0 128 112, 1px = 4 units) */
    function lpBuildStandingCatSVG(equipped, healthState) {
        var capeSvg = '';
        var rareHeadSvg = '';
        if (equipped && equipped.rare) {
            var rItem = lpGetWardrobeItem(equipped.rare);
            if (rItem) {
                if (rItem.id === 'rare_cape') capeSvg = rItem.svg;
                else rareHeadSvg = rItem.svg;
            }
        }
        var bodyLayers = lpRenderEquippedLayer(equipped, ['costume', 'scarf', 'accessory']);
        var headLayers = lpRenderEquippedLayer(equipped, ['glasses', 'headphones', 'hat', 'festive']);
    
        var isDead = (healthState === 'dead');
        var isDying = (healthState === 'dying');
    
        /* Pixel-art eye variants */
        var eyesNormal = '' +
            '<g class="lp-eyes-open">' +
                '<rect x="24" y="56" width="4" height="8" fill="#141720"/>' +
                '<rect x="24" y="56" width="2" height="2" fill="#ffffff"/>' +
                '<rect x="44" y="56" width="4" height="8" fill="#141720"/>' +
                '<rect x="44" y="56" width="2" height="2" fill="#ffffff"/>' +
            '</g>';
    
        var eyesX = '' +
            '<g class="lp-eyes-dead">' +
                '<rect x="22" y="56" width="3" height="3" fill="#141720"/><rect x="27" y="56" width="3" height="3" fill="#141720"/>' +
                '<rect x="24.5" y="58.5" width="3" height="3" fill="#141720"/>' +
                '<rect x="22" y="61" width="3" height="3" fill="#141720"/><rect x="27" y="61" width="3" height="3" fill="#141720"/>' +
                '<rect x="42" y="56" width="3" height="3" fill="#141720"/><rect x="47" y="56" width="3" height="3" fill="#141720"/>' +
                '<rect x="44.5" y="58.5" width="3" height="3" fill="#141720"/>' +
                '<rect x="42" y="61" width="3" height="3" fill="#141720"/><rect x="47" y="61" width="3" height="3" fill="#141720"/>' +
            '</g>';
    
        var eyesWeak = '' +
            '<g class="lp-eyes-weak">' +
                '<rect x="22" y="58" width="8" height="3" fill="#141720"/>' +
                '<rect x="42" y="58" width="8" height="3" fill="#141720"/>' +
                '<rect x="24" y="61" width="3" height="3" fill="#70d6ff"/>' +
            '</g>';
    
        return '' +
            '<svg class="lp-pet-svg lp-svg-stand" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                /* Subtle pixel shadow */
                '<rect class="lp-shadow" x="24" y="102" width="72" height="6" rx="3" fill="rgba(0,0,0,0.42)"/>' +
    
                '<g class="lp-body-group">' +
                    capeSvg +
    
                    /* Curled-up Pixel Tail with White Tip (right side) */
                    '<g class="lp-tail">' +
                        /* Black outline */
                        '<path d="M92 64 h8 v-8 h4 v-16 h4 v-12 h12 v16 h-4 v16 h-4 v12 h-8 v8 h-12 z" fill="#11131b"/>' +
                        /* Gray tail fill */
                        '<rect x="96" y="68" width="8" height="8" fill="#8b909d"/>' +
                        '<rect x="100" y="60" width="8" height="12" fill="#8b909d"/>' +
                        '<rect x="104" y="48" width="8" height="16" fill="#8b909d"/>' +
                        /* Tabby stripes on tail */
                        '<rect x="104" y="56" width="8" height="4" fill="#5b606d"/>' +
                        '<rect x="100" y="66" width="8" height="4" fill="#5b606d"/>' +
                        /* White tail tip */
                        '<rect x="108" y="32" width="8" height="16" fill="#f2f4f8"/>' +
                        '<rect x="112" y="32" width="4" height="12" fill="#dce0ea"/>' +
                    '</g>' +
    
                    /* Back Legs */
                    '<g class="lp-paw-left">' +
                        '<rect x="76" y="84" width="16" height="20" fill="#11131b"/>' +
                        '<rect x="80" y="84" width="8" height="12" fill="#777c89"/>' +
                        '<rect x="80" y="96" width="12" height="4" fill="#f5f6fa"/>' +
                        '<rect x="64" y="84" width="14" height="20" fill="#11131b"/>' +
                        '<rect x="68" y="84" width="6" height="12" fill="#8b909d"/>' +
                        '<rect x="68" y="96" width="8" height="4" fill="#f5f6fa"/>' +
                    '</g>' +
    
                    /* Cat Torso (Gray Tabby) */
                    '<rect x="44" y="56" width="52" height="32" fill="#11131b"/>' +
                    '<rect x="48" y="60" width="44" height="24" fill="#8d929f"/>' +
                    /* Dark gray tabby back stripes */
                    '<rect x="56" y="60" width="6" height="12" fill="#5c616e"/>' +
                    '<rect x="68" y="60" width="6" height="14" fill="#5c616e"/>' +
                    '<rect x="80" y="60" width="6" height="10" fill="#5c616e"/>' +
                    /* Lighter gray belly edge */
                    '<rect x="52" y="80" width="32" height="4" fill="#b4b9c5"/>' +
    
                    /* Front Legs (White Paws) */
                    '<g class="lp-paw-right">' +
                        '<rect x="34" y="80" width="16" height="24" fill="#11131b"/>' +
                        '<rect x="38" y="80" width="8" height="14" fill="#8d929f"/>' +
                        '<rect x="38" y="94" width="8" height="6" fill="#f5f6fa"/>' +
                        '<rect x="48" y="82" width="14" height="22" fill="#11131b"/>' +
                        '<rect x="52" y="82" width="6" height="12" fill="#777c89"/>' +
                        '<rect x="52" y="94" width="8" height="6" fill="#f5f6fa"/>' +
                    '</g>' +
    
                    /* Iconic Red Collar & Red Ribbon Bow (just like the photo!) */
                    '<g class="lp-red-bow">' +
                        '<rect x="42" y="64" width="16" height="6" fill="#11131b"/>' +
                        '<rect x="44" y="65" width="12" height="4" fill="#d63031"/>' +
                        /* Ribbon Bow Knot & Loops on neck/back */
                        '<rect x="54" y="52" width="16" height="16" fill="#11131b"/>' +
                        '<rect x="56" y="54" width="5" height="6" fill="#ff4757"/>' +
                        '<rect x="63" y="54" width="5" height="6" fill="#d63031"/>' +
                        '<rect x="60" y="56" width="4" height="4" fill="#a4161a"/>' +
                        /* Ribbon tails */
                        '<rect x="57" y="61" width="4" height="6" fill="#d63031"/>' +
                        '<rect x="63" y="61" width="4" height="7" fill="#ff4757"/>' +
                    '</g>' +
    
                    /* Optional Wardrobe Body Layers */
                    bodyLayers +
    
                    /* Cat Head Group (facing left by default like bottom-right cat, flipped smoothly) */
                    '<g class="lp-head-group">' +
                        /* Left & Right Pointy Pixel Ears */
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
    
                        /* Head Outline */
                        '<rect x="14" y="44" width="46" height="32" fill="#11131b"/>' +
                        /* Gray Upper Head */
                        '<rect x="18" y="48" width="38" height="24" fill="#8d929f"/>' +
                        /* Forehead Tabby Stripes */
                        '<rect x="30" y="48" width="4" height="7" fill="#5c616e"/>' +
                        '<rect x="38" y="48" width="4" height="7" fill="#5c616e"/>' +
    
                        /* White Cheeks, Muzzle & Chin */
                        '<rect x="18" y="60" width="38" height="12" fill="#f5f6fa"/>' +
                        '<rect x="26" y="56" width="20" height="8" fill="#f5f6fa"/>' +
                        /* Cute Pink Nose */
                        '<rect x="34" y="62" width="4" height="3" fill="#ee8d9d"/>' +
                        /* Pixel Mouth */
                        '<rect x="32" y="66" width="3" height="2" fill="#3a3f4b"/>' +
                        '<rect x="37" y="66" width="3" height="2" fill="#3a3f4b"/>' +
    
                        /* Eyes by state */
                        (isDead ? eyesX : (isDying ? eyesWeak : eyesNormal)) +
    
                        /* Happy Arc Eyes */
                        '<g class="lp-eyes-happy">' +
                            '<rect x="22" y="58" width="3" height="3" fill="#141720"/><rect x="25" y="56" width="3" height="3" fill="#141720"/><rect x="28" y="58" width="3" height="3" fill="#141720"/>' +
                            '<rect x="42" y="58" width="3" height="3" fill="#141720"/><rect x="45" y="56" width="3" height="3" fill="#141720"/><rect x="48" y="58" width="3" height="3" fill="#141720"/>' +
                        '</g>' +
    
                        /* Closed Eyes */
                        '<g class="lp-eyes-closed">' +
                            '<rect x="22" y="59" width="8" height="3" fill="#141720"/>' +
                            '<rect x="42" y="59" width="8" height="3" fill="#141720"/>' +
                        '</g>' +
    
                        /* Ghost Halo when dead */
                        (isDead
                            ? '<ellipse cx="37" cy="30" rx="14" ry="3.5" fill="none" stroke="#9be7ff" stroke-width="2.5"/>'
                            : '') +
    
                        /* Wardrobe Head Layers shifted cleanly onto cat head */
                        '<g transform="translate(-23, 12)">' + headLayers + rareHeadSvg + '</g>' +
                    '</g>' +
    
                    /* Play Props: Pixel Red Yarn Ball (from reference photo!) */
                    '<g class="lp-prop-popcorn">' +
                        '<rect x="4" y="84" width="20" height="20" rx="10" fill="#11131b"/>' +
                        '<rect x="6" y="86" width="16" height="16" rx="8" fill="#d63031"/>' +
                        '<rect x="8" y="89" width="12" height="2" fill="#8f1d1d"/>' +
                        '<rect x="7" y="94" width="14" height="2" fill="#8f1d1d"/>' +
                        '<rect x="9" y="87" width="2" height="14" fill="#ff6b6b" opacity="0.6"/>' +
                        '<path d="M4 102 h-6 v2 h10" fill="#d63031"/>' +
                    '</g>' +
    
                    /* Alt Play Prop: Pixel Clapperboard */
                    '<g class="lp-prop-clapper">' +
                        '<rect x="2" y="86" width="22" height="16" fill="#11131b"/>' +
                        '<rect x="4" y="90" width="18" height="10" fill="#2b3040"/>' +
                        '<rect x="4" y="86" width="18" height="4" fill="#f5f6fa"/>' +
                        '<rect x="7" y="86" width="3" height="4" fill="#11131b"/>' +
                        '<rect x="14" y="86" width="3" height="4" fill="#11131b"/>' +
                    '</g>' +
                '</g>' +
            '</svg>';
    }
    
    /* Crisp pixel-art SLEEPING ON POSTER EDGE cat (curled up + hanging white-tipped tail, exact match to top-left photo!) */
    function lpBuildSleepingCatSVG(equipped) {
        var headLayers = lpRenderEquippedLayer(equipped, ['hat', 'festive']);
        return '' +
            '<svg class="lp-pet-svg lp-svg-sleep" viewBox="0 0 128 112" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<g class="lp-sleep-group">' +
                    /* Hanging Tail dangling over top border of movie poster! */
                    '<g class="lp-hanging-tail">' +
                        '<path d="M16 58 h14 v22 h4 v16 h-16 v-12 h-4 v-16 h2 z" fill="#11131b"/>' +
                        '<rect x="20" y="60" width="8" height="14" fill="#8d929f"/>' +
                        '<rect x="20" y="66" width="8" height="4" fill="#5c616e"/>' +
                        /* White dangling tail tip */
                        '<rect x="22" y="74" width="8" height="18" fill="#f5f6fa"/>' +
                        '<rect x="26" y="76" width="4" height="14" fill="#dce0ea"/>' +
                    '</g>' +
    
                    /* Curled-up Sleeping Body */
                    '<path d="M14 40 h8 v-8 h10 v-6 h30 v6 h8 v28 h-56 z" fill="#11131b"/>' +
                    '<rect x="18" y="36" width="48" height="22" fill="#8d929f"/>' +
                    '<rect x="26" y="30" width="32" height="8" fill="#8d929f"/>' +
                    /* Tabby stripes on curled back */
                    '<rect x="30" y="30" width="5" height="14" fill="#5c616e"/>' +
                    '<rect x="42" y="30" width="5" height="14" fill="#5c616e"/>' +
                    '<rect x="54" y="34" width="5" height="12" fill="#5c616e"/>' +
    
                    /* Small Red Ribbon accent peeking on neck */
                    '<rect x="62" y="42" width="6" height="8" fill="#d63031"/>' +
    
                    /* Resting Head on Paws */
                    '<g class="lp-ear-left">' +
                        '<rect x="68" y="24" width="12" height="12" fill="#11131b"/>' +
                        '<rect x="70" y="26" width="8" height="8" fill="#8d929f"/>' +
                        '<rect x="72" y="28" width="4" height="4" fill="#f3a6b2"/>' +
                    '</g>' +
                    '<g class="lp-ear-right">' +
                        '<rect x="92" y="24" width="12" height="12" fill="#11131b"/>' +
                        '<rect x="94" y="26" width="8" height="8" fill="#8d929f"/>' +
                        '<rect x="96" y="28" width="4" height="4" fill="#f3a6b2"/>' +
                    '</g>' +
    
                    '<rect x="64" y="34" width="42" height="26" fill="#11131b"/>' +
                    '<rect x="68" y="38" width="34" height="18" fill="#8d929f"/>' +
                    '<rect x="82" y="38" width="4" height="6" fill="#5c616e"/>' +
                    /* White muzzle & tucked white paws */
                    '<rect x="68" y="46" width="34" height="10" fill="#f5f6fa"/>' +
                    '<rect x="54" y="54" width="22" height="8" fill="#11131b"/>' +
                    '<rect x="56" y="56" width="18" height="4" fill="#f5f6fa"/>' +
                    '<rect x="92" y="54" width="18" height="8" fill="#11131b"/>' +
                    '<rect x="94" y="56" width="14" height="4" fill="#f5f6fa"/>' +
    
                    /* Closed peaceful sleeping eyes + pink nose */
                    '<rect x="73" y="46" width="7" height="3" fill="#141720"/>' +
                    '<rect x="90" y="46" width="7" height="3" fill="#141720"/>' +
                    '<rect x="83" y="50" width="4" height="3" fill="#ee8d9d"/>' +
    
                    '<g transform="translate(26, 4)">' + headLayers + '</g>' +
                '</g>' +
            '</svg>';
    }
    
    function lpBuildPetSVG(equipped, mode, healthState) {
        if (mode === 'sleep_card') {
            return lpBuildSleepingCatSVG(equipped);
        }
        return lpBuildStandingCatSVG(equipped, healthState);
    }
    
    /* Pixel paw print SVG stamp left behind while walking */
    function lpBuildPawPrintSVG() {
        return '' +
            '<svg viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
                '<rect x="2" y="3" width="3" height="3" fill="#b4b9c5"/>' +
                '<rect x="6" y="1" width="3" height="3" fill="#b4b9c5"/>' +
                '<rect x="11" y="3" width="3" height="3" fill="#b4b9c5"/>' +
                '<rect x="4" y="7" width="8" height="5" fill="#9ea4b2"/>' +
            '</svg>';
    }
    
    /* Pixel claw scratch marks overlay for poster scratching interaction */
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
       LAMPA PET v1.1.0 — Storage, Progression, Growth (Every 3 Watches),
       3-Day Inactivity Health/Dying System, Levels & Achievements
       ========================================================================== */
    
    var LP_STORAGE_STATE_KEY = 'lampa_pet_state_v1';
    var LP_STORAGE_SETTINGS_KEY = 'lampa_pet_settings_v1';
    
    /* Growth stages: starts as small kitten (0.52x), grows every 3 completed watches up to 1.00x max (photo size) */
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
            rewardItem: 'acc_oscar',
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
            rewardItem: 'rare_crown',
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
            rewardItem: 'rare_halo',
            check: function (s) { return s.stats.totalWatchSeconds >= 36000; }
        },
        {
            id: 'level_10',
            title: 'Легенда экрана',
            desc: 'Достигните 10 уровня питомца',
            xpReward: 300,
            check: function (s) { return s.level >= 10; }
        }
    ];
    
    function lpGetDefaultSettings() {
        return {
            enabled: true,
            size: 'auto',            /* 'auto' (growth by watches) | 'small' | 'medium' | 'large' */
            speed: 'normal',         /* 'slow' | 'normal' | 'fast' */
            posterInteract: true,
            randomActions: true,
            healthMode: true,        /* 3-day inactivity weakens/dying mode */
            tempHidden: false
        };
    }
    
    function lpGetDefaultState() {
        var now = Date.now();
        return {
            version: 2,
            name: 'Мурзик',
            level: 1,
            xp: 0,
            totalXp: 0,
            equipped: {
                hat: null,
                glasses: null,
                scarf: null,
                costume: null,
                headphones: null,
                accessory: null,
                festive: null,
                rare: null
            },
            unlockedItems: ['glasses_3d', 'acc_popcorn'],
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
    
    /* 3-day inactivity survival model:
       0-48h: healthy (100%)
       48-72h: lonely (100% -> 40%)
       72-96h (3+ days): dying (40% -> 5%)
       96h+ (4+ days): dead (0%, revives on next movie/episode watch) */
    function lpGetHealthInfo(state, settings, nowTs) {
        if (settings && settings.healthMode === false) {
            return {
                status: 'healthy',
                hp: 100,
                hoursIdle: 0,
                label: 'Здоров (режим голодания выкл.)'
            };
        }
        var now = nowTs || Date.now();
        var last = (state && state.stats && state.stats.lastWatchAt) ? state.stats.lastWatchAt : now;
        var hoursIdle = Math.max(0, (now - last) / 3600000);
    
        if (hoursIdle < 48) {
            return {
                status: 'healthy',
                hp: 100,
                hoursIdle: hoursIdle,
                label: 'Бодрый и здоровый'
            };
        }
        if (hoursIdle < 72) {
            var hpLonely = Math.round(100 - ((hoursIdle - 48) / 24) * 60);
            return {
                status: 'lonely',
                hp: Math.max(40, Math.min(99, hpLonely)),
                hoursIdle: hoursIdle,
                label: 'Скучает без фильмов (' + Math.floor(72 - hoursIdle) + ' ч до ослабления)'
            };
        }
        if (hoursIdle < 96) {
            var hpDying = Math.round(40 - ((hoursIdle - 72) / 24) * 35);
            return {
                status: 'dying',
                hp: Math.max(5, Math.min(39, hpDying)),
                hoursIdle: hoursIdle,
                label: 'Начинает умирать! Посмотрите фильм'
            };
        }
        return {
            status: 'dead',
            hp: 0,
            hoursIdle: hoursIdle,
            label: 'Умер от тоски без кино — включите фильм, чтобы оживить'
        };
    }
    
    function lpStorageGet(key, fallback) {
        try {
            if (window.Lampa && Lampa.Storage && typeof Lampa.Storage.get === 'function') {
                var val = Lampa.Storage.get(key, '');
                if (val && typeof val === 'object') return val;
                if (typeof val === 'string' && val.length > 0) {
                    return JSON.parse(val);
                }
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
        state.history.unshift({
            label: label,
            xp: xp,
            ts: Date.now()
        });
        if (state.history.length > 40) {
            state.history = state.history.slice(0, 40);
        }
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
    
        function saveState() {
            lpStorageSet(LP_STORAGE_STATE_KEY, state);
        }
    
        function saveSettings() {
            lpStorageSet(LP_STORAGE_SETTINGS_KEY, settings);
        }
    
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
                if (state.awardedKeys[awardKey]) {
                    return { awarded: false, reason: 'duplicate' };
                }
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
            if (state.equipped[cat] === itemId) {
                state.equipped[cat] = null;
            } else {
                state.equipped[cat] = itemId;
            }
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
            if (callbacks && typeof callbacks.onAppearanceChange === 'function') {
                callbacks.onAppearanceChange(state);
            }
            if (callbacks && typeof callbacks.onReset === 'function') {
                callbacks.onReset(state);
            }
        }
    
        return {
            getState: function () { return state; },
            getSettings: function () { return settings; },
            getGrowth: function () { return lpGetGrowthInfo(state); },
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
       LAMPA PET v1.1.0 — Autonomous Pixel Cat Behavior Engine
       Includes: Poster Scratching, Sleeping on Top Edge of Poster Cards,
       Pixel Paw Prints while Walking, Red Yarn Ball Play, Growth Scaling,
       and 3-Day Inactivity Dying/Revival States
       ========================================================================== */
    
    var LP_STATUS_LABELS = {
        walk:           'Прогуливается и оставляет следы лапок',
        look_around:    'Осматривается вокруг',
        sit:            'Сидит и мурлычет',
        sleep:          'Сладко спит',
        sleep_on_card:  'Спит на верхнем краю постера',
        scratch_poster: 'Точит когти о постер фильма!',
        jump:           'Игриво подпрыгивает',
        happy:          'Мурлычет от счастья!',
        dance:          'Танцует под саундтрек',
        wave:           'Машет тебе лапкой',
        watch_user:     'Внимательно смотрит на тебя',
        curious:        'Изучает выбранный фильм',
        play_prop:      'Играет с красным клубком ниток',
        peek:           'Выглядывает из-за постера',
        dying:          'Слабеет! Давно не было фильмов...',
        dead:           'Ослаб без кино — включите фильм!'
    };
    
    var LP_IDLE_STATES = [
        'walk', 'look_around', 'sit', 'sleep', 'jump',
        'happy', 'dance', 'wave', 'watch_user', 'curious', 'play_prop'
    ];
    
    var LP_THOUGHTS_CARD = [
        'Мяу! Отличный выбор!',
        'Посмотрим это вечером?',
        'Мрр, интересный постер...',
        'Я уже качу клубок!'
    ];
    
    var LP_THOUGHTS_SCRATCH = [
        'Царап-царап! Точу когти!',
        'Отметил этот фильм лапкой!',
        'Мяу, хороший постер для когтей!'
    ];
    
    var LP_THOUGHTS_IDLE = [
        'Мур? Что будем смотреть?',
        'Уютно на этой главной...',
        'Погладь меня, если скучно'
    ];
    
    var LP_THOUGHTS_DYING = [
        'Мяу... давно не смотрели кино...',
        'Мне плохо... включи хоть серию...',
        'Слабею без фильмов...'
    ];
    
    function lpCreateBehaviorEngine(progression, onOpenPanel) {
        var stageEl = null;
        var petEl = null;
        var innerEl = null;
        var flipEl = null;
        var bubbleEl = null;
        var fxEl = null;
    
        var x = 80;
        var y = 0;
        var targetX = 80;
        var targetY = 0;
        var direction = 'left';
        var currentState = 'sit';
        var currentSvgMode = 'stand';
        var lastRenderedHealth = 'healthy';
        var lastStates = [];
        var isVisible = false;
        var isPaused = false;
        var isPlayerActive = false;
    
        var rafId = null;
        var stateTimer = null;
        var fxTimer = null;
        var bubbleTimer = null;
        var healthCheckTimer = null;
        var lastFrameTs = 0;
        var lastFocusReactionAt = 0;
        var pawDistAccum = 0;
    
        function getEffectiveScale() {
            var set = progression.getSettings();
            if (set.size === 'small') return 0.56;
            if (set.size === 'medium') return 0.78;
            if (set.size === 'large') return 1.00;
            /* Default 'auto': starts tiny kitten (0.52) and grows every 3 watches up to 1.00 max (photo size) */
            return progression.getGrowth().scale;
        }
    
        function getPetBoxSize() {
            var sc = getEffectiveScale();
            return {
                w: Math.round(154 * sc),
                h: Math.round(135 * sc),
                scale: sc
            };
        }
    
        function getSpeedPxPerSec() {
            var sp = progression.getSettings().speed;
            if (sp === 'slow') return 56;
            if (sp === 'fast') return 145;
            return 94;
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
                boxH: box.h,
                scale: box.scale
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
            if (direction === 'right') {
                petEl.classList.add('lp-dir-right');
            } else {
                petEl.classList.remove('lp-dir-right');
            }
        }
    
        function renderCharacterSvg(modeOverride) {
            if (!flipEl) return;
            var health = progression.getHealth();
            var mode = modeOverride || (currentState === 'sleep_on_card' ? 'sleep_card' : 'stand');
            currentSvgMode = mode;
            lastRenderedHealth = health.status;
            flipEl.innerHTML = lpBuildPetSVG(progression.getState().equipped, mode, health.status);
    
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
            var box = getPetBoxSize();
            var paw = document.createElement('div');
            paw.className = 'lp-pawprint';
            paw.innerHTML = lpBuildPawPrintSVG();
            var px = Math.round(x + box.w * 0.45);
            var py = Math.round(y + box.h - 14);
            paw.style.left = px + 'px';
            paw.style.top = py + 'px';
            stageEl.appendChild(paw);
            setTimeout(function () {
                if (paw.parentNode) paw.parentNode.removeChild(paw);
            }, 3650);
        }
    
        function spawnPosterScratchMarks(cardRect) {
            if (!stageEl || !cardRect) return;
            var fx = document.createElement('div');
            fx.className = 'lp-scratch-fx';
            fx.innerHTML = lpBuildScratchMarksSVG();
            var sx = Math.round(cardRect.right - 88);
            var sy = Math.round(cardRect.bottom - 94);
            fx.style.left = Math.max(12, sx) + 'px';
            fx.style.top = Math.max(60, sy) + 'px';
            stageEl.appendChild(fx);
            setTimeout(function () {
                if (fx.parentNode) fx.parentNode.removeChild(fx);
            }, 4450);
        }
    
        function setState(nextState, durationMs, options) {
            if (!petEl) return;
            var opts = options || {};
            if (currentState) {
                petEl.classList.remove('lp-state-' + currentState);
            }
            petEl.classList.remove('lp-prop-alt');
    
            currentState = nextState;
            petEl.classList.add('lp-state-' + currentState);
    
            var neededMode = (currentState === 'sleep_on_card') ? 'sleep_card' : 'stand';
            if (neededMode !== currentSvgMode) {
                renderCharacterSvg(neededMode);
            }
    
            if (currentState === 'play_prop' && Math.random() > 0.72) {
                petEl.classList.add('lp-prop-alt');
            }
    
            lastStates.push(nextState);
            if (lastStates.length > 3) lastStates.shift();
    
            clearInterval(fxTimer);
            fxTimer = null;
    
            if (currentState === 'sleep' || currentState === 'sleep_on_card') {
                spawnParticle('z');
                fxTimer = setInterval(function () { spawnParticle(Math.random() > 0.5 ? 'Z' : 'z'); }, 1200);
            } else if (currentState === 'happy') {
                spawnParticle('♥');
                fxTimer = setInterval(function () { spawnParticle(Math.random() > 0.5 ? '♥' : '★'); }, 900);
            } else if (currentState === 'dance') {
                spawnParticle('♪');
                fxTimer = setInterval(function () { spawnParticle(Math.random() > 0.5 ? '♪' : '♫'); }, 850);
            } else if (currentState === 'curious') {
                spawnParticle('?');
            } else if (currentState === 'dying') {
                spawnParticle('💔');
                fxTimer = setInterval(function () { spawnParticle('!'); }, 2200);
            } else if (currentState === 'dead') {
                spawnParticle('✦');
            }
    
            if (opts.bubble) {
                showBubble(opts.bubble, opts.bubbleMs || 2800);
            }
    
            if (durationMs && durationMs > 0) {
                scheduleNextDecision(durationMs);
            }
        }
    
        function getVisibleCards() {
            var b = getSafeBounds();
            var cards = document.querySelectorAll('.activity--active .card, .activity--active .card--wide, .card');
            var list = [];
            for (var i = 0; i < cards.length; i++) {
                var r = cards[i].getBoundingClientRect();
                if (r.width > 70 && r.height > 70 && r.top >= b.headH - 10 && r.bottom <= b.viewportH - 8 && r.left >= 0 && r.right <= b.viewportW) {
                    list.push(cards[i]);
                }
            }
            return list;
        }
    
        /* Special Cat Action 1: Hop onto the TOP edge of a movie poster and sleep with tail dangling! */
        function sleepOnPoster(specificCard) {
            var cards = specificCard ? [specificCard] : getVisibleCards();
            if (cards.length === 0) {
                setState('sleep', 6000);
                return false;
            }
            var card = cards[Math.floor(Math.random() * cards.length)];
            var rect = card.getBoundingClientRect();
            var b = getSafeBounds();
            var tx = Math.max(b.minX, Math.min(b.maxX, rect.left + rect.width * 0.48 - b.boxW * 0.5));
            /* Sit right on top border of the poster card so hanging tail drapes cleanly over top edge */
            var ty = Math.max(b.headH - 18, rect.top - Math.round(b.boxH * 0.56));
    
            walkTo(tx, ty, function () {
                direction = 'left';
                applyTransform();
                setState('sleep_on_card', 7500 + Math.random() * 4500);
            });
            return true;
        }
    
        /* Special Cat Action 2: Walk to a movie poster and playfully scratch its corner! */
        function scratchPoster(specificCard) {
            var cards = specificCard ? [specificCard] : getVisibleCards();
            if (cards.length === 0) return false;
            var card = cards[Math.floor(Math.random() * cards.length)];
            var rect = card.getBoundingClientRect();
            var b = getSafeBounds();
            var tx = Math.max(b.minX, Math.min(b.maxX, rect.right - Math.round(b.boxW * 0.72)));
            var ty = Math.max(b.headH, Math.min(b.maxY, rect.bottom - Math.round(b.boxH * 0.76)));
    
            walkTo(tx, ty, function () {
                direction = 'left';
                applyTransform();
                spawnPosterScratchMarks(card.getBoundingClientRect());
                var st = progression.getState();
                st.stats.scratchesMade = (st.stats.scratchesMade || 0) + 1;
                progression.saveState();
                var phrase = LP_THOUGHTS_SCRATCH[Math.floor(Math.random() * LP_THOUGHTS_SCRATCH.length)];
                setState('scratch_poster', 2700, { bubble: phrase, bubbleMs: 2800 });
            });
            return true;
        }
    
        function evaluateHealthBehavior() {
            var health = progression.getHealth();
            if (health.status !== lastRenderedHealth) {
                renderCharacterSvg();
            }
            if (health.status === 'dead') {
                stopWalkLoop();
                if (currentState !== 'dead') {
                    setState('dead', 9000, { bubble: 'Котёнок ослаб без фильмов... Включите фильм!', bubbleMs: 4200 });
                }
                return true;
            }
            if (health.status === 'dying') {
                stopWalkLoop();
                var msg = LP_THOUGHTS_DYING[Math.floor(Math.random() * LP_THOUGHTS_DYING.length)];
                setState('dying', 6500, { bubble: msg, bubbleMs: 3600 });
                return true;
            }
            return false;
        }
    
        function pickNextAutonomousState() {
            if (evaluateHealthBehavior()) return;
    
            var settings = progression.getSettings();
            var health = progression.getHealth();
            if (!settings.randomActions) {
                setState('sit', 6000);
                return;
            }
    
            /* Lonely cat (2-3 days idle) is more subdued */
            if (health.status === 'lonely' && Math.random() < 0.55) {
                setState(Math.random() < 0.5 ? 'sit' : 'sleep', 5500, {
                    bubble: Math.random() < 0.5 ? 'Скучаю... посмотрим фильм?' : null
                });
                return;
            }
    
            var roll = Math.random();
            if (settings.posterInteract && currentState !== 'walk') {
                /* 16% chance: sleep on top edge of a movie poster (exact photo pose!) */
                if (roll < 0.16 && lastStates.indexOf('sleep_on_card') === -1) {
                    if (sleepOnPoster(null)) return;
                }
                /* 16% chance: scratch a movie poster! */
                if (roll >= 0.16 && roll < 0.32 && lastStates.indexOf('scratch_poster') === -1) {
                    if (scratchPoster(null)) return;
                }
                /* 18% chance: walk beside a poster and look at it */
                if (roll >= 0.32 && roll < 0.50) {
                    var cardSpot = findSafePosterSpot(null);
                    if (cardSpot) {
                        walkTo(cardSpot.x, cardSpot.y, function () {
                            direction = cardSpot.lookDir;
                            applyTransform();
                            var msg = (cardSpot.title && Math.random() < 0.5)
                                ? ('Смотрю «' + cardSpot.title.slice(0, 20) + '»')
                                : null;
                            setState(Math.random() < 0.5 ? 'curious' : 'peek', 3600 + Math.random() * 2400, { bubble: msg });
                        });
                        return;
                    }
                }
            }
    
            /* Patrol bottom safe corridor leaving pixel paw prints */
            if (roll >= 0.50 && roll < 0.66 && currentState !== 'walk') {
                var b = getSafeBounds();
                var nx = b.minX + Math.random() * (b.maxX - b.minX);
                var ny = b.maxY - Math.random() * Math.min(36, b.maxY - b.headH);
                walkTo(nx, ny, function () {
                    setState('look_around', 2600 + Math.random() * 2000);
                });
                return;
            }
    
            /* Expressive idle state without back-to-back repetition */
            var pool = [];
            for (var i = 0; i < LP_IDLE_STATES.length; i++) {
                var st = LP_IDLE_STATES[i];
                if (st === 'walk') continue;
                if (lastStates.indexOf(st) === -1) pool.push(st);
            }
            if (pool.length === 0) pool = ['sit', 'play_prop', 'look_around'];
            var chosen = pool[Math.floor(Math.random() * pool.length)];
    
            var dur = 3200 + Math.random() * 3200;
            if (chosen === 'sleep') dur = 6000 + Math.random() * 3500;
            if (chosen === 'play_prop') dur = 4200 + Math.random() * 2400;
    
            var bubble = null;
            if (chosen === 'watch_user' && Math.random() < 0.45) {
                bubble = LP_THOUGHTS_IDLE[Math.floor(Math.random() * LP_THOUGHTS_IDLE.length)];
            }
            setState(chosen, dur, { bubble: bubble });
        }
    
        function scheduleNextDecision(delayMs) {
            clearTimeout(stateTimer);
            stateTimer = setTimeout(function () {
                if (!isVisible || isPaused) return;
                pickNextAutonomousState();
            }, delayMs);
        }
    
        function walkTo(tx, ty, onArrive) {
            var clamped = clampPosition(tx, ty);
            targetX = clamped.x;
            targetY = clamped.y;
    
            var dx = targetX - x;
            if (Math.abs(dx) > 4) {
                direction = dx >= 0 ? 'right' : 'left';
            }
            applyTransform();
            setState('walk', 0);
    
            stopWalkLoop();
            lastFrameTs = Date.now();
            pawDistAccum = 0;
    
            function step() {
                if (!isVisible || isPaused || currentState !== 'walk') {
                    rafId = null;
                    return;
                }
                var now = Date.now();
                var dt = Math.min(0.08, (now - lastFrameTs) / 1000);
                lastFrameTs = now;
    
                var remX = targetX - x;
                var remY = targetY - y;
                var dist = Math.sqrt(remX * remX + remY * remY);
                var stepDist = getSpeedPxPerSec() * dt;
    
                if (dist <= stepDist + 1.5) {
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
                if (pawDistAccum >= 42) {
                    pawDistAccum = 0;
                    spawnPawPrint();
                }
                applyTransform();
                rafId = requestAnimationFrame(step);
            }
    
            rafId = requestAnimationFrame(step);
        }
    
        function stopWalkLoop() {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }
    
        function findSafePosterSpot(specificCardEl) {
            var b = getSafeBounds();
            var card = specificCardEl;
            if (!card) {
                var cards = getVisibleCards();
                if (cards.length === 0) return null;
                card = cards[Math.floor(Math.random() * cards.length)];
            }
            var rect = card.getBoundingClientRect();
            if (!rect || rect.width < 40 || rect.height < 40) return null;
    
            var titleEl = card.querySelector('.card__title');
            var title = titleEl ? (titleEl.textContent || '').trim() : '';
    
            /* Safe bottom edge beside card corner (like bottom-right cat in photo) */
            var tx = Math.max(b.minX, Math.min(b.maxX, rect.right - Math.round(b.boxW * 0.72)));
            var ty = Math.max(b.headH, Math.min(b.maxY, rect.bottom - Math.round(b.boxH * 0.78)));
            return {
                x: tx,
                y: ty,
                lookDir: (rect.left > b.viewportW * 0.5) ? 'left' : 'right',
                title: title
            };
        }
    
        function reactToFocusedElement(el) {
            if (!isVisible || isPaused) return;
            if (!progression.getSettings().posterInteract) return;
            var health = progression.getHealth();
            if (health.status === 'dying' || health.status === 'dead') return;
            if (!el || !el.closest) return;
    
            var card = el.classList.contains('card') ? el : el.closest('.card');
            if (!card) return;
    
            var now = Date.now();
            if (now - lastFocusReactionAt < 2800) return;
            lastFocusReactionAt = now;
    
            var spot = findSafePosterSpot(card);
            if (!spot) return;
    
            if (Math.random() < 0.22) {
                scratchPoster(card);
                return;
            }
    
            walkTo(spot.x, spot.y, function () {
                direction = spot.lookDir;
                applyTransform();
                var phrase = LP_THOUGHTS_CARD[Math.floor(Math.random() * LP_THOUGHTS_CARD.length)];
                setState(Math.random() < 0.5 ? 'curious' : 'peek', 3600, {
                    bubble: Math.random() < 0.45 ? phrase : null
                });
            });
        }
    
        function celebrate(message) {
            if (!isVisible) return;
            stopWalkLoop();
            renderCharacterSvg('stand');
            applyTransform();
            setState('happy', 4800, {
                bubble: message || 'Мурр! Отличный просмотр!',
                bubbleMs: 4200
            });
        }
    
        function petInteraction() {
            var health = progression.getHealth();
            if (health.status === 'dead') {
                showBubble('Включите фильм или серию, чтобы оживить котика!', 3400);
                return;
            }
            if (health.status === 'dying') {
                showBubble('Мяу... мне нужен хоть один просмотр фильма...', 3400);
                return;
            }
            stopWalkLoop();
            var states = ['happy', 'jump', 'dance', 'play_prop'];
            var st = states[Math.floor(Math.random() * states.length)];
            setState(st, 3400, { bubble: 'Мурр-мяу! ♥' });
        }
    
        function refreshAppearance() {
            renderCharacterSvg();
            applyTransform();
        }
    
        function applySettings() {
            var clamped = clampPosition(x, y);
            x = clamped.x;
            y = clamped.y;
            renderCharacterSvg();
            applyTransform();
            evaluateVisibility();
        }
    
        function isMainActivityActive() {
            try {
                if (window.Lampa && Lampa.Activity && typeof Lampa.Activity.active === 'function') {
                    var act = Lampa.Activity.active();
                    if (!act) return false;
                    return act.component === 'main';
                }
            } catch (e) {}
            return true;
        }
    
        function evaluateVisibility() {
            var s = progression.getSettings();
            var shouldShow = Boolean(s.enabled && !s.tempHidden && !isPlayerActive && isMainActivityActive());
            isVisible = shouldShow;
            if (!stageEl) return;
            if (shouldShow) {
                stageEl.classList.remove('lp-hidden');
                if (!document.hidden && !isPaused) {
                    stageEl.classList.remove('lp-paused');
                    if (!stateTimer && currentState !== 'walk') {
                        scheduleNextDecision(1800);
                    }
                }
            } else {
                stageEl.classList.add('lp-hidden');
                stopWalkLoop();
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
                stopWalkLoop();
                clearTimeout(stateTimer);
                stateTimer = null;
            } else if (isVisible) {
                stageEl.classList.remove('lp-paused');
                scheduleNextDecision(1600);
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
            petEl.setAttribute('role', 'button');
            petEl.setAttribute('aria-label', 'Lampa Pet');
    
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
            x = Math.max(b.minX, b.maxX - 36);
            y = b.maxY;
            applyTransform();
    
            petEl.addEventListener('click', function (ev) {
                ev.stopPropagation();
                if (typeof onOpenPanel === 'function') onOpenPanel();
            });
    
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
            }
    
            /* Periodically refresh health status (every 5 min) */
            healthCheckTimer = setInterval(function () {
                if (isVisible && !isPaused) evaluateHealthBehavior();
            }, 300000);
    
            evaluateVisibility();
            if (!evaluateHealthBehavior()) {
                setState('wave', 2600, { bubble: 'Мяу! Я ' + progression.getState().name });
            }
        }
    
        return {
            mount: mount,
            refreshAppearance: refreshAppearance,
            applySettings: applySettings,
            evaluateVisibility: evaluateVisibility,
            evaluateHealthBehavior: evaluateHealthBehavior,
            setPaused: setPaused,
            setPlayerActive: setPlayerActive,
            celebrate: celebrate,
            petInteraction: petInteraction,
            scratchPoster: scratchPoster,
            sleepOnPoster: sleepOnPoster,
            showBubble: showBubble,
            getStatusLabel: function () {
                return LP_STATUS_LABELS[currentState] || 'На главной странице';
            },
            getCurrentState: function () { return currentState; },
            getPosition: function () { return { x: x, y: y }; },
            getEffectiveScale: getEffectiveScale
        };
    }
    


    /* ==================== ui-panel.js ==================== */

    /* ==========================================================================
       LAMPA PET v1.1.0 — Compact Panel with Growth Stage, 3-Day Health Bar,
       Cat Interactions (Scratch Poster / Sleep on Card) & TV D-Pad Support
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
            setTimeout(function () {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 400);
        }, 4600);
    }
    
    function lpCreateUIPanel(progression, behavior) {
        var backdropEl = null;
        var panelEl = null;
        var isOpen = false;
        var activeTab = 'overview';
        var activeWardrobeCat = 'hat';
        var confirmResetPending = false;
        var previousController = 'content';
        var focusIndex = 0;
        var focusableNodes = [];
    
        function getTabList() {
            return [
                { id: 'overview',     label: 'Питомец' },
                { id: 'wardrobe',     label: 'Гардероб' },
                { id: 'achievements', label: 'Награды' },
                { id: 'stats',        label: 'Статистика' },
                { id: 'settings',     label: 'Настройки' }
            ];
        }
    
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
    
        function renderHeaderHtml() {
            var st = progression.getState();
            var growth = progression.getGrowth();
            var health = progression.getHealth();
            var nextXp = lpXpForNextLevel(st.level);
            var pct = Math.min(100, Math.round((st.xp / nextXp) * 100));
            var hpCls = 'lp-hp-bar-fill' + (health.hp <= 35 ? ' lp-hp-crit' : (health.hp < 85 ? ' lp-hp-warn' : ''));
    
            return '' +
                '<div class="lp-panel-header">' +
                    '<div class="lp-panel-avatar">' + lpBuildPetSVG(st.equipped, 'stand', health.status) + '</div>' +
                    '<div class="lp-panel-meta">' +
                        '<div class="lp-panel-title-row">' +
                            '<div class="lp-panel-name">' + lpEscapeHtml(st.name) + '</div>' +
                            '<div class="lp-lvl-pill">Ур. ' + st.level + '</div>' +
                            '<div class="lp-stage-pill">' + lpEscapeHtml(growth.label) + '</div>' +
                        '</div>' +
                        '<div class="lp-panel-status">' + lpEscapeHtml(behavior.getStatusLabel()) + '</div>' +
                        '<div class="lp-xp-bar-wrap"><div class="lp-xp-bar-fill" style="width:' + pct + '%"></div></div>' +
                        '<div class="lp-xp-label">' +
                            '<span>Опыт: ' + st.xp + ' / ' + nextXp + ' XP</span>' +
                            '<span>' + (growth.isMax ? 'Макс. размер!' : ('Рост через ' + growth.nextGrowthIn + ' просм.')) + '</span>' +
                        '</div>' +
                        '<div class="lp-xp-bar-wrap"><div class="' + hpCls + '" style="width:' + health.hp + '%"></div></div>' +
                        '<div class="lp-xp-label">' +
                            '<span>Здоровье: ' + health.hp + '%</span>' +
                            '<span>' + lpEscapeHtml(health.label) + '</span>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }
    
        function renderTabsHtml() {
            var tabs = getTabList();
            var html = '<div class="lp-panel-tabs">';
            for (var i = 0; i < tabs.length; i++) {
                var t = tabs[i];
                var cls = 'lp-tab-btn lp-focusable' + (activeTab === t.id ? ' lp-active' : '');
                html += '<div class="' + cls + '" data-lp-action="tab" data-lp-val="' + t.id + '">' + lpEscapeHtml(t.label) + '</div>';
            }
            html += '</div>';
            return html;
        }
    
        function renderOverviewHtml() {
            var st = progression.getState();
            var set = progression.getSettings();
            var unlockedCount = lpCountUnlockedItems(st);
            var totalItems = LP_WARDROBE_CATALOG.length;
    
            return '' +
                '<div class="lp-btn-grid">' +
                    '<div class="lp-action-btn lp-focusable" data-lp-action="pet"><span>Погладить кота</span><span>♥</span></div>' +
                    '<div class="lp-action-btn lp-focusable" data-lp-action="scratch"><span>Поцарапать постер</span><span>🐾</span></div>' +
                    '<div class="lp-action-btn lp-focusable" data-lp-action="sleep_card"><span>Поспать на постере</span><span>Zzz</span></div>' +
                    '<div class="lp-action-btn lp-focusable" data-lp-action="tab" data-lp-val="wardrobe"><span>Гардероб</span><span>' + unlockedCount + '/' + totalItems + '</span></div>' +
                    '<div class="lp-action-btn lp-focusable" data-lp-action="tab" data-lp-val="achievements"><span>Достижения</span><span>' + st.achievements.length + '/' + LP_ACHIEVEMENTS.length + '</span></div>' +
                    '<div class="lp-action-btn lp-focusable" data-lp-action="toggle_temp_hide"><span>' + (set.tempHidden ? 'Вернуть питомца' : 'Скрыть временно') + '</span><span>' + (set.tempHidden ? '👁' : '✕') + '</span></div>' +
                '</div>' +
                '<div class="lp-section-title">Рост и здоровье котика</div>' +
                '<div class="lp-history-row"><span>Рост размера</span><span class="lp-history-xp">Каждые 3 просмотра</span></div>' +
                '<div class="lp-history-row"><span>Макс. размер (как на фото)</span><span class="lp-history-xp">На 15 просмотрах</span></div>' +
                '<div class="lp-history-row"><span>Без просмотров 3 дня</span><span class="lp-history-xp" style="color:#ff6b81">Начинает умирать</span></div>' +
                '<div class="lp-history-row"><span>Спасение / оживление</span><span class="lp-history-xp">Посмотрите фильм</span></div>';
        }
    
        function renderWardrobeHtml() {
            var st = progression.getState();
            var html = '<div class="lp-cat-pills">';
            for (var c = 0; c < LP_WARDROBE_CATEGORIES.length; c++) {
                var cat = LP_WARDROBE_CATEGORIES[c];
                var activeCls = activeWardrobeCat === cat.id ? ' lp-active' : '';
                html += '<div class="lp-cat-pill lp-focusable' + activeCls + '" data-lp-action="wardrobe_cat" data-lp-val="' + cat.id + '">' + lpEscapeHtml(cat.title) + '</div>';
            }
            html += '</div><div class="lp-item-list">';
    
            for (var i = 0; i < LP_WARDROBE_CATALOG.length; i++) {
                var item = LP_WARDROBE_CATALOG[i];
                if (item.category !== activeWardrobeCat) continue;
                var unlocked = lpIsItemUnlocked(item, st);
                var equipped = st.equipped[item.category] === item.id;
                var cardCls = 'lp-item-card lp-focusable' + (equipped ? ' lp-equipped' : '') + (!unlocked ? ' lp-locked' : '');
                var tagText = !unlocked ? 'Закрыто' : (equipped ? 'Надето' : 'Надеть');
                var subText = unlocked ? item.rarity : item.unlockText;
    
                html += '' +
                    '<div class="' + cardCls + '" data-lp-action="equip" data-lp-val="' + item.id + '">' +
                        '<div class="lp-item-info">' +
                            '<div class="lp-item-name">' + lpEscapeHtml(item.name) + '</div>' +
                            '<div class="lp-item-sub">' + lpEscapeHtml(subText) + '</div>' +
                        '</div>' +
                        '<div class="lp-item-tag">' + lpEscapeHtml(tagText) + '</div>' +
                    '</div>';
            }
            html += '</div>';
            return html;
        }
    
        function renderAchievementsHtml() {
            var st = progression.getState();
            var html = '<div class="lp-item-list">';
            for (var i = 0; i < LP_ACHIEVEMENTS.length; i++) {
                var ach = LP_ACHIEVEMENTS[i];
                var done = st.achievements.indexOf(ach.id) !== -1;
                var cls = 'lp-item-card lp-focusable' + (done ? ' lp-equipped' : ' lp-locked');
                var rewardText = done ? 'Получено' : ('+' + ach.xpReward + ' XP');
                html += '' +
                    '<div class="' + cls + '" data-lp-action="noop">' +
                        '<div class="lp-item-info">' +
                            '<div class="lp-item-name">' + lpEscapeHtml(ach.title) + '</div>' +
                            '<div class="lp-item-sub">' + lpEscapeHtml(ach.desc) + '</div>' +
                        '</div>' +
                        '<div class="lp-item-tag">' + lpEscapeHtml(rewardText) + '</div>' +
                    '</div>';
            }
            html += '</div>';
            return html;
        }
    
        function renderStatsHtml() {
            var st = progression.getState();
            var growth = progression.getGrowth();
            var html = '' +
                '<div class="lp-stats-grid">' +
                    '<div class="lp-stat-box"><div class="lp-stat-val">' + st.stats.moviesCompleted + '</div><div class="lp-stat-lbl">Фильмов завершено</div></div>' +
                    '<div class="lp-stat-box"><div class="lp-stat-val">' + st.stats.episodesCompleted + '</div><div class="lp-stat-lbl">Серий завершено</div></div>' +
                    '<div class="lp-stat-box"><div class="lp-stat-val">' + growth.stage + ' / ' + growth.maxStage + '</div><div class="lp-stat-lbl">Стадия роста (' + Math.round(growth.scale * 100) + '%)</div></div>' +
                    '<div class="lp-stat-box"><div class="lp-stat-val">' + lpEscapeHtml(lpFormatDuration(st.stats.totalWatchSeconds)) + '</div><div class="lp-stat-lbl">Реального просмотра</div></div>' +
                '</div>' +
                '<div class="lp-section-title">История наград</div>';
    
            if (!st.history || st.history.length === 0) {
                html += '<div class="lp-history-row"><span>Пока нет записей — начните смотреть фильм или сериал!</span></div>';
            } else {
                var limit = Math.min(st.history.length, 10);
                for (var i = 0; i < limit; i++) {
                    var h = st.history[i];
                    html += '<div class="lp-history-row"><span>' + lpEscapeHtml(h.label) + '</span><span class="lp-history-xp">+' + h.xp + ' XP</span></div>';
                }
            }
            return html;
        }
    
        function renderSettingsHtml() {
            var set = progression.getSettings();
            return '' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="set_enabled"><span>Питомец на главной</span><span class="lp-setting-val">' + (set.enabled ? 'Вкл' : 'Выкл') + '</span></div>' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="set_size"><span>Размер питомца</span><span class="lp-setting-val">' + sizeLabel(set.size) + '</span></div>' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="set_speed"><span>Скорость передвижения</span><span class="lp-setting-val">' + speedLabel(set.speed) + '</span></div>' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="set_poster"><span>Взаимодействие с постерами</span><span class="lp-setting-val">' + (set.posterInteract ? 'Вкл' : 'Выкл') + '</span></div>' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="set_random"><span>Случайные действия</span><span class="lp-setting-val">' + (set.randomActions ? 'Вкл' : 'Выкл') + '</span></div>' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="set_health"><span>Ослабление без фильмов (3 дня)</span><span class="lp-setting-val">' + (set.healthMode ? 'Вкл' : 'Выкл') + '</span></div>' +
                '<div class="lp-setting-row lp-focusable" data-lp-action="toggle_temp_hide"><span>Временно скрыть</span><span class="lp-setting-val">' + (set.tempHidden ? 'Скрыт' : 'Показан') + '</span></div>' +
                '<div class="lp-section-title">Управление данными</div>' +
                '<div class="lp-action-btn lp-danger lp-focusable" data-lp-action="reset_progress">' +
                    '<span>' + (confirmResetPending ? 'Нажмите ещё раз для подтверждения сброса' : 'Сбросить прогресс питомца') + '</span>' +
                    '<span>' + (confirmResetPending ? 'Подтвердить!' : '↺') + '</span>' +
                '</div>';
        }
    
        function renderPanel() {
            if (!panelEl) return;
            var bodyHtml = '';
            if (activeTab === 'wardrobe') bodyHtml = renderWardrobeHtml();
            else if (activeTab === 'achievements') bodyHtml = renderAchievementsHtml();
            else if (activeTab === 'stats') bodyHtml = renderStatsHtml();
            else if (activeTab === 'settings') bodyHtml = renderSettingsHtml();
            else bodyHtml = renderOverviewHtml();
    
            panelEl.innerHTML = '' +
                renderHeaderHtml() +
                renderTabsHtml() +
                '<div class="lp-panel-body">' + bodyHtml + '</div>' +
                '<div class="lp-panel-footer">' +
                    '<span>LAMPA PET v1.1.0</span>' +
                    '<span>Назад — закрыть</span>' +
                '</div>';
    
            collectFocusables();
            applyFocus(focusIndex);
        }
    
        function collectFocusables() {
            focusableNodes = [];
            if (!panelEl) return;
            var list = panelEl.querySelectorAll('.lp-focusable');
            for (var i = 0; i < list.length; i++) {
                focusableNodes.push(list[i]);
                (function (idx, node) {
                    node.addEventListener('click', function (ev) {
                        ev.stopPropagation();
                        focusIndex = idx;
                        applyFocus(focusIndex);
                        triggerNode(node);
                    });
                })(i, list[i]);
            }
            if (focusIndex >= focusableNodes.length) {
                focusIndex = Math.max(0, focusableNodes.length - 1);
            }
        }
    
        function applyFocus(idx) {
            if (focusableNodes.length === 0) return;
            focusIndex = Math.max(0, Math.min(focusableNodes.length - 1, idx));
            for (var i = 0; i < focusableNodes.length; i++) {
                if (i === focusIndex) {
                    focusableNodes[i].classList.add('focus');
                    if (typeof focusableNodes[i].scrollIntoView === 'function') {
                        try { focusableNodes[i].scrollIntoView({ block: 'nearest' }); } catch (e) {}
                    }
                } else {
                    focusableNodes[i].classList.remove('focus');
                }
            }
        }
    
        function triggerNode(node) {
            if (!node) return;
            var action = node.getAttribute('data-lp-action');
            var val = node.getAttribute('data-lp-val');
    
            if (action !== 'reset_progress') confirmResetPending = false;
    
            if (action === 'tab' && val) {
                activeTab = val;
                focusIndex = 0;
                renderPanel();
            } else if (action === 'wardrobe_cat' && val) {
                activeWardrobeCat = val;
                renderPanel();
            } else if (action === 'equip' && val) {
                var res = progression.toggleEquip(val);
                if (!res.ok && res.reason === 'locked') {
                    if (window.Lampa && Lampa.Noty && Lampa.Noty.show) {
                        Lampa.Noty.show('Предмет ещё не открыт — продолжайте смотреть фильмы и сериалы!');
                    }
                }
                renderPanel();
            } else if (action === 'pet') {
                behavior.petInteraction();
                renderPanel();
            } else if (action === 'scratch') {
                close();
                behavior.scratchPoster(null);
            } else if (action === 'sleep_card') {
                close();
                behavior.sleepOnPoster(null);
            } else if (action === 'toggle_temp_hide') {
                progression.updateSetting('tempHidden', !progression.getSettings().tempHidden);
                renderPanel();
            } else if (action === 'set_enabled') {
                progression.updateSetting('enabled', !progression.getSettings().enabled);
                renderPanel();
            } else if (action === 'set_size') {
                progression.updateSetting('size', cycleValue(['auto', 'small', 'medium', 'large'], progression.getSettings().size));
                renderPanel();
            } else if (action === 'set_speed') {
                progression.updateSetting('speed', cycleValue(['slow', 'normal', 'fast'], progression.getSettings().speed));
                renderPanel();
            } else if (action === 'set_poster') {
                progression.updateSetting('posterInteract', !progression.getSettings().posterInteract);
                renderPanel();
            } else if (action === 'set_random') {
                progression.updateSetting('randomActions', !progression.getSettings().randomActions);
                renderPanel();
            } else if (action === 'set_health') {
                progression.updateSetting('healthMode', !progression.getSettings().healthMode);
                renderPanel();
            } else if (action === 'reset_progress') {
                if (!confirmResetPending) {
                    confirmResetPending = true;
                    renderPanel();
                } else {
                    confirmResetPending = false;
                    progression.resetProgress();
                    if (window.Lampa && Lampa.Noty && Lampa.Noty.show) {
                        Lampa.Noty.show('Прогресс Lampa Pet сброшен');
                    }
                    renderPanel();
                }
            }
        }
    
        function open(initialTab) {
            if (isOpen) return;
            isOpen = true;
            confirmResetPending = false;
            if (initialTab) activeTab = initialTab;
    
            try {
                if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.enabled === 'function') {
                    var en = Lampa.Controller.enabled();
                    if (en && en.name && en.name !== 'lampa_pet_panel') {
                        previousController = en.name;
                    }
                }
            } catch (e) {}
    
            backdropEl = document.createElement('div');
            backdropEl.className = 'lp-panel-backdrop';
            backdropEl.addEventListener('click', function (ev) {
                if (ev.target === backdropEl) close();
            });
    
            panelEl = document.createElement('div');
            panelEl.className = 'lp-panel';
            backdropEl.appendChild(panelEl);
            document.body.appendChild(backdropEl);
    
            focusIndex = 0;
            renderPanel();
            setTimeout(function () {
                if (backdropEl) backdropEl.classList.add('lp-open');
            }, 16);
    
            if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.add === 'function') {
                Lampa.Controller.add('lampa_pet_panel', {
                    toggle: function () { applyFocus(focusIndex); },
                    up: function () { applyFocus(focusIndex - 1); },
                    down: function () { applyFocus(focusIndex + 1); },
                    left: function () { applyFocus(focusIndex - 1); },
                    right: function () { applyFocus(focusIndex + 1); },
                    enter: function () { triggerNode(focusableNodes[focusIndex]); },
                    back: function () { close(); }
                });
                Lampa.Controller.toggle('lampa_pet_panel');
            }
        }
    
        function close() {
            if (!isOpen) return;
            isOpen = false;
            confirmResetPending = false;
            if (backdropEl) {
                var toRemove = backdropEl;
                toRemove.classList.remove('lp-open');
                setTimeout(function () {
                    if (toRemove.parentNode) toRemove.parentNode.removeChild(toRemove);
                }, 220);
            }
            backdropEl = null;
            panelEl = null;
            focusableNodes = [];
    
            try {
                if (window.Lampa && Lampa.Controller && typeof Lampa.Controller.toggle === 'function') {
                    Lampa.Controller.toggle(previousController || 'content');
                }
            } catch (e) {}
        }
    
        return {
            open: open,
            close: close,
            isOpen: function () { return isOpen; },
            refresh: function () { if (isOpen) renderPanel(); }
        };
    }
    


    /* ==================== main.js ==================== */

    /* ==========================================================================
       LAMPA PET v1.1.0 — Main Entry Point & Native Lampa Integration
       ========================================================================== */
    
    var LP_VERSION = '1.1.0';
    
    function lpInjectStyles(cssText) {
        if (document.getElementById('lampa-pet-styles')) return;
        var style = document.createElement('style');
        style.id = 'lampa-pet-styles';
        style.type = 'text/css';
        style.appendChild(document.createTextNode(cssText));
        document.head.appendChild(style);
    }
    
    function lpRegisterSettingsApi(progression) {
        if (!window.Lampa || !Lampa.SettingsApi || typeof Lampa.SettingsApi.addComponent !== 'function') {
            return;
        }
    
        try {
            Lampa.SettingsApi.addComponent({
                component: 'lampa_pet',
                name: 'Lampa Pet',
                icon: lpBuildHeadIconSVG()
            });
    
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_enabled', type: 'trigger', default: progression.getSettings().enabled },
                field: { name: 'Включить питомца', description: 'Отображать пиксельного кота на главной странице Lampa' },
                onChange: function (val) { progression.updateSetting('enabled', Boolean(val)); }
            });
    
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: {
                    name: 'lp_size',
                    type: 'select',
                    values: {
                        auto: 'Авто (рост каждые 3 просмотра)',
                        small: 'Маленький',
                        medium: 'Средний',
                        large: 'Макс. (как на фото)'
                    },
                    default: progression.getSettings().size
                },
                field: { name: 'Размер питомца', description: 'По умолчанию котёнок маленький и растёт каждые 3 просмотра до максимума' },
                onChange: function (val) { progression.updateSetting('size', val); }
            });
    
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: {
                    name: 'lp_speed',
                    type: 'select',
                    values: { slow: 'Спокойная', normal: 'Обычная', fast: 'Бодрая' },
                    default: progression.getSettings().speed
                },
                field: { name: 'Скорость передвижения', description: 'Как быстро котик ходит по главной странице' },
                onChange: function (val) { progression.updateSetting('speed', val); }
            });
    
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_poster_interact', type: 'trigger', default: progression.getSettings().posterInteract },
                field: { name: 'Взаимодействие с постерами', description: 'Царапает постеры, спит на верхнем краю карточек, реагирует на пульт' },
                onChange: function (val) { progression.updateSetting('posterInteract', Boolean(val)); }
            });
    
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_random_actions', type: 'trigger', default: progression.getSettings().randomActions },
                field: { name: 'Случайные действия', description: 'Автономные прогулки со следами лапок, игра с клубком, сон' },
                onChange: function (val) { progression.updateSetting('randomActions', Boolean(val)); }
            });
    
            Lampa.SettingsApi.addParam({
                component: 'lampa_pet',
                param: { name: 'lp_health_mode', type: 'trigger', default: progression.getSettings().healthMode },
                field: { name: 'Ослабление без фильмов (3 дня)', description: 'Если не смотреть фильмы более 3 дней, котёнок начинает умирать (оживает после просмотра)' },
                onChange: function (val) { progression.updateSetting('healthMode', Boolean(val)); }
            });
        } catch (e) {}
    }
    
    function lpRegisterHeadIcon(onOpen) {
        try {
            if (window.Lampa && Lampa.Head && typeof Lampa.Head.addIcon === 'function') {
                Lampa.Head.addIcon(lpBuildHeadIconSVG(), function () {
                    onOpen();
                });
            }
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
                    description: 'Пиксельный кот-компаньон на главной странице Lampa: растёт каждые 3 просмотра, царапает постеры, спит на карточках и скучает без кино.',
                    component: 'lampa_pet'
                };
                if (Array.isArray(Lampa.Manifest.plugins)) {
                    Lampa.Manifest.plugins.push(manifest);
                } else if (!Lampa.Manifest.plugins) {
                    Lampa.Manifest.plugins = manifest;
                }
            }
        } catch (e) {}
    
        var behavior = null;
        var panel = null;
    
        var progression = lpCreateProgressionManager({
            onProgress: function (res) {
                if (behavior) behavior.refreshAppearance();
                if (res.grewUp && res.growth) {
                    lpShowLevelUpToast('Котёнок подрос!', res.growth.label + ' (' + Math.round(res.growth.scale * 100) + '% размера)', '🐾');
                    if (behavior) behavior.celebrate('Я подрос! ' + res.growth.label + '!');
                } else if (res.leveledUp) {
                    var itemHint = (res.unlockedItems && res.unlockedItems.length > 0)
                        ? ('Открыто: ' + res.unlockedItems[0].name)
                        : 'Новый уровень компаньона!';
                    lpShowLevelUpToast('Уровень ' + res.newLevel + '!', itemHint, '★ ' + res.newLevel);
                    if (behavior) behavior.celebrate('Мурр! Уровень ' + res.newLevel + '!');
                } else if (res.unlockedAchievements && res.unlockedAchievements.length > 0) {
                    var ach = res.unlockedAchievements[0];
                    lpShowLevelUpToast('Достижение: ' + ach.title, ach.desc, '🏆');
                }
                if (panel) panel.refresh();
            },
            onRevive: function () {
                lpShowLevelUpToast('Котик спасён!', 'Спасибо за просмотр — здоровье восстановлено на 100%!', '♥');
                if (behavior) {
                    behavior.refreshAppearance();
                    behavior.celebrate('Мурр! Я снова полон сил!');
                }
                if (panel) panel.refresh();
            },
            onAppearanceChange: function () {
                if (behavior) behavior.refreshAppearance();
            },
            onSettingsChange: function () {
                if (behavior) behavior.applySettings();
            },
            onReset: function () {
                if (behavior) {
                    behavior.refreshAppearance();
                    behavior.showBubble('Снова маленький котёнок!', 2500);
                }
            }
        });
    
        behavior = lpCreateBehaviorEngine(progression, function () {
            if (panel) panel.open('overview');
        });
    
        panel = lpCreateUIPanel(progression, behavior);
    
        var tracker = lpCreateWatchTracker(progression, {
            onPlayerState: function (isPlaying) {
                behavior.setPlayerActive(isPlaying);
            }
        });
    
        behavior.mount();
        tracker.attachListeners();
        lpRegisterSettingsApi(progression);
        lpRegisterHeadIcon(function () {
            panel.open('overview');
        });
    
        if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
            Lampa.Listener.follow('activity', function (e) {
                if (!e) return;
                if (e.type === 'start' || e.type === 'active' || e.type === 'backward' || e.type === 'destroy') {
                    setTimeout(function () {
                        behavior.evaluateVisibility();
                        var act = (Lampa.Activity && typeof Lampa.Activity.active === 'function') ? Lampa.Activity.active() : null;
                        if (act && act.component === 'main') {
                            var cel = tracker.consumePendingCelebration();
                            if (cel) {
                                behavior.celebrate('С возвращением! Отличный просмотр!');
                            } else {
                                behavior.evaluateHealthBehavior();
                            }
                        }
                    }, 120);
                }
            });
        }
    
        window.LampaPet = {
            version: LP_VERSION,
            openPanel: function (tab) { panel.open(tab); },
            closePanel: function () { panel.close(); },
            getState: function () { return progression.getState(); },
            getSettings: function () { return progression.getSettings(); },
            getGrowth: function () { return progression.getGrowth(); },
            getHealth: function () { return progression.getHealth(); },
            scratchPoster: function () { return behavior.scratchPoster(null); },
            sleepOnPoster: function () { return behavior.sleepOnPoster(null); },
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
                behavior: behavior,
                panel: panel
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
