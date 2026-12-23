import { bikeStations } from "../utils/art.js";

// To add or change a project, edit this list. Every page reads from it.
// "code" and "demo" are links. Use null when there isn't one yet.
export const projects = [
  {
    name: "Bike Share Toronto",
    text: "Track Toronto’s shared bikes in real time.",
    tools: "Python, DuckDB, SQL, Streamlit",
    code: "https://github.com/jsdavidpark/toronto-data-platform",
    demo: "https://toronto-bikeshare-realtime.streamlit.app",
    art: bikeStations,
  },
];
