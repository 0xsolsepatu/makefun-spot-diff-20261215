// Scene one: Harbor Dawn. `altered` paints the twin with its differences.
import { circle, cloud, ellipse, lantern, line, poly, roundRect, skyGradient } from "./draw-helpers.js";

function drawSunAndClouds(ctx, altered) {
  const glow = ctx.createRadialGradient(505, 82, 8, 505, 82, 130);
  glow.addColorStop(0, "rgba(255, 214, 110, 0.95)");
  glow.addColorStop(0.35, "rgba(255, 170, 80, 0.45)");
  glow.addColorStop(1, "rgba(255, 170, 80, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(360, 0, 240, 230);
  circle(ctx, 505, 82, 34, "#ffd76e");
  circle(ctx, 505, 82, 27, "#ffe89a");
  cloud(ctx, 150, 62, 0.9, "rgba(255, 226, 205, 0.92)");
  cloud(ctx, 350, 44, 0.65, "rgba(255, 238, 220, 0.85)");
  cloud(ctx, 545, 150, 0.55, "rgba(255, 220, 200, 0.8)");
  if (!altered) drawSeagull(ctx, 438, 68, 1);
  drawSeagull(ctx, 392, 96, 0.7);
  drawSeagull(ctx, 250, 84, 0.6);
}

function drawSeagull(ctx, x, y, scale) {
  ctx.strokeStyle = "#33506b";
  ctx.lineWidth = 3.4 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18 * scale, y + 4 * scale);
  ctx.quadraticCurveTo(x - 6 * scale, y - 9 * scale, x, y + 2 * scale);
  ctx.quadraticCurveTo(x + 7 * scale, y - 9 * scale, x + 19 * scale, y + 3 * scale);
  ctx.stroke();
  ellipse(ctx, x, y + 4 * scale, 8 * scale, 4.5 * scale, "#ffffff");
  circle(ctx, x + 8 * scale, y + 1 * scale, 3.6 * scale, "#ffffff");
  poly(ctx, [[x + 11 * scale, y + 1 * scale], [x + 17 * scale, y + 3 * scale], [x + 11 * scale, y + 5 * scale]], "#ff9f2e");
}

function drawHillsAndHouses(ctx, altered) {
  poly(ctx, [[0, 268], [90, 205], [190, 248], [300, 200], [430, 252], [600, 214], [600, 320], [0, 320]], "#7d9b8a");
  poly(ctx, [[0, 292], [140, 244], [300, 282], [470, 246], [600, 284], [600, 330], [0, 330]], "#5d8570");
  drawHouse(ctx, 178, 218, "#f6d7a8", "#b5502f");
  drawHouse(ctx, 252, 232, "#f9ead2", "#7a4a8c");
  drawHouse(ctx, 418, 226, "#d9ecf2", "#2f6f8f");
  drawHouse(ctx, 486, 242, "#fbe3c2", "#c26a2d");
  if (!altered) {
    circle(ctx, 204, 140, 11, "rgba(255,255,255,0.88)");
    circle(ctx, 216, 124, 14, "rgba(255,255,255,0.8)");
    circle(ctx, 232, 106, 17, "rgba(255,255,255,0.68)");
  }
  roundRect(ctx, 196, 152, 15, 30, 3, "#8a5a44");
}

function drawHouse(ctx, x, y, wall, roof) {
  roundRect(ctx, x, y, 62, 52, 4, wall);
  poly(ctx, [[x - 8, y + 4], [x + 31, y - 28], [x + 70, y + 4]], roof);
  roundRect(ctx, x + 10, y + 14, 14, 16, 3, "#ffe9a8");
  roundRect(ctx, x + 38, y + 14, 14, 16, 3, "#bfe3ef");
  roundRect(ctx, x + 24, y + 32, 15, 20, 6, "#6b4226");
  circle(ctx, x + 35, y + 42, 2, "#ffd76e");
}

function drawLighthouse(ctx, altered) {
  poly(ctx, [[48, 322], [62, 150], [98, 150], [112, 322]], "#f7f2e6");
  poly(ctx, [[56, 262], [104, 262], [108, 300], [52, 300]], "#d64545");
  poly(ctx, [[60, 196], [100, 196], [102, 228], [58, 228]], "#d64545");
  roundRect(ctx, 70, 146, 20, 24, 8, altered ? "#33404f" : "#ffe27a");
  ctx.strokeStyle = "#8a5a44";
  ctx.lineWidth = 3;
  ctx.strokeRect(70, 146, 20, 24);
  roundRect(ctx, 54, 132, 52, 12, 5, "#33404f");
  poly(ctx, [[58, 132], [80, 108], [102, 132]], "#d64545");
  circle(ctx, 80, 104, 6, "#ffd76e");
  roundRect(ctx, 71, 282, 18, 34, 8, "#5a3a26");
  ellipse(ctx, 80, 330, 58, 13, "#49655a");
  ellipse(ctx, 38, 338, 34, 10, "#3d574d");
}

function drawSea(ctx) {
  const sea = ctx.createLinearGradient(0, 308, 0, 450);
  sea.addColorStop(0, "#3f9db8");
  sea.addColorStop(0.5, "#22779c");
  sea.addColorStop(1, "#145a7d");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 308, 600, 142);
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  const ripples = [[30, 352, 62], [150, 392, 80], [250, 352, 54], [380, 404, 88], [500, 344, 60], [70, 424, 90], [330, 430, 70], [520, 420, 64]];
  for (const [x, y, w] of ripples) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 7, x + w, y);
    ctx.stroke();
  }
  ellipse(ctx, 505, 330, 58, 7, "rgba(255, 205, 110, 0.55)");
  ellipse(ctx, 505, 352, 42, 6, "rgba(255, 205, 110, 0.4)");
  ellipse(ctx, 505, 376, 30, 5, "rgba(255, 205, 110, 0.3)");
}

function drawBigBoat(ctx, altered) {
  line(ctx, 302, 108, 302, 292, "#6b4226", 6);
  poly(ctx, [[302, 100], [302, 126], [340, 112]], altered ? "#159a8c" : "#e23b3b");
  poly(ctx, [[310, 138], [310, 272], [386, 272]], "#fff6e3");
  poly(ctx, [[294, 150], [294, 272], [232, 272]], "#ffe9c4");
  if (!altered) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(310, 138);
    ctx.lineTo(310, 272);
    ctx.lineTo(386, 272);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "#e23b3b";
    ctx.fillRect(306, 202, 86, 24);
    ctx.restore();
  }
  line(ctx, 310, 138, 386, 272, "#d8c49a", 2.5);
  line(ctx, 294, 150, 232, 272, "#d8c49a", 2.5);
  poly(ctx, [[222, 290], [398, 290], [372, 330], [250, 330]], "#8a4b2a");
  poly(ctx, [[222, 290], [398, 290], [390, 306], [232, 306]], "#a85f36");
  for (const x of [268, 302, 336]) circle(ctx, x, 314, 8, "#ffe9a8");
  ellipse(ctx, 310, 338, 104, 10, "rgba(255,255,255,0.35)");
  circle(ctx, 262, 278, 10, "#f2b183");
  roundRect(ctx, 250, 286, 24, 18, 7, "#2f6f8f");
  poly(ctx, [[248, 270], [276, 270], [262, 256]], "#ffd76e");
}

function drawSmallBoatAndPier(ctx, altered) {
  poly(ctx, [[452, 332], [548, 332], [528, 360], [470, 360]], "#2f6f8f");
  line(ctx, 500, 272, 500, 332, "#6b4226", 5);
  poly(ctx, [[508, 282], [508, 326], [544, 326]], "#ffffff");
  poly(ctx, [[492, 290], [492, 326], [464, 326]], "#ffd9d9");
  ellipse(ctx, 500, 366, 58, 8, "rgba(255,255,255,0.3)");
  roundRect(ctx, 0, 330, 190, 16, 4, "#8a5a38");
  for (const x of [18, 66, 114, 162]) roundRect(ctx, x, 342, 12, 52, 4, "#6b4226");
  for (const x of [8, 52, 96, 140]) line(ctx, x, 338, x + 34, 338, "#a8744a", 3);
  line(ctx, 122, 262, 122, 332, "#33404f", 6);
  line(ctx, 122, 262, 142, 262, "#33404f", 5);
  lantern(ctx, 122, 318, 17, altered ? "#5b6470" : "#ffb340", !altered);
  roundRect(ctx, 30, 302, 34, 30, 4, "#b07a45");
  line(ctx, 30, 312, 64, 312, "#8a5a38", 4);
  line(ctx, 30, 322, 64, 322, "#8a5a38", 4);
  circle(ctx, 47, 300, 9, "#ff8a5c");
  circle(ctx, 60, 302, 8, "#ffd76e");
  roundRect(ctx, 148, 306, 26, 26, 5, "#159a8c");
  ellipse(ctx, 161, 306, 13, 5, "#0d7a6e");
}

function drawFish(ctx, altered) {
  if (altered) return;
  ctx.save();
  ctx.translate(474, 368);
  ctx.rotate(-0.5);
  ellipse(ctx, 0, 0, 24, 11, "#ff9f43");
  poly(ctx, [[-20, 0], [-38, -13], [-38, 13]], "#f07f2e");
  circle(ctx, 12, -3, 3.4, "#22303c");
  ctx.strokeStyle = "#c45f16";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(2, 0, 10, -1.1, 1.1);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 3;
  for (const [x, y] of [[446, 392], [474, 398], [502, 392]]) {
    ctx.beginPath();
    ctx.arc(x, y, 10, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
}

export function drawHarborScene(ctx, altered) {
  skyGradient(ctx, [[0, "#7ec3e8"], [0.45, "#bfe3f2"], [0.72, "#ffe3ba"], [1, "#ffd9a8"]]);
  drawSunAndClouds(ctx, altered);
  drawHillsAndHouses(ctx, altered);
  drawSea(ctx);
  drawLighthouse(ctx, altered);
  drawBigBoat(ctx, altered);
  drawSmallBoatAndPier(ctx, altered);
  drawFish(ctx, altered);
}
