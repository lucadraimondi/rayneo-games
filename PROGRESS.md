# RayNeo overnight build — progress
- [x] Shell + settings (SBS/mono, depth, eye-swap, pause)
- [x] RETURN complete (5 levels, lives, combo, landing ring, wide-paddle power)
- [x] Runner complete (3 lanes, swipe/arrows, trains/barriers/signs, coins, speed ramp)
- [x] Bot/unit tests 41/41 (node tests.mjs); runner bot avg 301m
- [x] Hosted https://lucadraimondi.github.io/rayneo-games/ verified 200; README setup
Limits: no headless browser here for screenshots; depth comfort needs King's glasses — depth slider/flat/eye-swap cover it.
Real team consult done Dec 28: Claude chat 48c40f60, Gemini 31d92906. Claude runner leads depth RETURN; Gemma RETURN flat leads. King asleep, delegated: keep both SBS+flat fallback, refine controls/tests overnight per cron.
- Refinement (subagent, Dec 28 ~03:00 CST): swipe threshold 34→26px, chain lockout removed (anchor resets, double-swipe = two lanes), 150ms jump buffer, relative paddle gain 1.35x, Calibrate screen (fused-cross check), amber DUCK-sign border, depth/SBS/eye-swap persist across reloads. Tests 48/48 incl. swipe classifier, jump buffer, 5000-chunk solvability, RETURN 5-min soak.
