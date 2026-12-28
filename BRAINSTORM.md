# RayNeo GT — Project Brainstorm (Dec 28, 2026)

King: GT glasses Christmas gift, iPhone-connected feels limited, no remote — can't click phone while looking in glasses. Wants game/animation/gesture/productivity enhancing glasses. Stereoscopic phone recording = future, noted only.

## Research summary

### What GT actually is
- Wired display glasses, $329, 68g, USB-C DisplayPort Alt Mode, power+video from host. **No battery, camera, compute, voice assistant.**
- Dual 0.6" Micro-OLED 1920×1080/eye, 46° FOV, 49 PPD, 120Hz 2D / 60Hz 3D, up to 1,200 nits Follow, 336 nits Pinned/Steady, 98% DCI-P3, B&O quad speakers, spatial/whisper audio.
- Vision 4000 + Zone 360 onboard 3DoF: **Follow** (centered), **Steady** (stable, subtle give, travel), **Pinned** (fixed angular position, hold button recenter). Rotation only, not room position.
- Buttons: Menu, Volume, Spatial. Volume+Spatial toggles 2D/3D. Virtual screen 136/201/231".
- Native SBS 3D from any source in glasses 3D mode. RayNeo XR iOS app (iPhone 15/16/17, iOS 17.2+): SBS player, AI 2D→3D, spatial photo/video, media import, firmware.
- **SDK: GT not supported.** RayNeo ARDK/OpenXR is X2/X3 Pro standalone glasses; Air Unity SDK stale 2022. No official GT head-pose API. App likely gets **no head pose** on iPhone.
- iPhone: mirrors by default; native app can present different second-screen content (Apple external display). Safari/web = mirror only. Computer: extended monitor, keyboard/mouse solves input, SBS fullscreen easy.
- Community: RayNeo Air IMU over USB HID read on Android/Linux (118-500Hz projects: head mouse, spatial desktop, DeX 3DoF, Pocket XR experimental GT axes). GT protocol may be similar — untested, computer/Android only, not iPhone. Pocket XR / XR-Launcher / ray-neo-fix show spatial desktop + phone trackpad/air-mouse is the proven pattern.
- Gesture inspiration: XREAL Eye camera pinch/gaze; MediaPipe browser hand games (21 landmarks, pinch/point/fist, two-hand) run client-side; phone camera propped facing King can be the sensor GT lacks.

### Core insight
GT is a **display, not a platform**. Build surface = host. Design around low-bandwidth blind input: tap/hold/swipe anywhere, phone motion, voice, AirPods head motion, other people touching phone, phone camera seeing hands/body. Stereo depth + pinned screen + private display are the glasses-native strengths. Avoid precise pointing, small text, aggressive disparity (vergence fatigue), walking (cable).

### Kill-tests before building (30 min)
1. SBS web canvas fullscreen mirrored + glasses 3D mode: comfort, eye order, disparity range.
2. Pinned overscan: does Pinned crop/reveal larger canvas when turning head, or just stabilize same frame?
3. Camera gesture latency with phone propped + cable length.
4. Native second-screen spike if going native (blank phone controller).

## Ranked concepts

### 1. Depth Catch — one-button stereo timing game ★ top pick
Objects fly at you in SBS 3D; judge depth/timing, tap anywhere to catch, hold-release throw/block, swipe dodge lanes. Fake/splitting objects later.
- Tech: web Three.js/canvas SBS, blind touch. Difficulty: low-medium. Wow: high — depth is mechanic.
- Prototype: 1 evening. Risk disparity tuning.

### 2. Hand Shadow / Gesture Orchestra — phone camera sees hands
Phone propped facing King, MediaPipe hands; pinch grab floating orbs, open palm shield, two-hand stretch portal, conduct music / slice notes Beat-Saber-lite in stereo.
- Tech: web MediaPipe + Three.js SBS. Difficulty: medium. Wow: very high, true gesture.
- Risk camera FOV/lighting/latency, cable, Safari performance — test first; computer webcam version easier.

### 3. Blank Trackpad — productivity second screen
Native app: glasses pinned doc/slides/browser/teleprompter, iPhone blank tactile trackpad, haptic detents, two-finger scroll, edge gestures.
- Tech: native iOS external display. Difficulty: medium-high. Wow: utility high, solves King's exact pain.
- Risk iOS implementation, text entry voice/keyboard.

### 4. Phone-as-Tool motion games
Phone is wand/fishing rod/golf club/spray can; glasses show 3D result, CoreMotion trajectory scored, no buttons to find.
- Tech: native preferred, web motion limited. Difficulty: medium. Wow: high.
- Risk drift, fatigue, cable.

### 5. Private-Screen Party Bluff
Wearer sees secret 3D object/word/hand; friends hold phone, tap prompts/vote; wearer answers aloud. Reverse charades, bluff trivia, poker.
- Tech: native second-screen (or web honor). Difficulty: low-medium. Wow: social high, original.
- Input problem disappears — someone else controls.

### 6. Nod-and-Voice Checklist
Pinned steps cooking/repair/workout/presentation; AirPods nod/shake + voice next/repeat/timer, phone pocket.
- Tech: native + CMHeadphoneMotionManager + speech. Difficulty: medium. Wow: hands-free utility.
- Risk AirPods required, false nods, noise.

### 7. Pinned Panorama / Hidden-Object Room
Oversized scene revealed by turning head in Pinned; tap mark found. Star atlas, memory tableau.
- Tech: web image/canvas. Difficulty: low if overscan works, dead if not. Wow: high.
- No pose data = honor/tap scoring. Kill-test first.

### 8. Stereo Animation / Music Visualizer
Generative SBS depth art synced music, phone swipe changes scene, spatial audio. Sunset data / Sicily / Burraco cards flying in depth.
- Tech: web shaders. Difficulty: low. Wow: medium-high, shareable video.
- Good warm-up, less game.

### 9. Body Gesture Dodge (pose)
Phone camera pose tracking: duck/lean/step dodge incoming stereo obstacles, shadow-box targets.
- Tech: MediaPipe Pose web. Difficulty: medium-high. Wow: high, workout.
- Risk space, cable, fatigue, latency.

### 10. Computer Head-Mouse / Spatial Desktop (hack)
Read GT IMU via USB HID on computer like Air projects, gaze cursor + dwell/phone click, multi-window pinned screens.
- Tech: HID protocol reverse, desktop app. Difficulty: high. Wow: very high if works.
- Risk GT protocol differs, iPhone no access.

### 11. Teleprompter / Presentation Coach
Pinned script, voice follows speech auto-scroll, timer, glanceable cues. King presenting gap.
- Tech: web/native speech. Difficulty: low-medium. Wow: practical.
- Privacy/notifications native better.

### 12. Future: stereoscopic phone recording
Note only per King. Spatial video iPhone already; depth-estimation SBS conversion, dual-phone rig later.

## Recommendation
Start **Depth Catch web prototype + SBS kill-test**, same codebase grows into Hand Gesture mode (MediaPipe) once stereo comfort proven. Smallest prototype:
1. Fullscreen SBS canvas, 3 lanes, orbs approach with disparity, tap catch window, swipe dodge, score, disparity slider, eye-swap toggle.
2. Test on GT+iPhone, tune depth/latency/comfort 10 min.
3. Add pinch-grab via phone camera as level 2.
Free, no SDK, no App Store, link King opens.

## Sources
- https://www.rayneo.com/blogs/news/rayneo-gt-vs-gt-max-spec-comparison
- https://visionxo.com/products/rayneo-gt
- https://www.rayneo.com/pages/support-rayneo-gt-series-ar-glasses
- https://www.rayneo.com/blogs/news/rayneo-2d-to-3d-conversion-iphone-compatibility
- https://www.rayneo.com/blogs/news/rayneo-gt-series-spatial-modes-explained
- https://www.arcompare.com/guides/rayneo-x3-pro-sdk/
- https://support.apple.com/en-az/105099
- https://github.com/william2535/ray-neo-fix/blob/HEAD/README.md
- https://github.com/pocket-xr/pocket-xr.git
- https://github.com/abouchedidxcode/open-source-hands
- https://tutorials.xreal.com/docs/glasses/one-series/gesture/before-you-begin/

## Team addendum (Gemma angle)
- Hand-magic ribbons: fingertip stereo trails, pinch burst, two-hand portal. No unverified deps, instant wow.
- Hole-in-the-wall dodge: pose lean/duck, stereo gates.
- Blind phone wand: swing/flick spells, thumb charge.
- Peek-around diorama: computer IMU + SBS model orbit, gated GT HID.
- Depth-layered spatial desk: panels at disparities, voice notes.
- Breath tunnel: mic-driven stereo wellness.
- Note: phone-as-camera vs phone-as-touchpad mutually exclusive; no glasses camera = puppet stage, not 1:1 AR overlay. Verify SBS 3840x1080 vs half-SBS, GT HID IMU.

## Refinement Dec 28 — King answers + team (Claude/Gemma)
King: GT ~$350, ThinkPad Windows, phone-camera hand gesture remote/control, head movement already in glasses, game worth playing, evolution 3D environments/creatures feels hard.

### Hand-remote = core input layer
MediaPipe HandLandmarker in Chrome, GestureEvent abstraction (mouse/keyboard same events fallback). Vocabulary ~6: point cursor, pinch-hold/release grab-drop, pinch-tap select, open-palm dwell advance/pause, swipe rotate/biome, two-hand stretch zoom/time. Avoid finger counting/twist. State machine + hysteresis + smoothing, ghost hand in stereo. Windows webcam est. 80-150ms; iPhone Safari camera+inference+SBS+mirror est. 150-250ms, cable/prop posture — Windows-first, iPhone port later.

### Evolution-lite stereo diorama (feasible scope)
Not simulation/screensaver: roguelite god-toy. Floating island, 3 depth planes, 7-12 creatures, procedural part-blobs from ~12 genes (body, legs/fins/wings, eyes, spikes, bulk, color, glow), morph lerp = evolution visual. Environments = palette+props+fitness (pond/desert/night-volcano), one island mesh.
Loop ~25-90s generations: pressure telegraphed (drought/predator/cold/flood), 3 action points intervene, resolve visibly, breed litter of 3 pick 1 (pinch) — choosing weird one is core verb. Run 10-12 gens ~4 min, fossil shelf, biome seeds, challenge goals.
Gestures: pinch-release feed (food type steers traits), pinch-hold select/lift front-plane, palm protect/breed, fist cull, two-hand pull mutate gamble.
Cut: realistic genetics, stat screens, free camera, large ecosystem, text menus, precise placement, photorealism.

### Windows host advantages
Webcam faces seated King, GT extended display SBS fullscreen, keyboard/mouse fallback/debug, instant iteration, no App Store/native. Head pose: design as if none; Pinned/Follow stabilizes fixed tabletop.

### Smallest wow prototype
Kill-tests 30min: SBS comfort/eye order, hand tracking desk/lighting >=20fps stereo, ergonomics/cable, fun test 3 gens visible change.
Evening 1: single HTML Chrome, SBS island, 15 parametric creatures, point+pinch-drop food, palm next generation morph. Pass = within 60s visible trait change + laugh at birth/death.

### Final 3 paths ranked
1. Evolution Diorama ThinkPad webcam gesture — highest ceiling, replayable, stereo structural. Destination.
2. Depth Catch + pinch-grab — safest one-evening tech spike, same codebase feeds #1.
3. Hand Shadow Orchestra/visualizer — instant wow demo, no loop.

## Update Dec 28 — King feedback (team Claude + Gemma)
King: don't limit to evolution. Body dodge / phone-as-wand = cool direction. Depth Catch similar, could be same game. Blank Trackpad helpful/effective. Hand-magic ribbons = drop. Private-Screen Party Bluff unclear — explain plainly.

### Combined game: Depth Dodge (Body Dodge + Depth Catch + wand) ★ new top game path
Setup: ThinkPad host+webcam facing King, GT extended SBS display in **Follow** mode (Pinned would move view off action; no head-pose API), iPhone held as wand (IMU orientation/flick, webcam position). Standing/seated upper-body play box, cable routed behind, lean/duck over big steps.
Loop (90s runs, musical phrases dodge-dodge-catch-combo):
1. Walls approach 2-3s telegraph with cut-out: lean L/R, duck, arms up/out. Judged once at crossing plane by head/shoulder/hip position, graded miss/ok/good/perfect, generous hitbox, 3 shields, combo break not death.
2. Gold orbs approach at varied depth/lane: wand tip intersect at glowing catch plane; blue→white→gold in window. Red spiked orbs = dodge, never catch.
3. Combo patterns overlap: lean left through wall while reaching right for orb; duck + flick up smash bonus shard (only IMU-flick verb; catches are intersection).
Design rules: body solves walls, wand solves orbs; alternate first, overlap later. Ghost head/shoulder outline shows tracked self. Modest disparity; size/speed/rings/shadow/audio carry depth, never disparity alone. Seated/head-only mode scaled thresholds. Stable horizon, no roll, vignette.
Precedent: Kinect Hole in the Wall (big poses only; silhouette scoring finicky on subtle bends), OhShape (pose/dodge/punch color grammar), Beat Saber (grid, arrows, walls, bombs-don't-hit), Just Dance camera (skeleton angle scoring, lenient).
Feasibility: MediaPipe Pose 33 landmarks web JS on ThinkPad, inference ~25-38ms published, realistic motion-to-photon 70-120ms — measure on King's ThinkPad. Walls 2-4s approach + crossing-plane scoring + One Euro smoothing absorbs it; no fast wrist precision. Webcam FOV: upper-body v1 (2-3m for full body + cable tether unsafe). Wand: iPhone CoreMotion orientation/slash reliable, absolute position drifts (Wii needed IR bar) — orientation+gesture only, tap trigger, recalibrate yaw. SBS verify full 3840x1080 vs half-SBS on ThinkPad/GT.
Prototype: calibration (center/shoulder width/duck), ghost outline, 3 walls lean/lean/duck, gold+red orbs, phone position via webcam (IMU later), score/combo/3 shields, 90s. Success: 3 runs no instructions, every hit/catch understood, wants one more.

### Blank Trackpad spec (utility path, cheap)
Zero-build baseline: Windows Second-screen-only, desktop in GT, ThinkPad keyboard/trackpad eyes-up private. Custom iPhone version earns keep via game zones + wand↔trackpad toggle same phone: black screen, dim center marker optional, thumb slide relative cursor, lift clutch, tap click, press-slide drag, two-finger scroll, two-finger tap back/right-click, long-press context/recenter, double-two-finger toggle wand mode. Acceleration + fine sensitivity + smoothing/dead zone, cursor grows on targets, audio tick hover/click (web haptics limited iOS; native later), orientation lock, palm rejection, double-tap wake/inactivity sleep. Existing: Unified Remote iPhone→Windows trackpad; Pocket XR/PXS/ProDocktive spatial desktops prove phone-trackpad + glasses pattern (Android/iOS, GT experimental in Pocket XR).

### Private-Screen Party Bluff — plain explanation
One player wears glasses, privately sees a secret instruction. Everyone else sees only wearer's face + public screen. Wearer answers/acts, group votes Truth or Bluff, reveal, score, pass glasses.
Example: public question "strangest food you've eaten?"; glasses secretly say Answer truthfully OR Invent one. Wearer answers with eye contact, room votes.
Why glasses: no phone to look down at/pass/expose, hands free, eye contact = tells are the game, wearer cannot show screen. Jackbox Fakin' It/Push the Button hidden-info design, secret in glasses not phone. Limits: one private player at a time, rotate glasses, rounds <1min, simultaneous voting. Engineering trivial: public window ThinkPad, private extended GT, never mirror. Anti-leak: truth/bluff screens identical layout/brightness/timing.
Variants: Impostor Clue (real word vs near word, one clue), Secret Mission (say word 3x / touch ear on laugh, guess after), Emotion Salesman (product + secret emotion pitch), Number Bluff (private number, claims/challenges), forbidden-words clue-giver.

### Hand ribbons: dropped (King + team agree)
Second tracking model, latency, occlusion, pure decoration. Fake trail from wand orientation if ever wanted.

### Revised ranking
1. Depth Dodge combined game — King's direction, stereo+body+wand all structural, prototype one evening-ish after latency kill-test.
2. Blank Trackpad — solves no-remote pain, cheapest utility, shares phone-controller code with #1.
3. Private-Screen Party Bluff — trivial build, social wow, needs people present.
4. Evolution Diorama — still destination ceiling, not only path.
5. Hand Orchestra/visualizer — demo only. Ribbons dropped.

### Sources (update)
- https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker?authuser=0
- https://xkcube.com/blog/pose-detection-explained
- https://motionverse.ai/blog/full-body-tracking-webcam/
- https://github.com/ecclesyia/Phoniii
- https://devpost.com/software/regatto
- https://pypi.org/project/pocketwand/0.1.1/
- https://store.steampowered.com/app/4266000/PortalVR_Motion
- https://pocket-xr.com/
- https://www.rayneo.com/blogs/news/smart-glasses-external-display-windows-pc
- https://www.gamespot.com/reviews/hole-in-the-wall-review/1900-6330676/
- https://compoundvr.com/games/ohshape/
- https://www.jackbox.studio/games/fakin-it

## Update Dec 28 late — King: airport tomorrow, de-cornify, trackpad-plus, arcade-in-depth
King: Party Bluff dropped ("bullshit"). Evolution shelved. Depth Dodge cool but corny/lame, needs tweaks; airport tomorrow = no body game. Blank Trackpad good base, more possible. Simple 2D/rudimentary arcade -> incredible 3D = cool. Overnight build later, brainstorming now. Questions to narrow likes/dislikes requested.

### Trackpad-plus (more than blank)
Core: eyes-free window control, thumb never looks at phone. Web/PWA on iPhone + ThinkPad local server over hotspot/USB tether (NOT airport Wi-Fi: client isolation), injects mouse/keys. Fallback Unified Remote/Remote Mouse tested tonight.
1. Marking radial: long-press arm, flick direction, release. 8 items: up Task View, down show desktop, L/R snap, diagonals virtual desktops, clipboard, screenshot. No destructive close on flick. Proven HCI, experts flick blind.
2. Workspace flicks + layout presets (Focus/Split 60-40/Read/Watch), desktops by job Work/Travel/Watch. 46deg = one good window, sell contexts not windows.
3. Cursor rescue (corner double-tap = center + beacon ring), precision clutch (gain /3), drag-lock.
4. Corner/edge geography: corners Esc/Enter/Win/Back, right-edge scroll/volume, left-edge zoom.
5. Send-to-PC clipboard/silent dictation: copy gate/code/link on iPhone, tap paste on ThinkPad. Airport killer.
6. Modes Work/Read/Watch/Travel remap same thumb (Watch: tap pause, swipe seek, edge volume).
7. Sensors v2 native: tilt-scroll (hold thumb + tilt), flip face-down = pause/hide privacy, rotate = Watch. iOS Safari: no haptics, tilt needs HTTPS+permission — v2. No squeeze (3D Touch dead), no air-pointer core (drift/fatigue/public), voice push-to-talk short commands only, no dictating at gate.

### Arcade classics reimagined SBS — depth must be mechanic
Test: SBS off = game ambiguous. If mono plays same, depth is decoration. Central 60% frame, modest near disparity, black OLED void, one material/one accent, no coins/combo banners/avatar, absolute thumb position, lift = pause, no tilt/head dodge.
1. VEIL (Depth Dodge de-cornified, seated): ring/point near plane, translucent planes approach with openings, thread/graze. Overlapping planes ambiguous mono, stereo tells order/timing. Thumb trackpad absolute. 60-90s runs. Small overnight scope. Frosted glass/paper planes, warm white, soft tones.
2. RETURN (Breakout/Pong rotated into depth): paddle near face, ball to far slab wall, intercept return, edge angle/curve. Best blind control thumb=paddle. Curveball precedent.
3. RIM (Tempest stripped): rim of geometric well, marks climb lanes, thumb slide rotate, tap fire. Z = time-to-danger.
4. CHORD (Rez lock-on): hold sweep reticle lock up to 8 at depths, release quantized notes. Needs sound; muted airport drops rank.
5. PULSE (Thumper quiet): beat track approaches, tap/hold/swipe lanes. Music quality risk, clone risk.
6. THREAD (Snake through depth): steer head, body trails Z, stereo tells safe crossing vs collision.
Rejected: STACK Tetris 3-layer (controls/readability), plane-shift twin-stick (hands wrong), Flappy depth (thin/corny), Downwell fold brake/graze into VEIL, lane runner avatar/coins = VEIL without costume.

### Revised ranking (airport-safe)
1. VEIL + Blank Trackpad-plus shared phone-controller codebase — game and utility same thumb layer; overnight buildable, seated/public, stranger sees thumb in lap.
2. RETURN — safest fun pivot same codebase if VEIL passive.
3. Trackpad-plus alone — cheapest utility, solves no-remote.
4. RIM / CHORD — second wave.
Shelved: Evolution Diorama. Dropped: Party Bluff, hand ribbons, body Depth Dodge for airport (home version later possible).

### Sources (late update)
- https://www.billbuxton.com/MMUserLearn.html
- https://pocket-xr.com/
- https://learn.microsoft.com/en-us/windows/dev-environment/mac-to-windows
- https://designbycurio.com/learn/tetris-effect-2018
- https://virtualball.app/
- https://www.computerarcheology.com/Arcade/Tempest/index.html
- https://www.gamesradar.com/vr-unlocks-true-vision-rez-infinite
- https://www.pcgamer.com/why-thumper-is-one-of-the-best-rhythm-games-ever-made/

## Update Dec 28 — King answers: phone cursor first, racing, elegant, subtle
King: Tetris/Snake too simple; racing cool; rhythm unknown; complex/newer arcade; subtle movement; **phone navigation is the use case** (typing/browsing/open-close apps/voice typing, **cursor most important**); elegant aesthetic. Team Claude+Gemma research.

### iPhone cursor/control — possibilities + hard limits
**Truth: a true system-wide cursor exists, but only Apple provides it.** No web app/PWA/Shortcut/third-party app can move a cursor over, tap inside, or type into other apps (iOS sandbox, no Android-style accessibility input service). Buildable software = destination (own PWA/native external-display app), never controller of other apps. Only third-party loophole = Bluetooth HID hardware (ESP32-class pocket trackball/puck later, not overnight software).
- **AssistiveTouch pointer = the real cursor.** Bluetooth/USB trackpad/mouse/trackball/joystick via Settings > Accessibility > Touch > AssistiveTouch > Devices. Grey circular finger-substitute, click=tap, drag lock, dwell, button assigns, pointer style/auto-hide. Works Home Screen + all apps; mirrored to GT so visible in glasses. Limits: no hover/windows/right-click model, scroll varies, floating button inelegant. Pocket thumb trackball = most airport-subtle.
- **Voice Control = best hands-free.** "Open Safari / Go home / Tap [name] / Show numbers / Show grid / Tap 12 / Swipe up", dictation+spelling+command modes (replaces standard dictation), custom commands (text/gesture/Shortcut). Disable Attention Aware (phone pocketed). Airport: conspicuous + noise; use for open-app/dictate/recovery.
- **Bluetooth keyboard + Full Keyboard Access:** best typing, Tab focus/Space activate/Fn-H Home/Fn-Up App Switcher, Cmd-Space Spotlight, Cmd-Tab. Sequential focus not free cursor; seated only.
- **Switch Control head/eye tracking:** front camera must see face (~45cm stable), pocketed phone fails, glasses interfere, dwell slow. Not airport. GT 3DoF head pose not available to iPhone; AirPods nod/shake only calls/Siri yes-no, no general click. Watch = Siri/Shortcuts/media adjunct, no pointer.
- **Shortcuts/Siri:** open apps/URLs, dictate, App Intents, routines ("Gate mode"). Cannot tap coordinates/scroll/type in other apps.
- **Mirroring:** normal iOS mono both eyes, portrait pillarboxed; SBS only for source-rendered L/R content. Pointer/numbers/grid visible in glasses = blind control feasible.
- **Tomorrow stack:** 1) BT trackball/trackpad + AssistiveTouch (pair tonight, tune speed/drag lock) 2) Voice Control numbers/grid on demand 3) Siri+Shortcuts launcher 4) BT keyboard seated 5) blind thumb fallback. Overnight buildable: config pack + elegant PWA destination (launcher/browser/notes/game, SBS own content) or native external-display app if Xcode ready. NOT buildable: system cursor overlay, touch injection, GT head cursor, Watch/AirPods cursor.

### Elegant racing-in-depth: SCIA ★ flagship game
Italian wake/slipstream. Glass keel on frosted causeway, travertine colonnades, bone/ink/smoked glass, one amber accent, rivals etched slabs. No car/neon/corn.
- **Depth mechanic:** 3 overlapping strata (near/mid/far) same apparent size/opacity, no shadows/fog — mono screenshot ambiguous, SBS obvious. Only your stratum collides/scores; ghost traffic on other strata tempts dodges, ignoring ghosts is the skill. Near-miss ghost = nothing, depth judgment scored.
- Loop: continuous lane threading, gate racing line vs draft line conflict, drafting wake 1.5-3s charge, near-miss chain, tap phase-shift stratum, boost step-change. Speed via 3 parallax layers + audio, stable horizon, no roll/FOV kick, keel anchor.
- Controls airport: thumb slide steer, tap shift/boost, hold tuck, tilt optional off. 90s sprint / 3min route / 15min run.
- Complexity: districts each add rule (gates/moving gates/fog=draft trains/ghost-heavy), rival personalities, 1-of-3 tradeoff upgrades between routes, time-trial ghost, daily seed.
- Overnight prototype: SBS WebGL/Canvas, 1 seeded route, 3 strata, gates, ~8 rivals, draft/near-miss/chain, thumb+keyboard, 90s. Pass: one-eye ambiguous, SBS obvious, no discomfort.

### Complex/newer arcade depth concepts
Depth load-bearing rule: equal size/opacity, translucent, no occlusion/shadow cues; one-eye test = guess.
1. SCIA racing (above).
2. ORRERY — Ikaruga polarity -> depth plane bullet-hell; tap phase planes, absorb far bullets charge pulse, static arena most comfortable, brass/glass.
3. PARTITA — rhythm (notes hit on beat; Thumper precedent) chords stacked in depth, far echoes not yet hittable, polyrhythm; headphones, audio latency/chart cost, King taste unknown.
4. BOCCIA — flick glass sphere through overlapping rings at depths, spin/wind/ricochet; calmest, easiest build, may feel slow.
5. STRATA — Blockout volumetric falling polycubes + Lumines sweep; cerebral, thumb 3-axis rotation risk.
VEIL/RETURN remain simpler fallbacks; SCIA supersedes VEIL (racing + complexity King asked).

### Revised ranking — phone-first
1. **Phone control stack config (AssistiveTouch trackball + Voice Control + Shortcuts)** — cursor King asked, usable tomorrow airport, zero build. Pair/test tonight.
2. **SCIA racing prototype** — elegant, subtle, complex, SBS-structural, overnight web build, phone thumb.
3. **Elegant PWA destination** (launcher/notes/browser/game shell, trackball-friendly) — buildable software half of phone vision.
4. ORRERY — second game, same SBS renderer.
5. Trackpad-plus ThinkPad — secondary now (phone-first per King).
Shelved: Evolution. Dropped: Party Bluff, ribbons, body Depth Dodge airport. Future: BLE HID pocket puck (true elegant cursor), stereoscopic recording.

### Sources (King answers update)
- https://support.apple.com/en-us/111775
- https://support.apple.com/en-gb/guide/iphone/iph96b21954/26/ios/26
- https://support.apple.com/en-au/guide/iphone/iph2c21a3c88/26/ios/26
- https://support.apple.com/en-by/118275
- https://support.apple.com/en-au/guide/iphone/iph8de250c54/26/ios/26
- https://www.rayneo.com/blogs/news/ar-glasses-iphone-15-usb-c
- https://www.rayneo.com/blogs/news/rayneo-gt-vs-gt-max-spec-comparison
- https://www.gamerevolution.com/review/50864-ridge-racer-3d-3ds-review
- https://www.pcgamer.com/ikaruga-review/
- https://www.pcgamer.com/why-thumper-is-one-of-the-best-rhythm-games-ever-made/

## FINAL research Dec 28 — RETURN vs SCIA vs VEIL (Claude + Gemma converged)
King wants pick one, team builds overnight, wake complete/tested/refined. Airport tomorrow, seated subtle, elegant, complex/newer (Tetris/Snake too simple), recognizes Breakout/cool.

### Plain explanations
- RETURN: Breakout into depth. Paddle floats near your face, thumb drag moves it. Ball flies away from you, breaks slabs far ahead, flies back, you intercept. Where ball hits paddle sets next angle, so you aim.
- SCIA: racing through 3 overlapping depth layers. Some traffic is real (your layer, crashes you), some ghost (other layers, ignore). Thumb steer, tap shift layer, draft for boost.
- VEIL: walls with holes fly toward you, thumb moves a ring, thread ring through each hole.

### Scores (Claude /35, Gemma /50)
RETURN 32 / 39. VEIL 29 / 34. SCIA 24 / 34.
RETURN wins fun-reliability, airport, SBS web, overnight build, testability. SCIA highest ceiling/novelty/racing but steering feel, ghost readability, motion comfort cannot be judged without King in glasses — wrong gamble for fixed deadline, good second project. VEIL easiest/elegant but one repeated action, too simple, bores in minutes.

### Risks + fixes (RETURN)
Return landing hard to judge -> landing ring at paddle plane + ball trail. Aiming feels random -> aim arrow, paddle offset = angle capped. Eye strain -> shallow stereo offset, size/motion carry depth, ball stops at paddle plane never past face, depth slider, eye-swap, mono fallback. Waiting/boredom -> round trip 2.5-3s start, speed cap, combo multiplier, 2-hit slabs, power slab, levels. Tunneling -> fixed timestep + swept collision.

### OVERNIGHT SPEC — RETURN (ready to build)
Display: single self-contained web page, no account/assets/network after load. Landscape half-SBS default (left/right views in halves of one frame, glasses 3D mode Volume+Spatial), mono fallback, eye-swap, depth slider moderate default. 16:9 letterbox, central safe area, portrait rotate prompt. Dark elegant bone/ink/amber, large HUD low depth. Setup screen 3 steps. iPhone Safari: no fullscreen/orientation lock assumed; block scroll/zoom/selection/long-press; audio only after tap, off by default airport.
Controls: relative thumb drag anywhere (never jump to thumb, lift/re-grab no move), tap launch/restart, double-tap pause, auto-pause focus loss/rotate/touch cancel, ignore second touches. Mouse drag + arrows/space desktop bonus, never required.
Game: 3+ hand-made levels (aim 5 layouts, 2 depth layers), 3 lives/shield, score+combo, high score saved, game over/win/instant restart. Paddle ~1/5 width, forgiving hit area. Slabs ~5 across large; L1 plain, later 2-hit cracked + wide-paddle power slab. Ball speed gradual, hard cap, angle limits anti-loop.
Readability mandatory: landing ring, aim arrow, bright far ball, slab shape+color coding, static background, no shake/flash.
Tests without King: rules unit tests (angles, slabs, lives, levels, pause/restart clean); bot autoplayer with reaction delay+aim error 100 runs (L1 clear 45-75s, early intercept 75-85%, no infinite loops); max-speed tunneling; screenshots mono/SBS/portrait/pause/game-over both eyes iPhone sizes; simulated touch drag/lift/second-finger/mouse/rotate/background; 10-min soak fps/memory. Deliver hosted link + QR + 3 setup steps.
Do not build: accounts, leaderboards, extra modes, head tracking, mouse-only features.

## Update Dec 28 — Laptop/Windows option (team research)
King: laptop game/productivity maybe more opportunity; hasn't tried GT+Windows; multi-monitor/dashboard?
- Windows: GT = normal external monitor, Win+P Duplicate/Extend/Second-only, no RayNeo program. USB-C must carry video (DP Alt Mode/Thunderbolt); else HDMI adapter. 1920x1080/eye, 120Hz 2D, 60Hz SBS 3D (full 3840x1080), 46deg, 49PPD — denser text than GT Max. Scaling 125-150% long sessions, center text, edges softest.
- Modes: Follow brightest 1200 nits; Steady slight lag; Pinned best desk but 336 nits dim. Complaints: bright-room washout/no tint (shade extra), fixed 64mm IPD edge blur, flicker sensitivity 3DoF, cable, comfort ~2h over-ear, extras cost. No substantive Reddit GT threads found; reviews only.
- Multi-monitor truth: pixels don't multiply. 46deg = one readable screen; side screens turn-to-look, downscaled. RayNeo XR Space phone-only; SpaceWalker VITURE-only; Immersed/Virtual Desktop VR-only. VertoXR lists GT/GT Max Windows beta paid. Open-source RayNeo Spatial: Parsec VDD real monitors 1-8 + GT IMU ~476Hz HID + Direct3D, rough/new.
- Buildable dashboard: center-safe fullscreen (middle 70%, big type, dark, 3 cols), hotkey layout presets Focus/Comms/Monitor + FancyZones, tray organizer auto-restore apps/windows on glasses connect, SBS depth dashboard (same UI offset, never different content/eye), glance side panels not text.
- Laptop game opportunity: mouse/keyboard precision + webcam hand/body + SBS fullscreen + IMU possible = more complex than phone. Risks: setup, webcam latency/lighting, not airport-portable.

## SCIA expanded — King: racing twist interesting, what else?
Plain: elegant racing on frosted causeway. Three overlapping depth layers (near/mid/far) look same size flat; stereo tells which layer traffic/gates are on. Only your layer collides. Ghost traffic other layers: ignore, don't dodge. Tap shift layer.
- Layers: near = big/fast feel, far = safer/slower score? Shift cooldown, shift through rival = crash if landing occupied, telegraph landing ring.
- Drafting: stay behind real rival same layer 1.5-3s, wake fills charge, release boost pass; ghost draft gives nothing (depth judgment scored).
- Gates: racing-line gate (score) vs draft-line (charge) choice; moving gates later; miss gate breaks chain not death.
- Rivals: personalities blocker (mirrors), weaver, sprinter (draft bait), ghost-heavy decoys. Near-miss real = chain multiplier, ghost near-miss = 0.
- Upgrades between routes 1-of-3 tradeoffs: wider keel (forgiving, slower shift), longer draft, extra shield, gate magnet (lower score), faster boost (harder steer).
- Districts: Causeway (teach), Colonnade (gates), Fog (draft trains, depth harder), Ghost Market (decoys), Night (glow, big depth). Each adds one rule.
- Controls phone: thumb slide steer, tap shift, hold tuck/boost release, lift pause. Laptop: mouse steer precise, click/space shift, webcam hand steer optional, keyboard arrows. Laptop = fuller game; phone = airport sprint.
- Overnight scope: 90s sprint, 1 district, 3 layers, 8 rivals, gates, draft/near-miss/chain, thumb+mouse, SBS/mono, bot tests. Full: districts, rivals AI, upgrades, daily seed, ghost time-trial, fossil/route map.
- Risk: steering feel + ghost readability + motion comfort need King in glasses; wrong gamble untested vs RETURN reliability.

### Laptop games ranked (team)
1. SLIPSTREAM anti-gravity time-trial racer: spline track, drift=boost, ghost, sectors, mouse/keyboard, optional two-hand wheel webcam. Overnight 8/10.
2. THREADLINE two hands hold luminous thread, orb through depth rings; most original, tracking risk 6/10.
3. PERIHELION depth-layer arena shooter WASD+mouse dash layers 9/10 build, less distinctive.
4. RESONANCE lock-on music mouse paint/release.
5. STILL AIR seated lean glider pose.
Existing: Go Bananas SBS browser games, 3D Tunnel Rush HSBS RayNeo-tested, SuperDepth3D converts PC games, VertoXR+VRto3D SteamVR SBS. Gap: native elegant glasses+laptop webcam games.
Verdict: laptop = laboratory richer title, RETURN = portable reliable. SBS test pattern first (full vs half, eye order).

## Update Dec 28 — Subway-style endless runner (King idea, team research)
King not passionate RETURN/SCIA/VEIL; Subway Surfers equivalent fun starting game, controls perfect/precise, phone ideal swipe, computer arrows, gesture maybe hard. Other adaptations plain explanations.
Plain: character auto-runs away from camera down 3 tracks. Swipe/arrow left/right change lane, up jump barriers/onto trains, down duck signs/slam down airborne. Dodge trains, collect coins lines/arcs, speed rises, crash ends, score distance. Original IP only (e.g. robot courier sky-rails sunset), no Subway name/art/sound.
Controls: phone swipe natural/portable, trigger 24-32px not lift, dominant-axis lock, anchor reset chain swipes, 100-150ms input buffer, queued reversal, lane change 140-180ms, forgiving collision. Windows arrows most precise/consistent lower latency. Build ONE web game both: phone-first swipe + arrows/WASD included. Gesture skip v1 (latency/false positives).
Display: 2D test, Half-SBS phone likely, Full-SBS 3840x1080 Windows likely, depth slider, eye swap, HUD convergence plane. First 10-min test pattern King phone mirroring/touch + Windows mode.
Scope overnight Three.js: 3 lanes recycled segments, low-poly runner procedural anim, trains/barriers/signs/ramps/roofs, coins/score/high score/pause/restart, speed cap, solvable patterns, synthesized sound toggle. Not overnight: many worlds/multiplayer/accounts/unlocks/hand tracking.
Bot tests: deterministic seeds, solvability sweep thousands chunks max speed, collision/input synthetic swipe+keys, SBS screenshots, soak fps/memory. Cannot test glasses comfort/blind swipe feel — short King calibration early.
Other adaptations plain: Temple Run = runner with turns/tilt (worse blind); Crossy Road = hop across roads/rivers timing (simple, precise tap/swipe, good fallback); Fruit Ninja = slice flying fruit swipe (blind swipe fun, depth judging, arm movement airport meh); Geometry Dash = auto-run cube tap jump rhythm obstacles (one-button precise, music); Doodle Jump = bounce upward tilt platforms (tilt blind poor); Alto = snowboard hill tap jump/backflip calm elegant (simple); Jetpack Joyride = hold rise/release fall dodge missiles (one-thumb precise, depth lanes twist possible).
Compare: Runner vs RETURN vs SCIA. Runner: King actually excited, proven fun, depth helps trains/coins/jump, controls discrete precise, overnight buildable/testable, airport seated swipe subtle. RETURN: safest/smallest, less exciting. SCIA: racing ceiling, steering/ghost comfort untested gamble.
RECOMMENDATION: Build original endless runner overnight, phone swipe first + Windows arrows, Half/Full SBS. RETURN fallback if test pattern fails.
Other adaptations team rank: 1 OutRun/Horizon Chase racer (winding road, traffic, checkpoints, thumb-drag steer, nitro, near-miss/slipstream/branch routes) best racing/complex; 2 Alto/Tiny Wings downhill hold-release elegant airport; 3 Crossy Road hop traffic precise; 4 Temple/Subway runner; 5 Curveball 3D Breakout; 6 Geometry Dash/Super Hexagon mastery intense; 7 Peggle pachinko calm flat. Reject Fruit Ninja/Doodle Jump/one-button simple.
Final choice framing: Runner = King excited/proven/precise discrete; Racer = racing/complex/newer, steering feel risk; RETURN safest dull; SCIA novelty gamble.
