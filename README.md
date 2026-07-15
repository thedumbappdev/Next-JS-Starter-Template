# Next.js Production-Grade Starter Template

A modern, highly optimized Next.js 16 (App Router) starter template designed to kickstart production-grade projects. Pre-wired with Tailwind CSS v4, Shadcn UI (using Base UI primitives), and Framer Motion for high-fidelity animations and micro-interactions.

---

## 🚀 Quick Start

### Prerequisites

Ensure you have **Node.js (v18.x or later)** and **npm** installed.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd Next-JS-Starter-Template
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org) - Server Components by default, optimized static/dynamic rendering.
- **Language**: [TypeScript](https://www.typescriptlang.org) - Strict type checking and autocompletion.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) - Faster compiles, inline themes, and CSS-first configuration.
- **UI Components**: [Shadcn UI](https://ui.shadcn.com) - Interactive components initialized using Headless Base UI primitives.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - Declarative layout animations, mount transitions, and micro-interactions.
- **Icons**: [Lucide React](https://lucide.dev) - Clean, scalable icons.

---

## 📂 Project Directory Structure

The repository follows a clean, decoupled design pattern separating views, styling, configurations, and utilities:

```text
├── app/                  # Routes, layouts, and page views (App Router)
│   ├── layout.tsx        # Global shell layout (loads Inter, Navbar, Footer, globals.css)
│   └── page.tsx          # Home page demonstrating Tailwind, Shadcn, & Framer Motion
├── components/           # UI and shared layout modules
│   ├── motion/           # Reusable Framer Motion wrappers (FadeIn, PageTransition)
│   ├── shared/           # Cross-page structural components (Navbar, Footer)
│   └── ui/               # Tailored Shadcn UI primitives (Button, Card, Input, Dialog)
├── hooks/                # Custom React hooks (e.g. useMounted)
├── lib/                  # Helper utilities and type-safe helpers (e.g. cn)
├── public/               # Static public assets (logos, images, favicons)
└── styles/               # Styling entry points
    └── globals.css       # Tailwind v4 directives and Shadcn-compliant CSS variables
```

---

## 📦 Available Scripts

In the project root, you can run the following scripts:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode at `http://localhost:3000`. |
| `npm run build` | Builds the application for production to the `.next` folder. |
| `npm run start` | Starts the production server after building. |
| `npm run lint` | Runs ESLint to check for syntax and styling errors. |

---

## 🎨 Theme Configuration & Styles

This project uses CSS variables for themes under the Tailwind v4 `@theme` directive, which are completely compatible with Shadcn UI variables. You can easily extend or customize the theme by editing `styles/globals.css`.

### Customizing Colors (CSS Variables)

Open [styles/globals.css](file:///home/dip-kapat/Documents/Projects/prrrrrooooojects/Next-JS-Starter-Template/styles/globals.css) and edit the oklch-based variables to adjust colors for light and dark modes:

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --radius: 0.625rem;
  /* ... */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  /* ... */
}
```

---

## 🎬 Animation Utility Components

### `FadeIn`
Animate components dynamically on mount or when they enter the viewport:
```tsx
import { FadeIn } from "@/components/motion/fade-in";

<FadeIn direction="up" delay={0.2} duration={0.5}>
  <p>This content fades and slides up on viewport entry.</p>
</FadeIn>
```

### `PageTransition`
Wrap page content to enable page transition effects:
```tsx
import { PageTransition } from "@/components/motion/page-transition";

export default function Page() {
  return (
    <PageTransition>
      <h1>Page Content</h1>
    </PageTransition>
  );
}
```
