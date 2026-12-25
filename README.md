# Golden Trust Paints: demo website

A pitch demo for Golden Trust Paints (Instagram: golden.trust.paints). Plain HTML, CSS and JavaScript,
no build step. Open `index.html`, or deploy the folder as it is (Vercel: framework "Other", no build
command).

`assets/js/masks.js` holds the outline of the walls in each picture, which is what lets a colour land on
the wall only. A new room picture needs its own mask.

## What is in it

- **Intro and hero**: their gold sign in real 3D. The wings open, a roller paints the plaster wall, the
  sign settles on it. Plays once per visit. Any swatch paints the wall again.
- **Four services**, taken from their bio.
- **Stone to key**: one room in five stages, driven by scrolling.
- **Colours**: the eight big feathers of the logo are eight colour families, 32 shades. A click paints a
  living room or a house, and the whole page takes that colour.
- **The shelf**: 14 paints with filters and a page each (sizes, coverage, drying times, finish close-up).
- **How much paint**: room size in, litres and cans out.
- **Request**: products, colour and details go out as a ready WhatsApp message.
- Arabic (default) and English, switched from the header. `?lang=en` opens it in English.

## Where to edit

`assets/js/data.js` holds every text, product, colour, phone number and the WhatsApp number.

## To replace before going live

1. **The products are invented.** Names, specs, sizes, coverage and drying times are samples. Their
   Instagram shows only a painting and contracting business, no paint brand of their own. If they resell
   other brands, swap the names, cans and specs. The page says it is a sample range (`pr.note`).
2. **The colours** and their GT codes are invented too.
3. **All pictures are 3D renders**: the rooms, the house, the cans and the finish close-ups. None of it is
   their work. Put photos of real jobs in when they send them.
4. **WhatsApp** goes to 76 882 610. Their bio gives 03 249 006 and 76 882 610 without saying which one has
   WhatsApp. Change `GT.whatsapp` if it is the other.
5. **The logo** is redrawn from the profile picture, where the wing tips are cut off, so the tips are a
   guess. Ask for the original file.
6. **The texts** about how they work (covering furniture, coats, sample colours, measuring on site) were
   written for the demo. The owner should confirm them.
7. **No prices, reviews, project counts or address** are shown, because none were available.
