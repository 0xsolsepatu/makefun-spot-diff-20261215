// Scene three: Observatory Garden. `altered` paints the twin with its differences.
import { circle, ellipse, lantern, line, poly, roundRect, skyGradient, star, tree } from "./draw-helpers.js";

function drawTwilightSky(ctx, altered) {
  skyGradient(ctx, [[0, "#1d2a5e"], [0.5, "#4a3a78"], [0.78, "#b85c7a"], [1, "#e89a6a"]]);
  const stars = [[36, 44], [104, 90], [210, 40], [300, 78], [386, 36], [452, 104], [566, 150], [70, 160]];
  for (const [x, y] of stars) star(ctx, x, y, 5, "rgba(255,240,190,0.9)");
  circle(ctx, 508, 72, 25, "#e8a87c");
  ellipse(ctx, 500, 64, 16, 6, "rgba(255,255,255,0.35)", -0.3);
  ellipse(ctx, 518, 82, 13, 5, "rgba(150,80,50,0.4)", -0.3);
  if (!altered) {
    ctx.strokeStyle = "#ffd9a8";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(508, 72, 44, 13, -0.32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 217, 168, 0.5)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(508, 72, 54, 17, -0.32, 0, Math.PI * 2);
    ctx.stroke();
  }
  circle(ctx, 356, 120, 17, "#f7ead0");
  circle(ctx, 347, 114, 14, "#3d3370");
}

function drawObservatory(ctx, altered) {
  roundRect(ctx, 84, 238, 168, 128, 10, "#e8dcc8");
  roundRect(ctx, 84, 238, 168, 22, 10, "#cbb894");
  ctx.beginPath();
  ctx.arc(168, 242, 86, Math.PI, Math.PI * 2);
  ctx.fillStyle = "#7a8fb0";
  ctx.fill();
  ctx.strokeStyle = "rgba(40, 50, 80, 0.5)";
  ctx.lineWidth = 3;
  for (const offset of [-52, -26, 0, 26, 52]) {
    ctx.beginPath();
    ctx.moveTo(168 + offset, 242);
    ctx.quadraticCurveTo(168 + offset * 0.7, 176, 168, 158);
    ctx.stroke();
  }
  roundRect(ctx, 196, 168, 34, 42, 8, "#2b3350");
  drawTelescope(ctx, altered);
  circle(ctx, 168, 238, 24, "#fff7e8");
  ctx.strokeStyle = "#8a5a38";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(168, 238, 23, 0, Math.PI * 2);
  ctx.stroke();
  if (altered) {
    line(ctx, 168, 238, 168, 222, "#33404f", 4);
    line(ctx, 168, 238, 182, 244, "#33404f", 4);
  } else {
    line(ctx, 168, 238, 156, 226, "#33404f", 4);
    line(ctx, 168, 238, 180, 232, "#33404f", 4);
  }
  circle(ctx, 168, 238, 3.5, "#d64545");
  roundRect(ctx, 104, 292, 34, 42, 6, "#ffe9a8");
  roundRect(ctx, 198, 292, 34, 42, 6, "#bfe3ef");
  roundRect(ctx, 152, 306, 32, 60, 14, "#6b4226");
  circle(ctx, 176, 336, 3, "#ffd76e");
}

function drawTelescope(ctx, altered) {
  ctx.save();
  ctx.translate(196, 176);
  ctx.rotate(-0.62);
  roundRect(ctx, -12, -17, 96, 34, 15, "#c8d4e4");
  roundRect(ctx, 34, -17, 20, 34, 6, altered ? "#e23b3b" : "#159a8c");
  roundRect(ctx, 72, -13, 18, 26, 8, "#8fa5c0");
  circle(ctx, 90, 0, 10, "#bfe9ff");
  roundRect(ctx, -26, -9, 18, 18, 6, "#5a6b84");
  ctx.restore();
  line(ctx, 196, 196, 172, 244, "#5a4632", 7);
  line(ctx, 196, 196, 222, 244, "#5a4632", 7);
  line(ctx, 196, 196, 196, 244, "#5a4632", 6);
}

function drawGardenGround(ctx, altered) {
  poly(ctx, [[0, 352], [600, 330], [600, 450], [0, 450]], "#2e6b4f");
  poly(ctx, [[0, 386], [600, 368], [600, 450], [0, 450]], "#265c43");
  const stones = [[300, 438, 52], [272, 416, 44], [248, 414, 38], [282, 394, 34], [306, 378, 30]];
  stones.forEach(([x, y, w], i) => {
    if (altered && i === 2) return;
    ellipse(ctx, x, y, w / 2, 10, "#cbb894");
    ellipse(ctx, x - 4, y - 3, w / 3, 6, "#e2d2ae");
  });
  for (const [x, y] of [[40, 420], [150, 432], [430, 428], [556, 420], [352, 440]]) {
    line(ctx, x, y, x - 5, y - 14, "#3f9b63", 3.5);
    line(ctx, x + 7, y, x + 12, y - 12, "#3f9b63", 3.5);
  }
}

function drawFountain(ctx, altered) {
  ellipse(ctx, 300, 356, 96, 24, "#8fa5c0");
  ellipse(ctx, 300, 350, 88, 20, "#5ec8d8");
  ellipse(ctx, 300, 348, 60, 13, "#8fe0ea");
  roundRect(ctx, 288, 300, 24, 52, 8, "#aabccf");
  ellipse(ctx, 300, 306, 40, 12, "#8fa5c0");
  ellipse(ctx, 300, 302, 34, 9, "#5ec8d8");
  circle(ctx, 300, 290, 14, altered ? "#b388ff" : "#ffb340");
  circle(ctx, 295, 285, 4.5, "rgba(255,255,255,0.8)");
  ctx.strokeStyle = "rgba(190, 240, 255, 0.9)";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  for (const bend of [-58, -30, 30, 58]) {
    ctx.beginPath();
    ctx.moveTo(300, 292);
    ctx.quadraticCurveTo(300 + bend, 300, 300 + bend * 1.25, 344);
    ctx.stroke();
  }
  for (const [x, y] of [[232, 344], [368, 344], [262, 336], [338, 336]]) circle(ctx, x, y, 3.5, "#dff6ff");
}

function drawTreesAndOwl(ctx, altered) {
  tree(ctx, 452, 330, 1.15, "#2e7d5b");
  tree(ctx, 64, 356, 0.85, "#357a52");
  tree(ctx, 566, 348, 0.7, "#2e7d5b");
  line(ctx, 404, 168, 468, 152, "#5d3a22", 9);
  ellipse(ctx, 434, 138, 19, 23, "#8a5a38");
  ellipse(ctx, 434, 146, 12, 15, "#e8d2ae");
  poly(ctx, [[419, 122], [424, 108], [431, 120]], "#8a5a38");
  poly(ctx, [[437, 120], [444, 108], [449, 122]], "#8a5a38");
  if (altered) {
    ctx.strokeStyle = "#2b1c14";
    ctx.lineWidth = 3;
    for (const x of [427, 441]) {
      ctx.beginPath();
      ctx.arc(x, 134, 5, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
  } else {
    circle(ctx, 427, 133, 6.5, "#ffffff");
    circle(ctx, 441, 133, 6.5, "#ffffff");
    circle(ctx, 427, 133, 3.2, "#22303c");
    circle(ctx, 441, 133, 3.2, "#22303c");
  }
  poly(ctx, [[430, 141], [438, 141], [434, 147]], "#ff9f2e");
  ellipse(ctx, 416, 142, 7, 14, "#6f452a", 0.4);
  ellipse(ctx, 452, 142, 7, 14, "#6f452a", -0.4);
  for (const [x, y] of [[420, 226], [486, 246], [452, 206]]) circle(ctx, x, y, 6, "#ff8a5c");
}

function drawBenchBookAndButterfly(ctx, altered) {
  roundRect(ctx, 362, 344, 112, 13, 6, "#8a5a38");
  roundRect(ctx, 362, 326, 112, 11, 5, "#a8744a");
  line(ctx, 374, 356, 374, 384, "#5d3a22", 8);
  line(ctx, 462, 356, 462, 384, "#5d3a22", 8);
  line(ctx, 370, 326, 370, 356, "#5d3a22", 7);
  line(ctx, 466, 326, 466, 356, "#5d3a22", 7);
  if (!altered) {
    ctx.save();
    ctx.translate(414, 342);
    ctx.rotate(-0.08);
    roundRect(ctx, -24, -10, 48, 18, 4, "#e23b3b");
    roundRect(ctx, -20, -7, 40, 12, 3, "#fff7e8");
    line(ctx, 0, -7, 0, 5, "#d8c49a", 3);
    ctx.restore();
  }
  const wing = altered ? "#4a90e8" : "#ff9f43";
  ellipse(ctx, 310, 204, 15, 9, wing, -0.6);
  ellipse(ctx, 334, 204, 15, 9, wing, 0.6);
  ellipse(ctx, 312, 220, 11, 7, wing, 0.6);
  ellipse(ctx, 332, 220, 11, 7, wing, -0.6);
  ellipse(ctx, 322, 212, 4.5, 13, "#33244d");
  circle(ctx, 322, 198, 5, "#33244d");
  line(ctx, 320, 194, 310, 184, "#33244d", 2.5);
  line(ctx, 324, 194, 334, 184, "#33244d", 2.5);
  circle(ctx, 308, 202, 3.4, "rgba(255,255,255,0.75)");
  circle(ctx, 336, 202, 3.4, "rgba(255,255,255,0.75)");
}

function drawFlowersMushroomLantern(ctx, altered) {
  const petal = altered ? "#ffd76e" : "#ff7aa8";
  for (const [x, y] of [[472, 396], [502, 386], [532, 398], [488, 412], [518, 414]]) {
    line(ctx, x, y + 22, x, y + 4, "#3f9b63", 4);
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(angle) * 8, y + Math.sin(angle) * 8, 6.5, petal);
    }
    circle(ctx, x, y, 5, "#fff3b0");
  }
  roundRect(ctx, 86, 392, 20, 26, 8, "#f2e3c8");
  ctx.beginPath();
  ctx.arc(96, 394, 30, Math.PI, Math.PI * 2);
  ctx.fillStyle = "#d64545";
  ctx.fill();
  if (!altered) {
    circle(ctx, 82, 380, 6, "#ffffff");
    circle(ctx, 104, 372, 7, "#ffffff");
    circle(ctx, 114, 386, 5, "#ffffff");
  }
  roundRect(ctx, 130, 404, 14, 18, 6, "#f2e3c8");
  ctx.beginPath();
  ctx.arc(137, 406, 20, Math.PI, Math.PI * 2);
  ctx.fillStyle = "#b388ff";
  ctx.fill();
  circle(ctx, 137, 396, 4.5, "#ffffff");
  line(ctx, 548, 252, 548, 344, "#33404f", 6);
  lantern(ctx, 548, 302, 18, altered ? "#5b6470" : "#ffb340", !altered);
}

export function drawGardenScene(ctx, altered) {
  drawTwilightSky(ctx, altered);
  drawObservatory(ctx, altered);
  drawGardenGround(ctx, altered);
  drawTreesAndOwl(ctx, altered);
  drawFountain(ctx, altered);
  drawBenchBookAndButterfly(ctx, altered);
  drawFlowersMushroomLantern(ctx, altered);
}
