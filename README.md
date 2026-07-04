# AI Mastery Certification Course

An interactive, high-end web curriculum hub containing 18 chapters of masterclasses, walkthroughs, hands-on tasks, and evaluation checklists covering today's most powerful artificial intelligence tools.

![AI Mastery Crystalline Globe](three.png)

---

## 🚀 Key Highlights & Interactive Features

- **Crystalline WebGL Globe**: A beautiful, mouse-tracked 3D animation using Three.js as an abstract representation of node neural networks.
- **Persistent Color Themes**: Live customizable presets (Quantum Indigo, Cyberpunk Nebula, Neon Horizon, Forest Aurora) that apply instantly across all pages and persist in `localStorage`.
- **Dynamic Learning Roadmap**: A slide-out timeline widget that tracks checkmark progress per chapter dynamically using URL parsing, updating progress status rings dynamically.
- **Responsive Design System**: Custom glassmorphic cards (`.glass-card`), high-end hover glows (`.premium-glow`), and viewport intersection animators built with clean CSS transitions and Tailwind utility classes.

---

## 🌐 The Three.js Crystalline Globe (How it works)

The interactive visualization on the home page is created using a custom-configured Three.js scene rendered inside `index.html`. Here is a breakdown of the animation logic:

### 1. Scene Construction & Nodes
A central `THREE.Group` contains two core geometric meshes:
- **Central Core Node**: An `IcosahedronGeometry(0.8, 1)` styled with a metallic, glowing material (`MeshStandardMaterial` with custom roughness, metalness, and emissive settings).
- **Outer Orbiting Shells**: Multiple `IcosahedronGeometry(1.5, 0)` wireframe meshes, scaled slightly differently, that rotate independently to form the abstract crystalline casing.
- **Node Constellation**: A `Points` field of 120 randomized orbit coordinates mapped on a sphere radius of 2.2 to 3.7 using spherical coordinates ($\phi$ and $\theta$).

### 2. Interaction & Dynamics
- **Mouse Tracking**: Listens to mouse position inside the canvas boundary, mapping coordinates to target variables with a low-pass easing filter (`targetX += (mouseX - targetX) * 0.08`) for smooth lag-rotations.
- **Interactive Pulsing Click**: Mouse-clicks trigger scale updates (`targetScale = 1.35`) and dynamically randomize standard and emissive hex colors.
- **Unified Theme Customizer Sync**: When a user switches color themes via the header dots, a global helper function updates the Three.js materials in real-time to match the active palette:
  ```javascript
  window.updateThreeJsColors = function(primaryHex, secondaryHex) {
      material.color.set(primaryHex);
      core.material.color.set(secondaryHex);
      starsMaterial.color.set(secondaryHex);
  };
  ```

---

## 📂 Project Architecture

```text
Ai certification course/
├── assets/
│   ├── shared.css          # Core CSS variables, glassmorphism, animations
│   ├── tailwind-config.js  # Modular Tailwind design tokens (shared dynamically)
│   └── shared.js           # Shared behavior: routing, theme, roadmap, progress observer
├── index.html              # Curriculum Main Dashboard Hub
├── chapter-01.html         # Day 01: ChatGPT
├── chapter-02.html         # Day 02: Claude
...
└── chapter-18.html         # Day 18: Kling AI
```

### Static Modularization
Every page loads a slim core stack. The HTML pages only contain the content structure. Header navbars, progress states, color controls, scroll triggers, and styles are wired by linking files inside `assets/`:

1. **CSS Variables & Custom Styles**: Loaded via `<link rel="stylesheet" href="assets/shared.css">`.
2. **Tailwind Config override**: Loaded before CDN runtime using `<script src="assets/tailwind-config.js"></script>`.
3. **Behavioral Code**: Loaded once at body-close using `<script src="assets/shared.js" defer></script>`.

---

## 🛠️ Run & Developer Setup

To launch the static web application locally, start a local HTTP server:

```bash
# Start serve on port 3000
npx serve . -l 3000
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.
