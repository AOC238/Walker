# Catriona the Walker

**Open the app:** <https://aoc238.github.io/Walker/>

A walking app for your phone. Your steps carry you along five real routes:

| Trail | Where | Distance |
|---|---|---|
| The Way of St Francis | Florence to Rome, Italy | 534 km |
| West Highland Way | Milngavie to Fort William, Scotland | 153 km |
| Lofoten Long Crossing | Delp to Å, Norway | 154 km |
| The Orient Express | Paris to Istanbul | 152 km |
| Beara-Breifne Way | Dursey to Blacklion, Ireland | 705 km |

On the Orient Express, each kilometre you walk counts for about 19 on the train.

It has a map you can drag and pinch, a walk clock, photo stops, facts, passport stamps, badges and postcards.

## Run it

There is nothing to install or build. The website is the `docs` folder. Serve it with any web server:

```sh
python3 -m http.server 8000 -d docs
```

Then open <http://localhost:8000>.

It works on any static host, including GitHub Pages (set to the `main` branch and the `/docs` folder). It needs `https` for the step counter, offline use and the home screen app. `localhost` also works for testing.

## How steps are counted

- **Motion sensor:** the page counts steps itself while it is open and the screen is on.
- **Apple Health:** web pages can't read Health, so an iPhone Shortcut passes the day's total in the address, such as `#steps-6200`. The app's help page has the steps.

Distance is steps × 75 cm.

## Files

All of these are inside `docs`.

| File | What it holds |
|---|---|
| `index.html` | Page layout and styles |
| `app.js` | Everything the app does |
| `walk_f.js`, `walk_w.js`, `walk_l.js` | Each trail's path, facts, photo stops and place names |
| `relief_*.jpg` | Terrain maps |
| `photos/` | Photo stops and the small map pins |
| `icons/`, `manifest.webmanifest` | Home screen icon and app details |
| `sw.js` | Offline use. Change `V` when a picture, map or trail file changes |

## Saved walks

Walks are stored in the browser on the device that recorded them. Nothing is sent anywhere. The same code also runs as a Claude artifact, where walks save to the signed-in account.

## Credits

See [CREDITS.md](CREDITS.md) for map data and photographers. The photos and trail data keep their own licences.

## Postcards

Each postcard has its own page and picture in `docs/cards`, so a WhatsApp link can show the postcard as its preview. After changing a stop or the postcard design, run `python3 tools/make_cards.py FOLDER_WITH_FIGTREE_WOFF2` to make them again.
