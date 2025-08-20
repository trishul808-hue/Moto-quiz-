# AutoQuiz Pro

AutoQuiz Pro is a lightweight Progressive Web App (PWA) quiz about automobiles — cars, planes, bikes and trains. It awards **1 XP 🚘** for each correct answer (shows ✅️) and a ❌️ for wrong answers. It works offline, supports Add-to-Home-Screen, and is perfect for publishing on GitHub Pages or converting to an APK via PWABuilder.

## Quick Start (GitHub Pages)
1. Create a new GitHub repository and upload the contents of this folder.
2. In **Settings → Pages**, set the branch to **main** and the folder to **/** (root).
3. Visit your GitHub Pages URL. You should be prompted to install the app.

## Convert to APK (Optional)
Use https://www.pwabuilder.com → enter your GitHub Pages URL → Android package → download the APK or Android Studio project.

## Project Structure
- `index.html` — app shell
- `style.css` — UI theme (dark, card layout like the reference screenshot)
- `app.js` — single-page app logic (score, XP, streak, categories)
- `data/questions.js` — quiz content
- `manifest.webmanifest` — PWA manifest
- `sw.js` — service worker for offline caching
- `assets/icons/` — app icons & logo (generated)
