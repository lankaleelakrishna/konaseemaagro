# Konaseema Agro Products website

Plain HTML, CSS and JavaScript. No build step, database or framework, so it runs on any static or shared hosting.

## Put it live
1. Back up the current site.
2. Upload everything in this folder to the web root (`index.html` at the top level).
3. `about.html` forwards old links to the new story section. If the old site has other pages, forward those too.
4. Turn on HTTPS in the hosting panel.

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000

## Files
| File | What it holds |
|---|---|
| `index.html` | All content, one commented block per section |
| `css/site.css` | Colour and type tokens at the top, then one block per section |
| `js/site.js` | Menu, enquiry form, animation. WhatsApp number and email are on the first lines |
| `js/vendor/` | GSAP 3.15.1, ScrollTrigger, SplitText (free standard licence) |
| `fonts/` | Playfair Display, Manrope, Suranna (SIL Open Font Licence), self-hosted |

## Enquiries
The form writes a message and opens it in WhatsApp or email, ready to send. There is no server to maintain and nothing is stored. To collect enquiries in a database or inbox instead, post the form to your own endpoint from the `submit` handler in `js/site.js`.

## Replace the images with real photographs
Every picture is an original 3D render made for this site. None shows the real factory, staff or packaging, and the bottle has no label on purpose. Save your photo as WebP under the same names (large and small) and the page picks it up.

| Files | Shoot this | Shape |
|---|---|---|
| `oil.webp`, `oil-640.webp` | VelVish 500 ml bottle, plain dark green background. **Do this one first** | 1200 x 1320 |
| `powder`, `baby`, `bulk` (+ `-640`) | The real packs, plain beige background | 1000 x 1070 |
| `crack`, `milk`, `spin`, `final` (+ `-800`) | Each step at the unit: coconuts, milk, centrifuge, bottling | 1440 x 1080 |
| `hero`, `hero-1100`, `hero-m`, `hero-m-560` | Local grove at sunrise, landscape and portrait | 1920 x 1080, 840 x 1400 |
| `story`, `story-1000`, `canopy`, `macro` (+ `-640`) | Canal or grove, palms from below, a halved coconut | see `index.html` |

Convert: `cwebp -q 80 -resize 1200 0 photo.jpg -o oil.webp`

## Where each fact came from
| On the site | Source |
|---|---|
| VelVish brand, 2019 start, young engineer, cold process, hygiene, leak-proof packing, "100% natural and chemical free" | The existing konaseemaagro.in text |
| Phones, email, address | Existing site and Facebook page |
| Pack sizes, baby oils, map point | The company's ExportersIndia listing |
| Half of AP's coconut, 96,336 acres, two thirds of people, supplier listing, flakes and burfi | Konaseema district administration, One District One Product page |

Left out on purpose: prices, medical or weight-loss claims, baby age advice, FSSAI and GST numbers, awards, reviews.
