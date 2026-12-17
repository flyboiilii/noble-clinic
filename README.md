# Noble Dental Clinics — unofficial website preview

A bilingual preview site (English at `/`, Arabic at `/ar`) for Noble Dental Clinics, عيادات نوبل لطب الأسنان, An Narjis, Riyadh. Made for the clinic's review. Not the clinic's official site, not indexed.

## What the clinic publishes, and what this page is built from

The clinic has no website. Its Google listing has no website field; the only web link on it is an Instagram profile. So everything on this page comes from the listing and from that profile, and nothing else is claimed.

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Name | Noble Dental Clinics · عيادات نوبل لطب الأسنان | Google listing, which shows "عيادات نوبل لطب الأسنان \| Noble Tooth Clinics"; the Arabic form is what the building and the Instagram profile use |
| City and district | An Narjis, north Riyadh | Google listing |
| Address | Uthman Ibn Affan Rd, An Narjis, Riyadh 13328, Saudi Arabia | Google listing address field |
| Plus code | RMRG+FJ An Narjis | Google listing |
| Hours | Sat–Wed 10:00–21:00, Thu 10:00–18:00, Fri 15:00–19:00 | Google listing hours panel, read 17 December 2026 |
| Phone / WhatsApp | +966 53 232 8101 (0532328101) | Google listing phone field; the same number is written in the Instagram bio |
| Landline | none published | The listing carries one number and the Instagram carries the same one |
| WhatsApp account name | "Noble Clinic" | `wa.me/966532328101` opened in a browser: the share page names the WhatsApp Business account. This is the only positive evidence used; a share page with no name would have meant "unconfirmed" |
| Google rating | 4.4 from 351 reviews | Google listing, checked 17 December 2026 |
| Review themes and counts | cleanliness 11, classy service 9, gentle touch 6, fillings 4 | Google's own review-summary chips on the listing |
| Doctors named in reviews | Dr. Abdulrahman Al-Majed 10, Dr. Noura 8, Dr. Dalal 7, Dr. Hamid 5, Dr. Esraa 4 | Google's review-summary chips, which count mentions |
| Instagram | instagram.com/nobleclinic.sa — 252 posts, 3,028 followers, last post 16 November 2026 | The profile, read 17 December 2026 |

Google Maps place: <https://www.google.com/maps/place/?q=place_id:ChIJi6LghOz7Lj4RFt1uLmwO8Yc>

### No website: the check

- The listing's website field is `instagram.com/nobleclinic.sa`, which is a social profile, not a site.
- A search for the clinic's name in Arabic and English returns only directories and booking platforms (reviewsaudi, yalqa, tebcan, takaful alarabia, alaola, mostawsaf, golden-discount). Each of them copies the same Google details; none is the clinic's own site.
- `nobledental.sa`, `nobleclinic.sa` as domains and `nobledentalclinic.sa` return nothing. `nobleclinics.com` is registered but serves an empty page and carries nothing that ties it to this clinic (no phone, no address), so it is not counted as the clinic's.
- Attribution rule applied: a site counts as the clinic's own only if a phone number or the exact address on it matches the row. Same brand in the same city is not enough.

### Still trading: the check

- Google listing status OPERATIONAL, with the full week of hours published and 57 photographs on it.
- Newest reviews on the listing are about a month old, and the clinic replies to reviews, most recently about a month ago.
- The Instagram profile is active: last post 16 November 2026, 252 posts in total.

### Review quote: why there is none

The rating is 4.4, below the 4.5 line, so the page points at the rating instead of quoting a patient. The counts shown are Google's own grouping of the review text and are presented as such, with the rating shown as it stands.

### Deliberately left out

- **Prices.** None published anywhere the clinic controls.
- **A doctor roster.** Google's review chips count mentions; that is not a roster, so the page names them as mentions only.
- **A treatment menu.** The Instagram highlights have a "خدماتنا" tab, but its contents are stories that a signed-out visitor cannot open, so no service list is invented.
- **A review quote.** See above.

## Illustrations and photography

Every photograph is the clinic's own, taken from its public Google listing: the building on Uthman Ibn Affan Road, the reception, the corridor, the waiting area and a treatment room. Captions say where they come from. Nothing is stock photography. The before/after pairs are generated illustrations, captioned on the page as illustrations and not as this clinic's patients.

## Structure

```
index.html            English route
ar/index.html         Arabic route (dir=rtl, Arabic-Indic numerals)
assets/style-noble.css
assets/site.js        loader, sticky-header hairline, reveal-on-scroll, gallery mount
assets/gallery.js     shared before/after component (six pairs, eager images)
assets/fonts/         Instrument Serif, Manrope, Amiri — self-hosted woff2
ba/                   twelve before/after webp files
photos/               the clinic's listing photographs
```

## Notes for whoever picks this up

- The CDN in front of GitHub Pages caches by path. Changing a CSS, JS or image file in place can serve the old bytes; rename the file and update the reference instead.
- The Arabic route lives one level down, so any repo-root-relative path in shared scripts needs a `../` prefix there. `assets/gallery.js` derives it from the pathname.
- Every page is `noindex, nofollow, nocache` and carries a visible line saying it is an unofficial preview, in both languages, Arabic first on the Arabic route.
