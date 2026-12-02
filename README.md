# Sayat Nova website concept

A concept redesign for Sayat Nova, the Armenian restaurant at 157 East Ohio Street in Streeterville, Chicago. Built by Jason Kemp as a proposal. It is not the restaurant's live site and nothing on it books or charges.

The idea in one line: a guest on a phone should be able to pick a party size, date and time on the first screen and land on Tock with all three filled in, then read the whole menu without opening a PDF.

## What is in the folder

```
index.html       every page, in one file (pages switch with the #hash in the address)
css/site.css     all styles
js/site.js       hours, the Tock link, the menu, and page behavior
img/             preview photos and two "before" screenshots (webp)
.nojekyll        empty file that tells GitHub Pages to serve the folder as is
README.md        this file
```

There is no build step. Open `index.html` in a browser, or serve the folder with any static server.

## Pages

| Address | Page |
| --- | --- |
| `#home` | Reservation picker, dishes, the room, address and hours |
| `#menu` | The full dinner menu with prices, vegetarian and spicy filters |
| `#reserve` | Reservation picker, how it works, large parties |
| `#events` | Private events and catering, request form (demo) |
| `#story` | The restaurant's history |
| `#visit` | Address, hours, phone, takeout, question form (demo) |
| `#admin` | Staff inbox (demo, not linked from the menu) |

`#/admin` style addresses also work.

## Where the facts came from

Everything was read on December 1, 2026.

- Address, phone and hours: sayatnovachicago.com, checked against the Google Maps listing and the restaurant's Tock page. All three agree.
  - 157 East Ohio Street, Chicago, IL 60611
  - 312.644.9159
  - Wednesday to Sunday, 4 PM to 9 PM. Closed Monday and Tuesday.
- Reservations: Tock, at `exploretock.com/sayatnova`. The Tock page says parties of 1 to 11.
- Pickup and delivery: Grubhub, linked from the current site's navigation. The Grubhub page was live.
- Menu and prices: the two-page dinner menu PDF linked from the current site and from Tock. The PDF carries the line "Menu updated: 9/28/22".
- History: the About page of the current site (brothers Levon and Arsen Demirdjian, 1965, serving since 1970) and the Tock page ("family-run", "over 5 decades").
- Check, Please!: the WTTW page for the restaurant, which lists a 10/24/2008 premiere.
- Lounge and private event space: a heading in the current site's gallery. Catering: an "Inquire about our catering options" link in the current site's footer.
- Getting here (Red Line at Grand and State, Michigan Avenue buses, street parking): the restaurant's OpenTable listing. This is the only source for that line.

Left off because it could not be verified: room capacity, event minimums, catering menus, gift cards, holiday hours, lunch service, payment types, awards, reviews and ratings.

Please confirm every fact with the restaurant before launch.

## How to edit

- **Hours:** the `hours` block in `CONFIG` at the top of `js/site.js`. The open or closed line, the hours tables and the date picker all read from it. The sentence "Wednesday to Sunday, 4 to 9 PM" also appears as plain text in `index.html`. Search for `4 to 9 PM` and for `4 PM to 9 PM`.
- **Tock link and party limit:** `tockBase` and `maxOnlineParty` in `CONFIG`. The static Tock link also appears in `index.html`. Search for `exploretock.com`.
- **Reservation times offered:** `firstSlot`, `lastSlot` and `slotStep` in `CONFIG`, in minutes after midnight.
- **Menu:** the `MENU` list in `js/site.js`. One line per dish: `n` name, `p` price, `d` description, `v: 1` vegetarian, `s: 1` can be prepared spicy, `r: 1` raw or undercooked notice.
- **Phone, address, Grubhub, Instagram and map links:** plain text and links in `index.html`. Search for `312.644.9159`, `+13126449159`, `157 East Ohio`, `grubhub.com`, `instagram.com` and `google.com/maps`.
- **Wording on any page:** plain text in `index.html`. Each page starts with a comment such as `<!-- ================= VISIT ================= -->`.
- **Colors and fonts:** the `:root` block at the top of `css/site.css`.

The site works out "open now" from the current time in Chicago, not from the visitor's own clock.

## Photos to replace

Every photo in this concept was taken from the restaurant's own public pages so the preview looks like the restaurant. The current site credits Regan Baroni for photography. None should go live without the restaurant's sign-off and the right to use them.

| File | Shows | Status |
| --- | --- | --- |
| `img/hero-hummus.webp` | Plate of hummus on dark wood (home page, wide screens) | replace with owner-supplied photo before launch |
| `img/hero-hummus-800.webp` | The same photo cropped for phones | replace with owner-supplied photo before launch |
| `img/mezza-trio.webp` | Red cabbage, taboule and pickled vegetables | replace with owner-supplied photo before launch |
| `img/kebabs.webp` | Mixed kebabs over rice pilaf (small, 450 px wide) | replace with owner-supplied photo before launch |
| `img/lamb-chops.webp` | Three grilled lamb chops | replace with owner-supplied photo before launch |
| `img/boereg.webp` | Philo triangles | replace with owner-supplied photo before launch |
| `img/room.webp` | Dining room booths and lanterns (small, 646 px wide) | replace with owner-supplied photo before launch |
| `img/trout.webp` | Whole trout with herbs (small, 450 px wide) | replace with owner-supplied photo before launch |
| `img/raw-kibbee.webp` | Raw kibbee (small, 450 px wide) | replace with owner-supplied photo before launch |
| `img/brandy.webp` | Brandy glasses and bottles | replace with owner-supplied photo before launch |
| `img/custard.webp` | Milk pudding with walnuts | replace with owner-supplied photo before launch |
| `img/knafi.webp` | Shredded philo pastry (small, 450 px wide) | replace with owner-supplied photo before launch |
| `img/meatballs.webp` | Meatballs in yogurt broth (small, 450 px wide) | replace with owner-supplied photo before launch |

The Private events page has an empty, labeled photo slot for the lounge and private event space. The current site has 2024 photos of that room, but they could not be downloaded for this preview.

`img/before-reserve-first-load.webp` and `img/before-reserve-after-refresh.webp` are screenshots of the current reservations page at phone width, taken December 1, 2026. They appear only in the "About this concept" panel. Remove them with the panel at launch.

The restaurant's logo file is not used anywhere. The name is set in type.

## What is real and what is a demo

- Real: the Tock link (with party, date and time passed along), the Grubhub link, the map link, the phone number, the hours and the menu.
- Demo: the two forms. They save to the visitor's own browser (localStorage) and show up at `#admin` in that same browser. No email is sent. Nobody else can see the entries.
- Not built on purpose: live table availability, bookings, payments and logins. Tock keeps doing that work. The picker never claims a table is open.

## Put it on GitHub Pages

1. Create a new public repository, for example `sayat-nova`.
2. Push this folder to the `main` branch.
3. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Make sure the empty `.nojekyll` file is in the root of the repository.
5. After a minute the site is at `https://<account>.github.io/sayat-nova/`.

All paths in the site are relative, so it works from a project address like that with no changes.

## Launch checklist

- [ ] Restaurant confirms the menu, every price, the hours and every line of wording
- [ ] Add holiday hours and closures
- [ ] Replace every preview photo (table above), fill the lounge photo slot, and write alt text for the new ones
- [ ] Add what the restaurant confirms for private events and catering: capacity, minimums, menus
- [ ] Remove the "About this concept" button, the panel, the concept note bar, the footer concept lines and the two before screenshots
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`
- [ ] Change the page title to "Sayat Nova" and rewrite the meta description
- [ ] Add LocalBusiness (Restaurant) structured data with address, phone, hours, menu and the Tock reservation link
- [ ] Swap the demo forms for a real backend. The staff inbox needs a real login. Jason has used Supabase auth and a Supabase table for this on earlier sites
- [ ] Decide with the restaurant whether to embed Tock's own widget on the Reserve page in addition to the picker
- [ ] Point sayatnovachicago.com at the new site and redirect the old addresses (`/menu`, `/reservations`, `/order-online`, `/about`, `/contact`, `/gallery`)
- [ ] Remove the hidden 2020 notice when the old WordPress site is retired, so it stops showing up in search results
- [ ] Test on a real iPhone and a real Android phone, and with a screen reader
