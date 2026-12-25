# Aymon Tousif — Portfolio

[Live portfolio](https://aymon2210.github.io/first-websit/) · [Project directory](https://aymon2210.github.io/first-websit/#projects) · [Career profile / printable CV](https://aymon2210.github.io/first-websit/recruiter.html) · [日本語](https://aymon2210.github.io/first-websit/recruiter.html?lang=ja)

An illustrated Tokyo nightscape with a native scroll-controlled, eight-frame walking character, with nine distinct street backgrounds (arrival and eight destinations). Visitors can explore eight destinations, enter project rooms, return to their previous walk position, or open the main projects immediately from the home screen. The career profile is available in English and Japanese, including a browser print/PDF layout.

## Projects

- [ShiftFlow](https://github.com/Aymon2210/shiftflow): workforce scheduling and constraint optimization. [Live demo](https://aymon2210.github.io/shiftflow/) · [Case study](https://aymon2210.github.io/first-websit/#shiftflow-details).
- [InfraWatch](https://github.com/Aymon2210/infra-watch): investigation of real, isolated local failures. [Measured evidence workbench](https://aymon2210.github.io/infra-watch/) · [Case study](https://aymon2210.github.io/first-websit/#infrawatch-details).
- [Haul-E](https://github.com/SaraFahmida/haul-e): collaborative inventory validation and meal planning prototype. [Case study](https://aymon2210.github.io/first-websit/#haule-details).
- [Interview Universe](https://github.com/SaraFahmida/interview-universe): collaborative CV-analysis and interview preparation application. [Case study](https://aymon2210.github.io/first-websit/#interview-details).
- [Grameenphone forecasting](https://aymon2210.github.io/first-websit/#telecom-forecasting): academic comparison of single-company and competitor-informed forecasting.
- [Tokyo property prices](https://aymon2210.github.io/first-websit/#tokyo-property): joint academic research using historical transactions and a baseline.

The project pages distinguish personal learning prototypes, collaborative work, verified evidence and limitations. InfraWatch presents actual recorded synthetic local request measurements and correlated traces from three controlled drills. The portfolio itself runs no live endpoint probing, optimization or external AI requests.

## Development

The website is buildless HTML/CSS/JavaScript, with no external JavaScript dependency or audio. GitHub Pages serves the repository root.

- `index.html`: semantic portfolio scenes and project details.
- `portfolio.css`: original scene, typography and continuous-scroll styles.
- `recruiter-upgrade.css`: destination-specific materials, quick project links, measured evidence UI, responsive and reduced-motion refinements.
- `living-city.css`: district-specific atmosphere, rain, steam, puddle ripples, passing light and drifting leaves; reduced-motion support.
- `portfolio-living-v7.js`: scene navigation, project replays, native scroll-driven camera and eight-frame walking animation with time-based visual smoothing. Street plates are decoded ahead of travel and only the current pair is rendered; stopping between chapters completes the dissolve without changing real scroll position. Project interiors load on demand.
- `city-*.webp`: six original themed street illustrations and compressed portrait crops.
- `incident-evidence.js`: data from [InfraWatch's measured incident lab](https://github.com/Aymon2210/infra-watch/tree/main/incident-lab), containing synthetic requests only. It is a recorded replay, not a live service.
- `recruiter.html`, `profile.css` and `profile.js`: accessible standalone bilingual career profile, with print styling.

Open `index.html` in a browser or serve the repository root with a local static HTTP server. Keyboard-accessible previous/next controls supplement native wheel and touch scrolling. The site supports reduced motion, portrait-specific street artwork and direct hash links. The illustrated character and scenes are original art assets.

Design reading: [Herdl — Samuel Day scroll-led portfolio](https://herdl.com/inside-the-mind-of-samuel-day/) and [MDN — Scroll progress animations](https://developer.mozilla.org/en-US/blog/scroll-progress-animations-in-css/).
