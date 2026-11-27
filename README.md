# Side Hustle Atlas

**Live site:** https://side-hustle-atlas.vercel.app

A guide to 107 side hustles open to people in India, from freelancing and AI work to local gigs. For each hustle it shows how people actually earn, an honest reality check, a step-by-step roadmap, the tools to learn and where to find paying work.

## Features

- **107 side hustles** in 9 categories and 10 skill groups, with Indian platforms tagged first
- **Find my fit quiz**: 6 questions, then your best matches with reasons
- **Scrolling roadmaps**: every hustle is one page with a pinned rocket progress rail that follows you as you read
- **Roadmaps you can tick off**: the progress line fills as you complete steps, and milestones are saved in your browser
- **Top skills in the market**: the fastest-growing freelance skills from Upwork's 2026 In-Demand Skills report and LinkedIn's Skills on the Rise 2026
- **Gen AI and Agentic AI guides**, plus a Reality check page on scams, moonlighting rules, taxes and realistic timelines
- **My plan**: save hustles and track progress
- Motion: rocket transitions, count-up numbers, growing charts and scroll reveals, all switched off for people who prefer reduced motion

## Tech

Plain HTML, CSS and JavaScript with no build step and no framework. Progress is stored in `localStorage`.

| File | What it holds |
| --- | --- |
| `index.html` | Page shell, styles, router and core views |
| `data.js` | The original 29 hustles with full roadmaps |
| `catalogue.js` | Categories, skill groups, and the rest of the catalogue |
| `ui.js` | Presentation layer: journeys, rocket rail, animations |
| `img/` | Photos from Unsplash |

To run it locally, serve the folder with any static server and open `index.html`.

The AI chat assistant and AI mentors run only when the site is opened as a Claude artifact. In this standalone version they are hidden.

## Credits

Photos are from [Unsplash](https://unsplash.com), free to use under the Unsplash License. Each photographer is credited on the page and in the "Photo credits" list on the home page.

Earnings and timelines are typical ranges, not promises. Tax notes are general information; speak to a chartered accountant for advice.
