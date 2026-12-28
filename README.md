# Albert Amedzi — Portfolio

A hand-built personal portfolio for Albert Amedzi, a 20-year-old developer learning fullstack. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step, just the fundamentals.

## ✨ Features

- Dark / Light mode — Theme toggle with localStorage persistence and system preference detection.
- Custom 4-square logo — The brand mark is a 2×2 grid of gradient squares, used in both the navbar and footer.
- Animated hero sphere — A 3D Fibonacci sphere of skills rendered on `<canvas>`, with pointer-reactive rotation.
- Terminal typing effect — A "code editor" card that types out a TypeScript-style developer object.
- Honest skill bars — Animated progress bars split into Core and Learning groups.
- Project showcase — Cards with status badges (Shipped / Building / In Progress / Planned), tags, and links.
- Journey timeline — A vertical timeline from HTML & CSS to Docker, Git workflows & DSA.
- Practice log — A 12-week GitHub-style contribution heatmap.
- Contact section — WhatsApp, Email, GitHub, and LinkedIn links, plus a validated contact form that opens the user's mail client.
- Responsive & accessible — Mobile-first layout, keyboard-friendly navigation, prefers-reduced-motion support, and semantic markup.

## 🧰 Tech Stack

### Layer Tools

- Markup HTML5
- Styling CSS3 (custom properties, Grid, Flexbox, clamp())
- Scripting Vanilla JavaScript (ES6+)
- Graphics Canvas 2D
- Fonts Space Grotesk, Inter, JetBrains Mono, Instrument Serif (Google Fonts)
- Images Unsplash placeholders
- Icons Inline SVG
- Storage localStorage (theme preference)
- Skills in progress: TypeScript, Tailwind CSS, Express, REST APIs, SQL, PostgreSQL, Docker, Git workflows, DSA.

## 📁 Project Structure

```text
.
├── index.html
├── styles
        ├── styles.css
        ├── coming-soon.css
├── scripts
        ├── script.js
        ├── coming-soon.js
└── README.md # This file
```

Everything lives in index.html, style.css and script.js.

## 🚀 Getting Started

1. Clone or download this repository.
2. Open index.html in any modern browser.
3. That's it — no npm install, no build step, no dependencies.

### Optional: local server

bash

### Python 3

python -m http.server 8000

### Node.js

npx serve .
Then visit `http://localhost:8000`.

🎨 Customization
Theme colors
All colors are defined as CSS custom properties at the top of the `<style>` block:

```css
:root,
[data-theme="dark"] {
  --bg: #070a10;
  --blue: #5b8cff;
  --mint: #3dffb0;
}
```

```css
[data-theme="light"] {
--bg: #F4F7FC;
/_ ... _/
}
```

Change these tokens to re-skin the entire site.

## Skills

- Skill percentages live in two places:
- Skill bars — in the #skills section:

html
`<span class="skill__fill" data-level="88"></span>`
Hero sphere — in the SKILLS array inside the skillSphere() IIFE:

```js
const SKILLS = [
  { name: "JavaScript", status: "core" },
  { name: "TypeScript", status: "core" },
  // ...
];
```

## Projects

Each project is an `<article class="project">` inside #projects. To add one, copy a card and update:

- src — image URL
- alt — image description
- status badge class (--shipped, --building, --progress)
- title, description, tags
- href on .project\_\_link

## Contact details

Update these in the #contact section and footer:

Channel Location Current value
WhatsApp `https://wa.me/23355661872` `+233 55 661 872`
Email `mailto:albertamedzi646@email.com` `albertamedzi646@email.com`
GitHub `https://github.com/` `https://github.com/Albee-Junior`
LinkedIn `https://www.linkedin.com/` `https://www.linkedin.com/in/albert-amedzi-92a363343`
The contact form opens the visitor's default mail client with a prefilled subject and body. To use a backend service (Formspree, EmailJS, etc.), replace the window.location.href line in the contactForm() IIFE.

## 🖼️ Images

Placeholder images are sourced from Unsplash. Each `<img>` has an onerror handler that falls back to a gradient background if the image fails to load.

To use your own screenshots, replace the src attributes in #about and #projects.

## ♿ Accessibility

- Semantic landmarks (header, nav, main, section, footer)
- aria-label, aria-expanded, and aria-controls on interactive controls
- Visible :focus-visible outlines
- prefers-reduced-motion disables animations and typing effects
- Sufficient color contrast in both themes

## 📱 Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Uses IntersectionObserver, CSS custom properties, and backdrop-filter — all widely supported.

## 📄 License

This project is personal portfolio code. Feel free to use the structure as inspiration, but please replace the content, images, and personal details with your own.

## 👤 Author

Albert Amedzi
WhatsApp: `+23355661872`
Email: `albertamedzi646@email.com`
GitHub: `https://github.com/Albee-Junior`
LinkedIn: `https://www.linkedin.com/in/albert-amedzi-92a363343`
Still learning, still building.
