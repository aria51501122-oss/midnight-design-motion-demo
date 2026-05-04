# Midnight Design Studio — Motion Demo

A motion-enhanced demo of [Midnight Design Studio](https://midnightdesign.studio/), the surface pattern design portfolio of **Tomomi Tanikawa**.

> **Note to Tomomi:** This demo illustrates how motion design could elevate the existing site — same layout, same copy, same imagery. All assets are yours. Artwork would be replaced/updated upon engagement.

## Before / After — What changes with motion

Use the **"Before / After" toggle** (top right corner) to compare:

| Feature | Before — Static | After — Motion |
|---------|-----------------|----------------|
| **Hero logo** | Appears instantly | Glides up on load (power3.out) |
| **Hero byline** | Static text | Character-by-character stagger reveal |
| **Hero background** | Fixed image | Ken Burns — slow 22s zoom loop |
| **Scroll arrow** | Static | Continuous vertical bounce |
| **Pattern reveals** | Instant | Clip-path "peel" from right on scroll entry |
| **Section text** | Static | Line-by-line stagger fade-up |
| **Gallery cards** | Instant grid | Staggered fade-up (0.07s each) |
| **Gallery hover** | No response | Scale 1.05 + lift 8px + shadow + inner zoom |
| **Gallery click** | Nothing | Shared-layout morph to full modal |
| **"Midnight" brand** | Plain text | Accent #6B5B95 + subtle purple glow |
| **Email** | Plain link | Magnetic hover — elastic snap to cursor |
| **Contact background** | Static | Parallax on scroll |
| **Navigation** | Always transparent | Blur backdrop on scroll |
| **Cursor** | System arrow | 40px circle — expands on hover, "VIEW" on images |

## Tech Stack

| Tool | Role |
|------|------|
| Vite + React + TypeScript | Build & framework |
| GSAP + ScrollTrigger | Clip-path reveals, split text, parallax, ken burns |
| Lenis | Physics-based smooth scroll synced with ScrollTrigger |
| Motion (Framer) | Hover micro-interactions, shared-layout modal |
| Tailwind CSS | Brand color palette |

## Color Palette

```
bg            #FAFAF7   warm off-white
ink           #0F0F1A   near-black (blue shift)
ink-soft      #6B6B6B   secondary text
midnight      #1C1C2E   brand accent
midnight-glow #6B5B95   "Midnight" word highlight
botanical     #4A7C59   botanical green
earth         #C4A882   warm earth (email)
```

## Local Development

```bash
npm install
npm run dev
```

## Accessibility

- `prefers-reduced-motion` — all GSAP animations disabled when set
- Mobile — custom cursor disabled (coarse pointer)
- Images have descriptive alt text
