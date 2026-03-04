# Template Analysis Report: praxiscasion.com

## Overall Template Score: **15/100**
*(0 = Completely unique, bespoke design | 100 = Obviously generic template)*

**Verdict: Custom-built website with minimal template characteristics. This is a bespoke design with intentional, industry-specific customization.**

---

## Detailed Breakdown by Category

### 1. Component Library Usage: **5/100** (Highly Custom)
| Indicator | Finding | Score |
|-----------|---------|-------|
| shadcn/ui components | **NOT USED** - No `/components/ui/` directory exists | 0/25 |
| Radix UI primitives | Installed but used for custom components only | 5/25 |
| Custom components | Navigation, WorldClocks, Footer all custom-built | 5/25 |
| Form handling | Custom implementation without shadcn/ui forms | 5/25 |

**Evidence:**
- No `components/ui/button.tsx`, `input.tsx`, etc. typical of shadcn/ui projects
- Form inputs are native HTML with custom Tailwind classes
- Custom `WorldClocks` component with SVG analog clocks is unique

### 2. Color Palette & Theming: **10/100** (Heavily Customized)
| Indicator | Finding | Score |
|-----------|---------|-------|
| Default Tailwind colors | NOT used - Custom OKLCH color space | 2/25 |
| Custom dark-first theme | Yes - "intentional darkness as discipline" | 2/25 |
| Accent color | Custom oxide/rust orange (`oklch(0.55 0.12 45)`) | 3/25 |
| Color philosophy | Documented design intent in CSS comments | 3/25 |

**Evidence from globals.css:**
```css
/* Praxis Casion - Dark-First Theme */
/* Deep charcoal/slate backgrounds, warm off-white text, oxide accent */
--background: oklch(0.13 0.005 250);     /* Deep charcoal */
--foreground: oklch(0.93 0.01 85);       /* Warm off-white */
--accent: oklch(0.55 0.12 45);           /* Oxide/rust orange */
```

This is NOT the default Tailwind slate/gray/zinc palette.

### 3. Typography: **20/100** (Mixed - Some Common Choices)
| Indicator | Finding | Score |
|-----------|---------|-------|
| Sans-serif font | Inter (common but industry standard) | 10/25 |
| Serif font | Playfair Display (more distinctive) | 5/25 |
| Monospace | Geist Mono (modern choice) | 5/25 |

**Evidence:**
```typescript
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
```

Using Inter docks some points (it's the most common Google Font), but pairing with Playfair Display shows intentional design.

### 4. Layout Patterns: **25/100** (Standard but Customized)
| Indicator | Finding | Score |
|-----------|---------|-------|
| Hero section | Present but with custom content | 5/25 |
| Features grid | Custom "Capabilities" with numbered cards | 5/25 |
| Principles section | Custom 2-column layout | 5/25 |
| CTA section | Unique "World Clocks" feature | 5/25 |
| Footer | Standard 3-column but custom content | 5/25 |

**Evidence of Customization:**
```tsx
{/* Unique World Clocks - Situation Room aesthetic */}
<div className="mb-12">
  <WorldClocks />  {/* Custom component - NOT from any library */}
</div>
```

The layout follows a standard B2B structure but with significant custom elements.

### 5. Content & Branding: **5/100** (Highly Specific)
| Indicator | Finding | Score |
|-----------|---------|-------|
| Industry focus | Defense/Government contracting (niche) | 1/25 |
| Messaging | Unique value proposition | 2/25 |
| Military references | NORAD, PACOM, NATO HQ timezones | 1/25 |
| US Flag banner | Custom SVG implementation | 1/25 |

**Evidence:**
```tsx
const clocks = [
  { label: "WASHINGTON D.C.", timezone: "America/New_York", abbrev: "EST" },
  { label: "UTC/ZULU", timezone: "UTC", abbrev: "Z" },
  { label: "NORAD", timezone: "America/Denver", abbrev: "MST" },
  { label: "NATO HQ", timezone: "Europe/Brussels", abbrev: "CET" },
  { label: "PACOM", timezone: "Pacific/Honolulu", abbrev: "HST" },
];
```

This content is **impossible** to find in a generic template.

### 6. Technical Architecture: **15/100** (Modern & Custom)
| Indicator | Finding | Score |
|-----------|---------|-------|
| i18n implementation | Full next-intl with locale routing | 3/25 |
| Accessibility | SkipLink, AriaAnnouncer components | 3/25 |
| Error handling | Global error boundaries | 3/25 |
| Theme system | Custom dark-first with CSS variables | 3/25 |
| No tailwind.config | Uses CSS-based Tailwind v4 config | 3/25 |

**Evidence:**
```typescript
// No tailwind.config.ts - uses globals.css with @theme inline
@theme inline {
  --font-sans: var(--font-inter), 'Inter', system-ui, sans-serif;
  --font-serif: var(--font-playfair), 'Playfair Display', Georgia, serif;
  // ... custom theme variables
}
```

---

## Specific Examples

### What Makes It UNIQUE (Not Template-Like):

1. **Custom World Clocks Component**
   - Analog SVG clocks with real-time updates
   - Military/Defense industry timezone labels
   - Situation room aesthetic

2. **US Flag Banner**
   - Hand-coded SVG with proper flag proportions
   - Government contracting branding

3. **Dark-First Design Philosophy**
   - Documented in CSS: "intentional darkness as discipline"
   - OKLCH color space for perceptual uniformity

4. **Industry-Specific Content**
   - "Enterprise Readiness," "Venture Integration"
   - "Bias for Action," "Speed with Discipline" principles
   - Defense technology terminology throughout

5. **Custom Form Implementation**
   - No shadcn/ui form components
   - Native inputs with bespoke styling
   - Custom validation and submission handling

### What Has MINOR Template Characteristics:

1. **Inter Font** - Most common choice in modern web (but paired with Playfair)
2. **Standard B2B Layout** - Hero → Features → CTA → Footer (but heavily customized)
3. **Tailwind CSS** - Common utility framework (but v4 with custom config)
4. **Next.js App Router** - Standard framework choice

---

## Summary

| Category | Score | Weight | Weighted |
|----------|-------|--------|----------|
| Component Library | 5/100 | 20% | 1.0 |
| Color Palette | 10/100 | 20% | 2.0 |
| Typography | 20/100 | 15% | 3.0 |
| Layout Patterns | 25/100 | 15% | 3.75 |
| Content & Branding | 5/100 | 20% | 1.0 |
| Technical Architecture | 15/100 | 10% | 1.5 |
| **FINAL SCORE** | | | **~15/100** |

### Conclusion

The **Praxis Casion website scores 15/100 on the template scale**, making it a **highly customized, bespoke design**. While it uses common technologies (Next.js, Tailwind CSS, Inter font), the implementation is specifically tailored to a defense technology/government contracting brand with:

- Unique dark-first aesthetic
- Custom components (World Clocks, US Flag banner)
- Industry-specific content and terminology
- No reliance on shadcn/ui or other component libraries
- Custom color palette using OKLCH color space
- Military timezone references

This is definitively **not a generic template** - it's a purpose-built website for a specific brand in the defense contracting industry.

---

*Generated: March 2026*
