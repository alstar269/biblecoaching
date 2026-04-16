# Design System Strategy: The Digital Sanctuary

## 1. Overview & Creative North Star
**Creative North Star: "The Modern Hearth"**

This design system moves away from the clinical, cold nature of traditional healthcare apps. Instead, it embraces the warmth of a retreat—a digital "basecamp" where Gen Z users feel safe, heard, and grounded. We achieve this through **Organic Layering** and **Intentional Softness**. 

By breaking the rigid, boxy layouts of standard SaaS products, we utilize asymmetrical compositions and overlapping "paper-on-glass" surfaces. This creates a sense of tactile depth that feels more like a physical journal or a warm lodge than a mobile application. We prioritize breathing room over information density, ensuring every interaction feels like a deep breath.

---

## 2. Colors & Materiality
The palette is a sophisticated "Golden Hour" spectrum, utilizing warm ochres (`primary`), forest moss (`secondary`), and sun-drenched ambers (`tertiary`).

- **The "No-Line" Rule:** 1px solid borders are strictly prohibited for defining sections. Structure must be created through background shifts. Place a `surface-container-low` section against a `surface` background to define boundaries.
- **Surface Hierarchy & Nesting:** Treat the UI as a series of stacked, organic sheets. 
    - **Base:** `surface` (#fcf9f4)
    - **Floating Elements:** `surface-container-lowest` (#ffffff)
    - **Recessed Areas:** `surface-container-high` (#ebe8e3)
- **The "Glass & Gradient" Rule:** To evoke the morning mist of a basecamp, use Glassmorphism for navigation bars and floating action buttons. Apply `surface` at 70% opacity with a `20px` backdrop blur.
- **Signature Textures:** Use subtle linear gradients for primary CTAs, transitioning from `primary` (#a83820) at the bottom-left to `primary-container` (#f26d50) at the top-right. This provides a "glow" that flat colors cannot replicate.

---

## 3. Typography
We use a dual-typeface system to balance professional authority with approachable warmth.

- **Display & Headlines (`plusJakartaSans`):** These are our "Voice." The wide apertures and modern geometric shapes of Plus Jakarta Sans feel optimistic and high-end. Use `display-lg` for hero moments with tight letter-spacing (-2%) to create an editorial, magazine-like impact.
- **Body & Labels (`beVietnamPro`):** Our "Listener." Be Vietnam Pro offers exceptional legibility at small sizes. Its clean, slightly tech-forward rhythm appeals to Gen Z’s digital-native sensibilities while maintaining a friendly, human tone.
- **The "High-Contrast" Scale:** Avoid mid-sized text soup. Pair a large `headline-lg` with a much smaller `body-md` to create clear visual hierarchy and a sophisticated editorial rhythm.

---

## 4. Elevation & Depth
In this system, depth is "felt," not "seen." We use **Tonal Layering** instead of structural lines.

- **The Layering Principle:** To lift a card, do not reach for a shadow first. Instead, place a `surface-container-lowest` card on a `surface-container` background. The subtle shift from #ffffff to #f0ede8 creates a soft, natural lift.
- **Ambient Shadows:** When elevation is required (e.g., a floating "Talk to Coach" button), use a "Sunlight Shadow." Use the `on-surface` color at 5% opacity with a `32px` blur and an `8px` Y-offset. This mimics natural light rather than a digital drop-shadow.
- **The "Ghost Border" Fallback:** If accessibility requires a container edge, use `outline-variant` at 15% opacity. It should be felt as a whisper of an edge, never a hard stop.
- **Glassmorphism:** Use for overlays. A `surface-variant` color with a heavy blur allows the "sunset" tones of the background to bleed through, maintaining the user’s context and reducing cognitive load.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary-container`), `xl` (3rem) rounded corners. White text (`on-primary`). 
- **Secondary:** `surface-container-highest` fill with `primary` text. No border.
- **Tertiary:** Purely typographic using `label-md` in `tertiary` color, paired with a small 4px "dot" indicator.

### Cards & Discovery
- **The Rule of No Dividers:** Content within cards must be separated by `1.5rem` of whitespace or a `surface-container-low` sub-block. Never use a horizontal line.
- **Corner Radii:** Standard cards use `lg` (2rem). Actionable modals use `xl` (3rem). Small UI elements like tags use `sm` (0.5rem).

### Input Fields
- **Atmospheric Inputs:** Fields should use `surface-container-low` with a `none` border. On focus, the background shifts to `surface-container-lowest` and a subtle `primary` ghost border (20% opacity) appears.

### Signature Component: The "Reflection Chip"
- Used for mood tracking. Large, pill-shaped (`full` roundedness) interactive elements that use `secondary-container` backgrounds. They should feel tactile and "squishy," inviting touch.

---

## 6. Do's and Don'ts

### Do
- **Do** use asymmetrical margins. A larger left-hand gutter for headlines creates a custom, high-end feel.
- **Do** overlap elements. Let a photo of a forest slightly overlap the edge of a text card to break the "web template" grid.
- **Do** prioritize "Natural Motion." Transitions should be slow and ease-out, mimicking the pace of a nature retreat.

### Don't
- **Don't** use pure black (#000000). Use `on-surface` (#1c1c19) for all text to keep the "warmth" intact.
- **Don't** use 100% opaque borders. They create visual "noise" that contradicts the calming mission of the app.
- **Don't** use standard Material Design "Floating Action Buttons" (FABs). Instead, use wide, pill-shaped buttons that feel integrated into the bottom navigation area.
- **Don't** crowd the screen. If you're unsure if there's enough space, double the padding. High-end design is defined by what you leave out.