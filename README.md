# Good Protein — Shopify Theme

A Shopify theme inspired by [goodprotein.ca](https://goodprotein.ca/) — a Canadian plant-based shake brand. Built with vanilla Liquid, modern CSS, and progressive-enhancement JS. Mobile-first and dependency-free.

## Quick preview

Open `preview.html` directly in a browser to see the homepage without a Shopify store. All sections, the cart drawer, the product grid, and responsive behavior work standalone.

## Project layout

```
.
├── assets/
│   ├── theme.css          # Full theme stylesheet (design tokens, layout, components)
│   └── theme.js           # Cart drawer, nav toggle, quantity, AJAX add-to-cart shim
├── config/
│   ├── settings_schema.json   # Theme editor schema (colors, logo, social)
│   └── settings_data.json     # Default theme values
├── layout/
│   └── theme.liquid       # Document shell — loads sections groups + content_for_layout
├── locales/
│   └── en.default.json    # Translatable strings
├── sections/
│   ├── announcement-bar.liquid
│   ├── header.liquid          # Sticky nav with mobile toggle, cart count
│   ├── hero.liquid            # Hero banner with eyebrow / CTA / badge
│   ├── trust-strip.liquid     # Reviews, shipping, guarantee row
│   ├── featured-products.liquid   # 8-flavor grid (configurable blocks)
│   ├── value-props.liquid     # "What's Inside" 6-up grid
│   ├── collection-list.liquid # Three category tiles (shake / protein / wellness)
│   ├── retail-partners.liquid # In-store availability logos
│   ├── recipes.liquid         # Recipe cards (smoothie / bowl / snack)
│   ├── testimonials.liquid    # Customer quote section
│   ├── newsletter.liquid      # Email capture
│   ├── footer.liquid          # 4-column footer + social
│   ├── header-group.json      # Section group: announcement-bar + header
│   └── footer-group.json      # Section group: footer
├── snippets/
│   └── product-card.liquid    # Reusable product card markup
└── templates/
    ├── index.json             # Homepage section composition
    ├── product.liquid         # PDP with variant select, quantity, benefits
    ├── collection.liquid      # Listing page with sort + 14-flavor fallback
    ├── cart.liquid            # Cart page
    ├── page.liquid            # Generic CMS page
    ├── 404.liquid             # Not-found page
    ├── search.liquid          # Search results
    └── customers/
        ├── login.liquid
        ├── register.liquid
        └── account.liquid
```

## Design system

| Token              | Value     | Used for                          |
| ------------------ | --------- | --------------------------------- |
| `--color-primary`  | `#1d6fb8` | Brand blue, links, focus rings    |
| `--color-text`     | `#14202b` | Body copy, buttons                |
| `--color-accent`   | `#f8c8c1` | Pink/coral — newsletter, hero     |
| `--color-surface`  | `#f7f4ee` | Cream — cards, sections           |
| `--font-display`   | Fraunces  | Headings                          |
| `--font-body`      | DM Sans   | Body text                         |

Override any token from the Shopify Theme Editor — see `config/settings_schema.json`.

## Sections featured on the homepage (default order)

1. Hero banner — *Piña Colada is Back*
2. Trust strip — 5★, free shipping, made in Canada
3. Featured products — 14 All-in-One Shake flavors (8 shown by default)
4. Value props — plant protein, vitamins, fibre, probiotics, antioxidants, superfoods
5. Collection list — All-in-One Shake / 32g High-Protein / Functional Wellness
6. Retail partners — Bulk Barn, Avril, Metro, Costco, IGA, Sobeys
7. Recipes — smoothie, bowl, snack
8. Testimonial — *"Honestly the most convenient thing…"*
9. Newsletter — email capture

## Installing on a Shopify store

1. Zip the project root (everything except `preview.html` and `README.md` if you prefer).
2. In your Shopify admin: **Online Store → Themes → Add theme → Upload zip file**.
3. Click **Customize** to tweak colors, logo, and section content in the Theme Editor.

## Local preview without Shopify

```sh
# Just open preview.html in a browser, or serve it:
python -m http.server 8000
# then visit http://localhost:8000/preview.html
```

## Credits

Design and content modeled after [goodprotein.ca](https://goodprotein.ca/) for educational purposes. All trademarks and copy belong to their respective owners — replace product names, copy, and imagery before deploying commercially.
