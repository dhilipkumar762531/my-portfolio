# DhilipK — Personal Developer Portfolio

A cinematic, responsive personal portfolio website for **Dhilip Kumar K** (Junior Web Developer | Java Developer), built strictly with **HTML5, CSS3, and Vanilla JavaScript** — zero frontend frameworks or build steps required.

## Highlights

- **Floating Code Universe Hero**: Atmospheric deep-obsidian canvas with animated particles, grid depth, purple ambient lighting, oversized editorial typography, 6 holographic Java & web code panels, 8 floating technology badges, subtle typing carets, and mouse-responsive 3D parallax.
- **Modular Static Architecture**: All personal details, skills, academic project technologies, projects, education entries, certification slot, interests, and strengths are centralized in [`js/data.js`](js/data.js).
- **Clear Skill Separation**: Core technical skills are visually distinct from additional technologies used in the academic cybersecurity project. No percentage-based skill bars.
- **Featured Cybersecurity Showcase**: Interactive canvas data-flow network visualization for the *AI-Powered Cyber Incident Detection & Response System* academic project.
- **Honest Configurable Links**: No invented URLs, fake certificates, or fake contact form submissions. Empty profile/repository URLs gracefully copy the username/display name or display a clear notice until configured in `js/data.js`.
- **Animation & Motion**: Uses **GSAP**, **ScrollTrigger**, and **Lenis** via CDN with graceful fallbacks when offline and full `prefers-reduced-motion` support.
- **Responsive Design**: Tailored layouts for Desktop, Laptop, Tablet, and Mobile viewports.

## Project Structure

```text
dk_portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── data.js          # Centralized personal info, skills, projects & URLs
│   ├── main.js          # Dynamic DOM hydration & toast/clipboard utilities
│   ├── animations.js    # Particles, cyber network canvas, GSAP, ScrollTrigger, Lenis
│   ├── cursor.js        # Subtle desktop custom cursor
│   └── interactions.js  # Navbar, mobile menu, tilt cards, magnetic CTAs, skill inspector
├── assets/
│   ├── images/          # Place optional profile photo & real certificate image here
│   ├── icons/
│   │   └── favicon.svg
│   ├── fonts/
│   └── videos/
└── README.md
```

## How to Run Locally

Open `index.html` directly in any modern browser, or serve the folder with any static server:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Updating Your Information

Open [`js/data.js`](js/data.js) and update:

1. **Social Profile URLs**: Fill in `profile.contact.githubUrl` and `profile.contact.linkedinUrl` with your exact profile URLs. Empty strings keep the cards functional as copy-to-clipboard actions.
2. **Project Links**: Fill in `githubUrl` or `liveUrl` inside `projects[0]`, or append new objects to the `projects` array to showcase future work automatically.
3. **Optional Profile Photo**: Place your photo in `assets/images/` and set `profile.profileImage`.
4. **Certificates Drive Link**: Update `certification.driveUrl` and `certification.driveLabel` in `js/data.js` (currently linked to your `Salesforce_Certificates` Google Drive folder).

## Tagline

**DHILIP K — WHERE CREATIVITY MEETS CODE.**
