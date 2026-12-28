# RayNeo overnight build — progress
- [x] Shell + settings (SBS/mono, depth, eye-swap, pause)
- [x] RETURN complete (5 levels, lives, combo, landing ring, wide-paddle power)
- [x] Runner complete (3 lanes, swipe/arrows, trains/barriers/signs, coins, speed ramp)
- [x] Bot/unit tests 41/41 (node tests.mjs); runner bot avg 301m
- [x] Hosted https://lucadraimondi.github.io/rayneo-games/ verified 200; README setup
Limits: no headless browser here for screenshots; depth comfort needs King's glasses — depth slider/flat/eye-swap cover it.
Real team consult done Dec 28: Claude chat 48c40f60, Gemini 31d92906. Claude runner leads depth RETURN; Gemma RETURN flat leads. King asleep, delegated: keep both SBS+flat fallback, refine controls/tests overnight per cron.
- Refinement (subagent, Dec 28 ~03:00 CST): swipe threshold 34→26px, chain lockout removed (anchor resets, double-swipe = two lanes), 150ms jump buffer, relative paddle gain 1.35x, Calibrate screen (fused-cross check), amber DUCK-sign border, depth/SBS/eye-swap persist across reloads. Tests 48/48 incl. swipe classifier, jump buffer, 5000-chunk solvability, RETURN 5-min soak.
- Refinement 03:40 CST run: duck .55→.8s (early swipe no longer expires), RETURN launch .46→.58 cap .92 (round trip ~3s), extra spawn gap after trains, optional sound (off default, persisted), keyboard [ ] depth / F flat, QR qr.png (verified visually) in README. Tests 51/51; runner bot avg 324→463m. Pushed e58255e; live app.js+qr.png verified 200 with new code. Offline zip refreshed.
- Refinement 04:25 CST run: fixed rapid separate swipes triggering double-tap pause (pause now two quick taps only, moved touches excluded), second touches ignored, held Space/key repeat no longer toggles/spams, buttons blur so Space can't re-trigger, stuck RETURN ball tracks paddle for keyboard launch, runner crash guard 800ms before restart input, hi-scores sync on menu/Esc, portrait auto-pause, audio resume on iOS. Tests 58/58 incl. draw smoke (all screens SBS/flat/paused) + button-id check.
  Pushed 99645d4; live app.js verified with new code; offline zip refreshed.
- Refinement 05:10 CST run: fixed paused-state traps (Esc/Menu/Calibrate while paused left menu frozen un-tappable; backgrounding on menu paused it; keyboard moves ignored while paused), offline service worker (stale-while-revalidate, airport no-signal after first load), favicon, fixed a commented-out crash-guard test that passed vacuously. Tests 61/61.
