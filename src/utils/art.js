// Small moving pictures, drawn on a canvas many times a second.
// Each function draws one frame. It is given:
//   pen     - draws on the canvas
//   width   - the size of the canvas
//   height
//   time    - seconds since the page opened, which makes things move
//   pointer - where the mouse is

const ink = "#1f2a30";
const brand = "#98c1d9";
const white = "#ffffff";

const fullCircle = Math.PI * 2;

const fillBackground = (pen, width, height, color) => {
  pen.fillStyle = color;
  pen.fillRect(0, 0, width, height);
};

const drawDot = (pen, x, y, radius) => {
  pen.beginPath();
  pen.arc(x, y, radius, 0, fullCircle);
  pen.fill();
};

// Always gives the same "random" number from 0 to 1 for the same input
const scramble = (number) => {
  const value = Math.sin(number * 127.1) * 43758.5453;

  return value - Math.floor(value);
};

// 1 when the distance is zero, falling to 0 as it grows past the reach
const closeness = (distance, reach) => Math.exp(-((distance / reach) ** 2));

// A grid of stations. Bigger dots have more bikes, and white dots are empty.
export const bikeStations = (pen, width, height, time, pointer) => {
  const spacing = Math.max(15, width / 34);
  let station = 0;

  fillBackground(pen, width, height, ink);

  for (let y = spacing / 2; y < height; y += spacing) {
    for (let x = spacing / 2; x < width; x += spacing) {
      const bikes = scramble(station) ** 2;
      const isEmpty = scramble(station + 0.5) < 0.23;
      const wave = 0.5 + 0.5 * Math.sin(time * 1.3 + x * 0.012 - y * 0.017);
      const distance = Math.hypot(x - pointer.x, y - pointer.y);
      const boost = closeness(distance, spacing * 4.5) * 0.2;
      const size = isEmpty ? 0.07 : 0.1 + 0.28 * bikes * (0.65 + 0.35 * wave);

      pen.fillStyle = isEmpty ? white : brand;
      drawDot(pen, x, y, spacing * (size + boost));

      station += 1;
    }
  }
};

// Lines that drift like water and lift near the mouse
export const ribbons = (pen, width, height, time, pointer) => {
  const lineCount = 13;

  fillBackground(pen, width, height, brand);

  for (let line = 0; line < lineCount; line += 1) {
    const middle = (height * (line + 0.8)) / lineCount;

    pen.beginPath();
    pen.lineWidth = 2 + line * 0.9;
    pen.strokeStyle = line % 4 === 2 ? white : ink;

    for (let x = -10; x <= width + 10; x += 8) {
      const wave = Math.sin(x * 0.007 + time * 0.7 + line * 0.42);
      const lift =
        closeness(x - pointer.x, 110) * closeness(middle - pointer.y, 130);

      pen.lineTo(x, middle + wave * height * 0.075 - lift * 46);
    }

    pen.stroke();
  }
};

// Bars that rise and fall, and grow near the mouse
export const bars = (pen, width, height, time, pointer) => {
  const barCount = Math.round(width / 34);
  const barWidth = width / barCount;

  fillBackground(pen, width, height, brand);

  for (let bar = 0; bar < barCount; bar += 1) {
    const middle = (bar + 0.5) * barWidth;
    const slowWave = 0.26 * (1 + Math.sin(bar * 0.55 + time * 0.9));
    const quickWave = 0.09 * Math.sin(bar * 1.7 - time);
    const boost = closeness(middle - pointer.x, 100) * 0.22;
    const barHeight = height * (0.2 + slowWave + quickWave + boost);

    pen.fillStyle = bar % 6 === 3 ? white : ink;
    pen.fillRect(
      bar * barWidth + 3,
      height - barHeight,
      barWidth - 6,
      barHeight,
    );
  }
};

// The D from the logo, repeated. Each one makes a quarter turn, then rests.
export const turningShapes = (pen, width, height, time, pointer) => {
  const spacing = Math.max(56, width / 8);
  const size = spacing * 0.76;
  let shape = 0;

  fillBackground(pen, width, height, white);

  for (let y = spacing / 2; y < height + spacing / 2; y += spacing) {
    for (let x = spacing / 2; x < width + spacing / 2; x += spacing) {
      const progress = time * 0.45 + ((x + y) / spacing) * 0.13;
      const finishedTurns = Math.floor(progress);
      const thisTurn = Math.min(1, (progress % 1) * 2.2) ** 3;
      const isNear = Math.hypot(x - pointer.x, y - pointer.y) < spacing * 1.4;

      pen.save();
      pen.translate(x, y);
      pen.rotate((finishedTurns + thisTurn) * (Math.PI / 2));
      pen.fillStyle = isNear || shape % 5 === 2 ? brand : ink;

      // A flat left side and a round right side
      pen.beginPath();
      pen.moveTo(-size / 2, -size / 2);
      pen.arc(0, 0, size / 2, -Math.PI / 2, Math.PI / 2);
      pen.lineTo(-size / 2, size / 2);
      pen.closePath();
      pen.fill();
      pen.restore();

      shape += 1;
    }
  }
};

// Dots that drift around in a mess, then settle into a neat grid
export const settlingDots = (pen, width, height, time, pointer) => {
  const rows = 7;
  const spacing = height / rows;
  const columns = Math.floor(width / spacing);
  const dotCount = rows * columns;

  // Goes back and forth between 0 (messy) and 1 (neat), resting at each end
  const swing = 0.5 - 1.5 * Math.cos(time * 0.85);
  const limited = Math.min(1, Math.max(0, swing));
  const neatness = limited * limited * (3 - 2 * limited);

  fillBackground(pen, width, height, ink);

  for (let dot = 0; dot < dotCount; dot += 1) {
    const column = dot % columns;
    const row = Math.floor(dot / columns);

    const neatX = ((column + 0.5) * width) / columns;
    const neatY = (row + 0.5) * spacing;

    const drift = spacing * 0.5;
    const messyX = scramble(dot) * width + Math.sin(time + dot) * drift;
    const messyY = scramble(dot + 0.5) * height + Math.cos(time + dot) * drift;

    const x = messyX + (neatX - messyX) * neatness;
    const y = messyY + (neatY - messyY) * neatness;
    const isNear = Math.hypot(x - pointer.x, y - pointer.y) < spacing * 1.6;

    pen.fillStyle = dot % 6 === 1 ? white : brand;
    drawDot(pen, x, y, spacing * (isNear ? 0.42 : 0.25));
  }
};
