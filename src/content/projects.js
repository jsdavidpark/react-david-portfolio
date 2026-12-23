import { bikeStations, bars, ribbons, turningShapes } from "../utils/art.js";

// To add or change a project, edit this list. Every page reads from it.
// "code" and "demo" are links. Use null when there isn't one yet.
export const projects = [
  {
    name: "Bike Share Toronto",
    text: "Track Toronto city bike, realtime.",
    tools: "Python, DuckDB, SQL, Streamlit",
    code: "https://github.com/jsdavidpark/toronto-data-platform",
    demo: "https://toronto-bikeshare-realtime.streamlit.app",
    art: bikeStations,
  },
];
