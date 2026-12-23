import { bikeStations, bars, ribbons, turningShapes } from "./art.js";

// To add or change a project, edit this list. Every page reads from it.
export const projects = [
  {
    name: "Bike Share Toronto",
    text: "Which bike stations are empty right now, and which stay that way.",
    tools: "Python, DuckDB, SQL, Streamlit",
    code: "https://github.com/jsdavidpark/toronto-data-platform",
    art: bikeStations,
  },
  {
    name: "Project two",
    text: "Placeholder. One short sentence.",
    tools: "Tools go here",
    code: null,
    art: ribbons,
  },
  {
    name: "Project three",
    text: "Placeholder. One short sentence.",
    tools: "Tools go here",
    code: null,
    art: bars,
  },
  {
    name: "Project four",
    text: "Placeholder. One short sentence.",
    tools: "Tools go here",
    code: null,
    art: turningShapes,
  },
];
