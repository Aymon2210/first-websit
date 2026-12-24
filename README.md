# Aymon Tousif — Portfolio

[Live portfolio](https://aymon2210.github.io/first-websit/) · [Project and skills directory](https://aymon2210.github.io/first-websit/#projects)

A personal technology portfolio set in an illustrated Tokyo nightscape. A native scroll-controlled walk animates an eight-frame cel-style character, pans through four painted environments and reveals eight destinations one at a time. Visitors can enter a destination, return to their previous position or go straight to the project directory. The site includes four interactive evidence replays, detailed technical case studies, two research write-ups, and skills, education and experience profiles.

## Projects

- [ShiftFlow](https://github.com/Aymon2210/shiftflow): workforce scheduling and constraint optimization. [Live demo](https://aymon2210.github.io/shiftflow/) · [Case study](https://aymon2210.github.io/first-websit/#shiftflow-details).
- [InfraWatch](https://github.com/Aymon2210/infra-watch): infrastructure monitoring and incident response. [Live dashboard](https://aymon2210.github.io/infra-watch/) · [Case study](https://aymon2210.github.io/first-websit/#infrawatch-details).
- [Haul-E](https://github.com/SaraFahmida/haul-e): collaborative inventory validation and meal planning prototype. [Case study](https://aymon2210.github.io/first-websit/#haule-details).
- [Interview Universe](https://github.com/SaraFahmida/interview-universe): collaborative CV-analysis and interview preparation application. [Case study](https://aymon2210.github.io/first-websit/#interview-details).
- [Grameenphone forecasting](https://aymon2210.github.io/first-websit/#telecom-forecasting): academic comparison of single-company and competitor-informed forecasting approaches.
- [Tokyo property prices](https://aymon2210.github.io/first-websit/#tokyo-property): joint academic research using historical sale prices and a baseline.

[Technical skills](https://aymon2210.github.io/first-websit/#skills) · [Education and experience](https://aymon2210.github.io/first-websit/#about) · [GitHub profile](https://github.com/Aymon2210)

The project pages distinguish individual and team contributions, verified evidence, limitations, and ongoing learning. Interactive scenes replay documented or illustrative scenarios; original demonstrations and code are linked separately. No live endpoint probing, optimization or external AI requests are executed by the portfolio.

## Development

The site is static HTML/CSS/JavaScript with relative WebP assets and no external JavaScript dependency or audio. GitHub Pages serves the repository root. Open `index.html` in a browser or use a local static HTTP server. Native scrolling, keyboard-accessible previous/next controls, reduced-motion support, and portrait-specific street artwork support different viewing preferences. Scroll position selects a walk-cycle frame, camera position and active destination using requestAnimationFrame; no wheel or touch input is intercepted. The illustrated character and scenes are original art assets.

Design reading: [Herdl — Samuel Day scroll-led portfolio](https://herdl.com/inside-the-mind-of-samuel-day/) and [MDN — Scroll progress animations](https://developer.mozilla.org/en-US/blog/scroll-progress-animations-in-css/).

