# Aymon Tousif — Portfolio

[Live portfolio](https://aymon2210.github.io/first-websit/) · [Project directory](https://aymon2210.github.io/first-websit/#projects) · [Career profile / printable CV](https://aymon2210.github.io/first-websit/recruiter.html) · [日本語](https://aymon2210.github.io/first-websit/recruiter.html?lang=ja)

An illustrated, continuous side-scrolling Tokyo street, with four connected panoramic backgrounds with a single Tokyo Tower landmark and an eight-frame walking character. Native scroll or swipe moves the camera and character through twelve connected locations; an optional guided tour is available. Visitors encounter project overviews, motivation, technologies and animated workflows as they pass the relevant storefronts. A centralized demo directory includes four application demos and two research walkthroughs, with direct shortcuts to the main projects. The route continues along four riverside biography chapters, followed by a stationary closing and an explicit replay control. The career profile is available in English and Japanese, including a browser print/PDF layout.

## Projects

- [ShiftFlow](https://github.com/Aymon2210/shiftflow): workforce scheduling and constraint optimization. [Live demo](https://aymon2210.github.io/shiftflow/) · [Case study](https://aymon2210.github.io/first-websit/#shiftflow-details).
- [InfraWatch](https://github.com/Aymon2210/infra-watch): investigation of real, isolated local failures. [Measured evidence workbench](https://aymon2210.github.io/infra-watch/) · [Case study](https://aymon2210.github.io/first-websit/#infrawatch-details).
- [Haul-E](https://github.com/SaraFahmida/haul-e): collaborative inventory validation and meal planning prototype. [Case study](https://aymon2210.github.io/first-websit/#haule-details).
- [Interview Universe](https://github.com/SaraFahmida/interview-universe): collaborative CV-analysis and interview preparation application. [Case study](https://aymon2210.github.io/first-websit/#interview-details).
- [Multivariate Time-Series Forecasting](https://aymon2210.github.io/first-websit/#telecom-forecasting): academic comparison of univariate ARIMA and multivariate VAR.
- [Tokyo Residential Property Price Modeling](https://aymon2210.github.io/first-websit/#tokyo-property): joint modeling study using 100,132 historical transactions and four regression approaches.

The project pages distinguish personal learning prototypes, collaborative work, verified evidence and limitations. InfraWatch presents actual recorded synthetic local request measurements and correlated traces from three controlled drills. The portfolio does not run live endpoint probes or external AI requests. Its embedded ShiftFlow demonstration executes a bounded matching exercise using fictional data and its InfraWatch demonstration replays measured evidence.

## Development

The website is buildless HTML/CSS/JavaScript, with no external JavaScript dependency or audio. GitHub Pages serves the repository root.

- `index.html`: semantic portfolio scenes and project details.
- `portfolio.css`: original scene, typography and continuous-scroll styles.
- `recruiter-upgrade.css`: destination-specific materials, quick project links, measured evidence UI, responsive and reduced-motion refinements.
- `clear-street-v12.css`: separated scenic viewport and notes, independent project interior panels, cinema-only view, and separate header navigation.
- `wide-city-v11.css`: wider road, enlarged protagonist, off-screen recycling pedestrians, vehicle/cycle lanes, extended riverside and accessible loop transition.
- `continuous-street-v10.css`: connected street, separate scenery and dialogue layers, animated commuters and cats, lighting, steam and water, and accessible responsive layouts.
- `portfolio-clear-v12.js`: native scroll-driven horizontal camera, scroll easing, distance-linked sprite gait, project routes and replays, guided tour, and demo library.
- `panorama-*.webp`: coordinated side-on 1990s cel-anime-inspired street plates, optimized for web.
- `side-walker*.webp`, `commuter-*-cycle.webp`, `cat-cycle.webp`: walk cycles and idle sprite. Original generated character and city art.
- `incident-evidence.js`: data from [InfraWatch's measured incident lab](https://github.com/Aymon2210/infra-watch/tree/main/incident-lab), containing synthetic requests only. It is a recorded replay, not a live service.
- `recruiter.html`, `profile.css` and `profile.js`: accessible standalone bilingual career profile, with print styling.

Open `index.html` in a browser or serve the repository root with a local static HTTP server. Keyboard-accessible previous/next controls supplement native wheel and touch scrolling. The site supports reduced motion, responsive street framing and direct hash links. The illustrated character and scenes are original art assets.

Design reading: [Herdl — Samuel Day scroll-led portfolio](https://herdl.com/inside-the-mind-of-samuel-day/) and [MDN — Scroll progress animations](https://developer.mozilla.org/en-US/blog/scroll-progress-animations-in-css/).

### Journey release (v13)
The portfolio opens on a professional bilingual greeting and an illustrated
welcome panel. One scrollable page contains the welcome, a sticky scroll-linked
Tokyo walk, then a conventional project index and career links. Visitors can
skip directly to the directory, browse demos, go back to their original location,
or replay the journey. The ending fades into a personal statement and continues
to the directory rather than forcing a loop. Traffic uses one lane, a common
wheel baseline and equally spaced vehicles moving at the same speed. The
foreground sidewalk is wider; project notes remain separate from the scenery.

### Experience release (v14)
The main page has a text-led bilingual introduction, a one-viewport optional walk
preview, and a normal document-like project archive with a full personal profile.
The long scroll sequence only activates when explicitly entered; the persistent
Skip walk button exits it. Each project is independently accessible. The language
toggle localizes the main portfolio and dynamic project controls; technical
identifiers and raw logs remain in their original form. The moving cel-painted
street now includes a distant Skytree and original street fixtures. One vehicle
is visible at a time, with a four-frame pedaling sprite and wheel movement.
Project demos include a browser-executed matching exercise from the fictional
ShiftFlow fixture, real recorded InfraWatch evidence, team project walkthroughs,
and interactive comparison of academically reported research results. The
property metrics and CV contributions reflect the original presentations and CV;
the telecom comparison is not represented as an established performance win.

### Tokyo street release (v15)
The original illustrated street plates now depict familiar Tokyo chain storefronts
(FamilyMart, Sukiya, docomo, LIFE, Doutor, a securities consultation office,
Able and Dospara), with a fictionalized layout and no affiliation or endorsement.
Additional localized glass-window events simulate passing shoppers, clerks,
cashier activity, steam, device screens and reflections. The foreground has only
two alternating, full-scale pedaling bicycle sprites; cars have been removed.
Button-driven walking scales to the distance and apparent character height,
while manual native scrolling remains available. The project rooms use
independently animated, perspective-aligned scene art (including physical
monitor illumination, steam, receipts, window lights and chart movement) and
pause motion when not visible or reduced motion is requested. The closing
message is a simple thank-you and personal copy focuses on playing football.

### Independent journey release (v16)
A dedicated native street scrollport is now independent from the portfolio's
ordinary vertical page scrolling. Wheel/swipe on the artwork controls travel;
the surrounding page, notes, footer, and header navigation remain accessible.
The end-of-walk message stays in the riverside scene, and only explicit replay
resets the inner route. Home/End and Top/Projects are always available.
The live street uses original fictional store signs rather than real brand
logos. Semi-transparent indoor pedestrians and the mirrored protagonist
reflection have been removed to avoid ghosting; practical lights, steam and
the scene-specific activity remain. Animated original commuter train and four
cat coats are included. All six project rooms use new modern anime art and
custom registered animated displays. Biography and both CV languages clarify
the confirmed bilingual crew-training experience.

### Living demonstration release (v17)
- Recruiters can enter ShiftFlow or InfraWatch directly from the welcome page, or browse one concise project archive. A no-JavaScript fallback links to the public CV and source repositories.
- The independent street keeps its optional scroll-driven path, with perspective foreground motion, neighborhood-specific pedestrian density, a more stable gait and nearby image preloading. Low-resolution matching previews guard against blank frames; offscreen motion is paused.
- The six project environments reflect current demonstration state: calculated fictional workforce allocation, recorded local incident phases, user-confirmed inventory update, interview workflow progress, forecasting selections and held-out property model comparisons. The environment is an illustration, and its values are tied to the documented controls rather than invented operational telemetry.
- The room art and workbench are visually separated with readable controls and an optional full-scene viewing mode. A skills evidence section links directly to case studies and automated checks, and the public professional profile is bilingual.
- The versioned stylesheet bundle `portfolio-v17.css` brings the component cascade together into a single network request; source component styles remain in the repository. The active HTML uses `portfolio-navigation-v17.js` and `project-world-v17.js`; prior versions remain available in history.

Run `node verify-room-state.cjs` for nine room-state checks, including the computed allocation, recorded incident/recovery, and privacy of interview inputs. Run `python verify-portfolio.py` from the repository root to check duplicate IDs, referenced assets, direct links, language and project coverage, and JavaScript syntax (requires Node.js on PATH). This is a static preflight, not a substitute for interactive browser checks.

### Interaction polish (v18)
An explicit in-scene Start walking control activates a steady, optional
autoplay. Stop and Resume preserve the current location; scrolling manually,
opening a project, leaving the walk, or reaching the end stops autoplay.
In scenery mode, all six project rooms fit the full illustration within
the available viewport, with the reactive displays aligned to the art.
The archive and biography use gentle one-time entrance transitions and a
scroll-linked chapter rail without overriding native scrolling. Reduced-motion
preferences are honored.

### Unobstructed walking controls (v19)
The street has just a small initial tap-to-walk invitation that disappears
on interaction. Automatic Start, Stop and Resume live below the scene in
the walking footer, so nothing covers the street after the hint is dismissed.
Manual scrolling and direct browsing remain available.

### Scroll-first walking (v20)
Tapping the entry hint enables the manual street scroll without moving the
character. A brief cue teaches the gesture and disappears on movement.
Previous/Next move between stops independently of optional automatic walking.
Autoplay starts only from the separate footer control and is paused by scrolling.


### Evidence-first polish (v22)

- Six project review sheets distinguish technical design, personal contribution, measured/illustrative evidence, and limitations. Reproduction steps link to the available source repositories; research without archived inputs is labeled accordingly.
- Numbered chapters now include compact, evidence-labeled storefront previews; neighborhood details and pedestrian rhythm change without driving the visitor’s scrolling. Manual walking remains the default; auto walk is optional.
- The welcome screen and archive provide direct case-study, source, CV (English/Japanese), and contact shortcuts. Switching languages preserves the current project or walk position.
- Lower-resolution panoramas are promoted to full artwork when the visitor approaches; obsolete embedded backgrounds and superseded thumbnail fetches are removed, and offscreen animations pause. In isolated phone-sized local preview tests, the performance patch reduced decoded initial resource bytes from 2,836 KiB to 1,796 KiB; this is not a guaranteed public-network loading time or a measurement of all integrated v22 modules.
- The release uses static GitHub Pages; the InfraWatch live Python reproduction stays local. Run `python verify-portfolio.py` and `node verify-room-state.cjs` for the static and scenario regression checks.
