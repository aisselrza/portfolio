# Aysel Rzayeva — Portfolio

A timeless, editorial one-page portfolio for a Product Designer & UX Researcher.
Built to feel calm, premium, and intentional — inspired by Apple, Linear,
Raycast, and Stripe. Motion, typography, and whitespace do the work; there is no
visual noise.

> All copy, project names, companies, and images are **placeholders**. Everything
> is centralised in [`lib/content.ts`](lib/content.ts) so it is trivial to replace.

---

## ✨ Highlights

- **Cinematic hero** — staggered fade + rise + soft-blur entrance.
- **Scroll storytelling** — five project "chapters", each opening as a
  near-full-screen cover that parallaxes, scales down, and resolves into a
  split layout (image left, details right).
- **Lenis smooth scroll** with a shared controller for smooth in-page nav.
- **Custom cursor** that expands to a labelled ring over project imagery
  (fine-pointer devices only).
- **Fully responsive** across 320 → 1920 with fluid `clamp()` typography.
- **Accessible** — semantic HTML, skip link, keyboard nav, visible focus states,
  and full `prefers-reduced-motion` support (animations gracefully disable).

---

## 🧱 Tech Stack

| Concern          | Choice                          |
| ---------------- | ------------------------------- |
| Framework        | Next.js (App Router)            |
| Language         | TypeScript                      |
| Styling          | Tailwind CSS                    |
| Animation        | Framer Motion                   |
| Smooth scroll    | Lenis                           |
| Fonts            | Geist Sans + Geist Mono (`next/font`) |
| Images           | `next/image`                    |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:3000)
npm run dev

# 3. Create a production build
npm run build

# 4. Run the production server
npm start
```

Additional scripts:

```bash
npm run lint        # ESLint (next/core-web-vitals + next/typescript)
npm run typecheck   # tsc --noEmit
```

---

## 🗂 Project Structure

```
app/
  layout.tsx          # Root layout: fonts, metadata, providers, nav, cursor
  page.tsx            # One-page composition of all sections
  globals.css         # Base styles, tokens, reduced-motion rules
  icon.svg            # Favicon
components/
  providers/          # SmoothScrollProvider (Lenis + context)
  ui/                 # Reusable primitives (Reveal, Section, Button, NavLink)
  Navigation.tsx      # Sticky nav (blur-on-scroll) + mobile trigger
  MobileMenu.tsx      # Elegant slide-in menu
  Hero.tsx            # Hero + ScrollIndicator
  SelectedWork.tsx    # Section intro + maps project chapters
  ProjectChapter.tsx  # The scroll-driven cover → split sequence
  About.tsx | Mentorship.tsx | Contact.tsx | Footer.tsx
hooks/
  useMediaQuery.ts    # SSR-safe media queries + fine-pointer helper
lib/
  content.ts          # ← All content lives here (edit this to make it yours)
  motion.ts           # Shared easing, durations, and reveal variants
types/
  index.ts            # Shared domain types
public/images/        # Placeholder cover images
```

---

## 🎨 Customising

- **Content & copy** — [`lib/content.ts`](lib/content.ts).
- **Colours & type scale** — [`tailwind.config.ts`](tailwind.config.ts)
  (single accent colour: `accent` / `--accent`).
- **Motion feel** — [`lib/motion.ts`](lib/motion.ts) (easing + durations).
- **Images** — drop replacements into `public/images/` and update the `image`
  fields in `lib/content.ts` (keep `width`/`height` accurate to avoid layout shift).

---

## 📄 License

Personal portfolio template — free to adapt for your own use.
