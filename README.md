# David Park's portfolio

My personal website: who I am, what I've built and how to reach me.

It has four pages: Home, About, Projects and Contact. Everything that moves is
made for this site, including the page curtain, the lettering that stretches
near the mouse, and the road on the About page that a car drives along as you
scroll.

## Built with

- React and Vite
- Tailwind CSS
- Framer Motion for the animations
- React Router for the pages
- EmailJS for the contact form

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

| Command           | What it does                             |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Runs the site while you work on it       |
| `npm run lint`    | Checks the code for mistakes             |
| `npm run build`   | Makes the finished site in `dist`        |
| `npm run preview` | Shows the finished site on your computer |

## Where things are

| To change                      | Edit                  |
| ------------------------------ | --------------------- |
| Projects                       | `src/content/projects.js`     |
| The road and the list of tools | `src/content/journey.js`      |
| The Read more text             | `src/pages/About.jsx` |
| Colours and font               | `src/index.css`       |
| The moving pictures            | `src/utils/art.js`          |

Pages are in `src/pages`. The parts they share are in `src/components`.

## Choices I made

- **Content lives apart from layout.** Adding a project means adding one entry
  to a list, not writing a new section.
- **Hovering never moves the page.** The stretching headings measure their
  letters first, then share out a fixed width.
- **Motion is optional.** Visitors who turn animations off on their device get
  a still version of the site.
