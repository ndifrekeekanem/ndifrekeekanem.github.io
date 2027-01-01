# Ndifreke Ekanem, portfolio

My personal site: selected work, twenty projects that sort themselves as you scroll, demos you can change, and where I have worked and studied. Plain HTML, CSS and JavaScript.

## Run it

```
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765. The live site is https://ndifrekeekanem.github.io.

After changing `assets/data.js` or `assets/details.js`, run `node build.js` and commit what it writes.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page text, styles and the desk drawing |
| `assets/app.js` | Previews, sorting, demos, project details and the question box |
| `assets/laptop.js` | The numbers in the laptop chart at the top. Edit them here |
| `assets/demos.js`, `assets/demos.css` | One working demo for each project, and the window for live sites |
| `assets/details.js` | The longer notes on each project page |
| `assets/news.json`, `assets/starknet.json`, `assets/sales.json` | Data for three demos, loaded only when they open |
| `assets/intro.mp4`, `assets/intro-tall.mp4` | My animated introduction |
| `assets/viction.js` | Figures published in my Viction dashboard on Dune |
| `assets/data.js` | Projects, jobs and the cost model figures |
| `build.js` | Writes the project pages, structured data, sitemap and plain-text profile from `data.js` |
| `projects/` | One page for each project, written by `build.js` |
| `llms.txt`, `llms-full.txt` | Plain-text profile for AI agents, written by `build.js` |
| `assets/books.js` | Book suggestions from my recommender (673 books) |
| `assets/cities.js` | Synthetic data for eight cities, 2015 to 2024 |

## About the numbers

- The Excel cost model starts with sample figures, not a real company's.
- The unemployment and house price data is synthetic.
- The Viction charts use the figures written up in my Dune dashboard in January 2025.
- The staff in the HR demo are samples that match the totals in the report.
- Each demo says whether it shows real results, a real method on sample data, or a simulation.
- Open source figures were counted from GitHub search on 29 December 2026. They leave out my own accounts and groups.

## Slow connections

When the browser reports data saving or a 2G connection, extra files are not fetched early. Demos do not play by themselves when the visitor has asked for less motion.

## Credits

The layout was inspired by [Sergio Aoun's site](https://www.sergioaoun.com/), found on Awwwards. The drawing, words and code are my own. Fonts are Young Serif and Hanken Grotesk, both under the SIL Open Font License. The earlier 3D version is on the `3d-version` branch.
