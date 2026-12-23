# DESIGN.md: Excel57

The design plan for this site. Change this file before changing the code.
Plan approved by the user on 2026-12-23.

## Brief
- **For:** Excel57 Limited, a Yango partner in Accra and Kumasi.
- **Who visits:** people who want to drive, car owners, investors, and riders. Mostly on phones.
- **Main action:** choose a route, then send the WhatsApp form.
- **Quality in one line:** reads as fast as a road sign, and answers honestly once you stop to look.

## Direction: "Pick your route"
- **Idea:** the site is a set of road signs. Purple sign panels with an inset white border, painted road lettering, one junction diagram.
- **Signature:** the junction board. Four real links sit on four arrows that leave one trunk road. The chosen arrow lights up crimson. Each sub-page repeats a small junction with its own arrow lit, so it doubles as "you are here".
- **Tools:** hand-built CSS and SVG. No UI library.

## Type
| Role | Family | Weight | Why |
|---|---|---|---|
| Sign lettering, headings | Barlow Condensed | 600 | Drawn from highway signs and number plates |
| Reading text, controls | Barlow | 400, 600 | Same family, so signs and text agree |

Self-hosted woff2, OFL licence in `app/fonts/OFL.txt`. Not Overpass: the user rejected it on an earlier site.

## Colour tokens
| Token | Value | Used for | Contrast |
|---|---|---|---|
| `--ground` | #E4E7EB | page (concrete) | |
| `--paper` | #FFFFFF | forms, report sheet | |
| `--text` | #1C1B21 | text | 13.8 on ground |
| `--muted` | #50505A | secondary text | 6.4 on ground |
| `--sign` | #2F1B4B | sign face | 15.2 with white |
| `--sign-deep` | #211235 | footer | |
| `--on-sign-soft` | #D6CFE2 | secondary text on signs | 10.1 |
| `--action` | #C42E57 | main button only | 5.4 with white |
| `--route` | #E8476F | lit arrow, graphics only | 4.0 on sign |
| `--asphalt` | #2B2C31 | road bands | 13.9 with white |

Logo file is untouched and always sits on a light ground.

## Space, shape, motion
- Space: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Radii: 4 (controls), 14 (signs; the inset border is 8). No pills, no shadows, no gradients for colour.
- Motion (revised 2026-12-23, the user found scrolling too static). Everything moves as if you are driving the page:
  - Home sign leans over you as you pass under it. Painted road words stretch as you approach.
  - A car drives each road of steps with your scroll, laying the dashes and lighting each number it passes.
  - The driver quote lights word by word. Headings arrive from the left, details from the right. Sign panels stand up. The report fills in and its stamp lands.
  - Arrows grow out of the trunk when a page opens.
  - `components/Motion.tsx` drives it with no library. Off for reduced motion, and the page is complete without JavaScript.

## Bans
No cream, no small spaced capitals above headings, no numbered cards, no icon cards, no stock drivers, no Yango logo, no invented figures.
Numbers appear only on real sequences, painted on the road.

## Photos
None yet. When real photos arrive, the slot is `PhotoSlot` in `components/PhotoSlot.tsx` (home, under the quote). It renders nothing until `content/site.ts` has a photo.

## To confirm with the business before launch
300+ drivers; 24/7 support; the driver quote and use of the name; current driver requirements; a privacy page.
