import { useState } from "react";
import Road from "./Road.jsx";
import { journeys } from "../../content/journey.js";

const names = Object.keys(journeys);

// The road, with a switch to choose between two journeys
const Journey = () => {
  const [chosen, setChosen] = useState(names[0]);
  const isSecond = chosen === names[1];

  // The dark shape behind the chosen name. It slides across and flips.
  const slider = isSecond
    ? "translate-x-full rounded-tl-[28px]"
    : "rounded-tr-[28px]";

  return (
    <section className="overflow-hidden bg-brand px-[clamp(20px,4.4vw,72px)] pt-[clamp(60px,8vw,120px)]">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
        <h2 className="text-[clamp(34px,5.4vw,88px)] tracking-[-0.035em]">
          The road so far
        </h2>

        <div
          role="group"
          aria-label="Choose a road"
          className="relative grid grid-cols-2 border-b-2 border-ink"
        >
          <span
            className={`absolute inset-y-0 left-0 w-1/2 bg-ink transition-all duration-500 ease-smooth ${slider}`}
          />

          {names.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === chosen}
              onClick={() => setChosen(name)}
              className="relative min-h-13.5 cursor-pointer px-6 text-[17px] font-semibold transition-colors duration-300 aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* The road and the car stay in place. Only the stops change. */}
      <Road stops={journeys[chosen]} />
    </section>
  );
};

export default Journey;
