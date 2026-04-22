# Elevator — Vizualiiz Challenge (2016)

A small, self-contained elevator simulation built in vanilla JavaScript, HTML and CSS. Originally created in **2016** as an entry to the *Vizualiiz* front-end coding challenge.

Live domain (historical): `vizualiizchallenge.xaviro.com`

## Description

The app simulates a 10-floor elevator (Ground + 1–9). The user can:

- Call the elevator from any floor using the up/down arrow buttons.
- Request a target floor from inside the elevator using the numeric keypad.
- Watch the elevator move in real time with a directional status bar, a pause indicator when doors "open", and a side animation showing the cabin moving between floors.

Multiple button presses are queued and served in the order they were requested.

## Features

- 10-floor elevator control panel (external + internal buttons)
- Live status bar with current floor and direction arrows
- Pause indicator simulating the doors opening at each stop
- Side-view animation of the elevator cabin moving between floors
- Request queue so overlapping button presses are handled in order
- "This is floor N" feedback message when the elevator is already on the requested floor
- Button highlight states that clear once the elevator reaches the floor

## Technologies

- HTML5
- CSS3 (flexbox layout, transitions, CSS triangle arrows)
- Vanilla JavaScript (ES5, no frameworks, no build step)

No dependencies, no bundler — just three static files.

## What this project demonstrates

This piece is from the **early web-development stage** of the author's career (2016). It demonstrates:

- Comfort with the DOM API without relying on jQuery or a framework.
- Basic state management (request queue, current floor, timer flag) in plain JavaScript.
- Use of closures inside loops to correctly bind per-floor click handlers.
- CSS-only UI elements (arrow buttons drawn with borders, no images).
- Separation of concerns across `index.html`, `style.css`, and `app.js`.

It is intentionally kept at its original scope and era — a focused front-end coding challenge, not a production system.

## Project structure

```
.
├── index.html      # Markup for status bar, floors, elevator keypad, animation
├── style.css       # Layout, colors, CSS-drawn arrows, transitions
├── app.js          # Button wiring, request queue, movement timer, UI updates
├── netlify.toml    # Netlify static-site configuration
├── CNAME           # Legacy custom-domain file (GitHub Pages era)
└── README.md
```

## Running locally

It is a fully static site — open `index.html` directly in a browser, or serve the folder:

```bash
# Python 3
python3 -m http.server 8000

# Node (if http-server is installed globally)
npx http-server . -p 8000
```

Then visit http://localhost:8000.

## Deploying to Netlify

The repository already ships with a `netlify.toml` that publishes the project root as a static site. No build step is required.

1. Push this directory to a Git repository.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Accept the detected settings (publish directory: `.`, build command: none).
4. Deploy.

Alternatively, drag-and-drop the project folder onto the Netlify dashboard for an instant deploy.

## Year

**2016**
