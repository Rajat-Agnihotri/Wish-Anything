# Wish-Anything 🎂✨

A mobile-first, interactive digital birthday card website that **anyone can customize directly in the browser** and share as a personalized link—no backend or build step required.

## ✨ Features

- **Optional 4-Digit Passcode Lock** — Gate the surprise behind a secret PIN.
- **Floating Hearts & Twinkling Stars Intro** — Personalized greeting with a mascot companion, a **How it works** guide, and a **Make Your Own ✏️** button right on the first screen.
- **Pop All 4 Balloons Mini-Game** — Interactive pastel balloons with pop-burst animations and confetti.
- **Interactive Birthday Cake** — Blow out the candle, watch your mascot cheer, and cut a slice of cake (with **Strawberry Princess**, **Chocolate Fantasy**, or **Galaxy Classic** styles).
- **Bond Traits & Polaroid Memories** — Highlight favorite traits and tap any Polaroid card to open its full story in an accessible modal.
- **Personal Birthday Letter** — Multi-paragraph stationery letter with a pulsing heart seal and replay option.
- **100% Dynamic In-Browser Customizer (`✏️ Customize`)** — Edit themes (**Cute & Sweet**, **Sky Lanterns**, **Lavender**, **Midnight**), names, passcode, mascot, cake flavor, traits, photo memories (via URL or local upload), and letter.
- **Zero-Backend Shareable Links** — Encodes the customized card into the URL hash (`#c=...`) and saves drafts in `localStorage`.
- **Accessible & Motion-Safe** — Built with native `<dialog>`, keyboard focus management, `prefers-reduced-motion` support, and a **Pause motion** toggle.

## 🚀 Quick Start

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser, or serve the folder locally:
   ```bash
   npx serve .
   ```
3. Click **Make Your Own ✏️** (or **Customize**) to personalize the card and click **Copy Shareable Link** to send it to someone special.

## 📁 Project Structure

```text
Wish-Anything/
├── index.html   # Semantic multi-stage card & accessible customizer dialog
├── styles.css   # Themes, animations, Polaroid grid, and responsive layout
├── script.js    # Stage flow, confetti canvas, URL/localStorage state, and customizer
└── README.md    # Project documentation
```

## 🛠️ Tech Stack

- Vanilla HTML5, CSS3 (custom properties, `@starting-style`, native `<dialog>`), and ES6+ JavaScript
- Google Fonts (`Playfair Display`, `Caveat`, `Plus Jakarta Sans`)
