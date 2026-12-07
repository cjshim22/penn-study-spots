# Study Spots@Penn

An interactive map of the best places to study at the University of Pennsylvania, with ratings, noise levels, opening hours and filters.

It started as a DSGN 0020 final project (a Google My Maps map built from a student survey) and was rebuilt as a real website.

## What it does
- **Discover**: featured lists ("Top 5 quiet spots", "Hidden gems", "Open late tonight"...), what's open right now, and student quotes
- **Rankings**: every spot ranked with a score out of 10, with filters (open now, quiet, groups, outlets, food, bookable) and sorting
- **Map** with score pins, colored by type (library, academic building, student space, café, outdoors)
- **"Pick a spot for me"**: three questions, three matches that are open right now
- **Spot details**: score, noise meter, quotes, tips, weekly hours, walking directions, share link (e.g. `.../#fisher-fine-arts`)
- **Saved** spots kept in your browser
- Phone layout with bottom tabs; desktop layout with a sidebar, list and large map

## How the files fit together
| File | What it is |
| --- | --- |
| `index.html` | The page structure |
| `styles.css` | How everything looks |
| `app.js` | How everything behaves (filters, map, quiz). Featured lists and settings are at the top. |
| `data/penn.js` | **The Penn study spots. Edit this to add or change spots.** |
| `data/campuses.js` | The list of campuses, so other schools or cities can be added later |
| `assets/icons.js` | Line icons from [Lucide](https://lucide.dev) (ISC license) |
| `vendor/leaflet/` | The map library ([Leaflet](https://leafletjs.com/), BSD license), stored here so the site never depends on another server |

No build step and no API keys: it's plain HTML, CSS and JavaScript. Map tiles come free from OpenStreetMap/CARTO.

## Add or edit a spot
1. Open `data/penn.js` on GitHub and click the pencil icon.
2. Copy one whole `{ ... },` block and paste it below.
3. Change the values (the top of the file explains every field). To get `lat`/`lng`, right-click the spot in Google Maps and click the numbers to copy them.
4. Click **Commit changes**. The live site updates in about a minute.

Visitors can suggest spots with the **Suggest a spot** button, which opens a GitHub issue form. You can point that button at a Google Form instead by changing `suggestSpotUrl` at the top of `app.js`.

## Photos
Drop a photo into `assets/photos/` named after the spot's id (e.g. `assets/photos/van-pelt.jpg`) and it appears automatically. Until then, some spots show a free photo from Wikimedia Commons (`commonsPhoto` in `data/penn.js`), and the rest show a drawing.

## Live ratings from a Google Form
See [FORM-SETUP.md](FORM-SETUP.md). Once the form's answers are published as a CSV and the link is pasted into `app.js`, scores, noise levels and quotes update by themselves.

## Add a new campus or city
1. Copy `data/penn.js` to e.g. `data/columbia.js`.
2. Change `id`, `name`, `short`, `city`, `timezone`, `center` and the spots.
3. In `index.html`, add `<script src="data/columbia.js"></script>` under the `penn.js` line.

A campus picker appears in the header automatically, and `?campus=columbia` links straight to it.

## Preview on your own computer
Double-click `index.html` to open it in your browser. That's it.

## Notes
- Ratings marked **From the survey** come from the original student survey. Others are starter values to be replaced by real reviews.
- Hours are typical semester hours and change during breaks and finals; each spot links to its official hours.
