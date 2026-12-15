// Scene two: Night Market. `altered` paints the twin with its differences.
import { circle, ellipse, lantern, line, poly, roundRect, skyGradient, star } from "./draw-helpers.js";

function drawNightSky(ctx, altered) {
  skyGradient(ctx, [[0, "#141a3d"], [0.55, "#2b2350"], [1, "#4a2b52"]]);
  const stars = [[40, 40], [110, 78], [190, 34], [268, 66], [348, 30], [420, 82], [560, 120], [70, 140], [470, 36]];
  for (const [x, y] of stars) star(ctx, x, y, 5, "rgba(255, 240, 190, 0.9)");
  circle(ctx, 548, 62, 30, "#f7ead0");
  circle(ctx, 534, 54, 26, "#1d1c44");
  if (!altered) star(ctx, 506, 62, 13, "#ffe27a");
  ellipse(ctx, 120, 52, 70, 14, "rgba(90, 80, 150, 0.45)");
  ellipse(ctx, 390, 110, 84, 15, "rgba(90, 80, 150, 0.35)");
}

function drawRoofs(ctx, altered) {
  poly(ctx, [[0, 190], [0, 120], [90, 84], [190, 120], [190, 190]], "#33244d");
  poly(ctx, [[-8, 126], [90, 78], [198, 126], [184, 140], [90, 96], [6, 140]], "#8c3b54");
  poly(ctx, [[400, 196], [400, 128], [500, 92], [600, 128], [600, 196]], "#2c2147");
  poly(ctx, [[392, 134], [500, 86], [608, 134], [594, 148], [500, 104], [406, 148]], "#5c4a8c");
  for (const [x, y] of [[44, 150], [118, 150], [440, 156], [540, 156]]) {
    roundRect(ctx, x, y, 30, 36, 5, "#ffd98a");
    line(ctx, x + 15, y, x + 15, y + 36, "#8a5a38", 3);
    line(ctx, x, y + 18, x + 30, y + 18, "#8a5a38", 3);
  }
  if (!altered) drawRoofCat(ctx, 148, 112);
}

function drawRoofCat(ctx, x, y) {
  ellipse(ctx, x, y + 6, 20, 11, "#1d1830");
  circle(ctx, x + 17, y - 4, 10, "#1d1830");
  poly(ctx, [[x + 9, y - 11], [x + 12, y - 22], [x + 17, y - 12]], "#1d1830");
  poly(ctx, [[x + 19, y - 12], [x + 25, y - 21], [x + 26, y - 9]], "#1d1830");
  ctx.strokeStyle = "#1d1830";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 8);
  ctx.quadraticCurveTo(x - 36, y - 6, x - 28, y - 22);
  ctx.stroke();
  circle(ctx, x + 14, y - 5, 2, "#ffe27a");
  circle(ctx, x + 21, y - 5, 2, "#ffe27a");
}

function drawStringLights(ctx, altered) {
  const strings = [
    { from: [10, 150], to: [300, 104], sag: 58 },
    { from: [300, 104], to: [590, 150], sag: 58 },
  ];
  const colors = ["#ffb340", "#ff5d73", "#2ee6c8", "#ffe27a", "#b388ff"];
  for (const strand of strings) {
    ctx.strokeStyle = "rgba(20, 14, 36, 0.9)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(strand.from[0], strand.from[1]);
    ctx.quadraticCurveTo(300, strand.from[1] + strand.sag, strand.to[0], strand.to[1]);
    ctx.stroke();
    for (let i = 1; i < 10; i++) {
      const t = i / 10;
      const x = (1 - t) * (1 - t) * strand.from[0] + 2 * (1 - t) * t * 300 + t * t * strand.to[0];
      const y = (1 - t) * (1 - t) * strand.from[1] + 2 * (1 - t) * t * (strand.from[1] + strand.sag) + t * t * strand.to[1];
      if (altered && Math.abs(x - 238) < 16 && y < 130) continue;
      line(ctx, x, y, x, y + 8, "#14102a", 2.5);
      circle(ctx, x, y + 15, 7, colors[i % colors.length]);
      circle(ctx, x - 2, y + 12, 2.2, "rgba(255,255,255,0.85)");
    }
  }
}

function drawStall(ctx, x, awningA, awningB, goods) {
  roundRect(ctx, x, 250, 196, 150, 8, "#4a2f3f");
  roundRect(ctx, x + 12, 268, 172, 86, 6, "#6b4230");
  for (let i = 0; i < 7; i++) {
    poly(ctx, [[x - 8 + i * 30, 252], [x + 22 + i * 30, 252], [x + 12 + i * 30, 196], [x + 2 + i * 30, 196]], i % 2 ? awningB : awningA);
  }
  for (let i = 0; i < 7; i++) circle(ctx, x + 7 + i * 30, 254, 15, i % 2 ? awningB : awningA);
  line(ctx, x + 8, 252, x + 8, 404, "#33202c", 7);
  line(ctx, x + 188, 252, x + 188, 404, "#33202c", 7);
  roundRect(ctx, x + 4, 348, 188, 18, 5, "#8a5a38");
  goods(ctx, x);
}

function drawFruitGoods(ctx, x, altered) {
  const apple = altered ? "#7ac74f" : "#e23b3b";
  roundRect(ctx, x + 22, 356, 92, 42, 5, "#a8744a");
  for (const [dx, dy] of [[38, 362], [62, 356], [86, 362], [50, 348], [74, 348]]) {
    circle(ctx, x + dx, dy + 14, 13, apple);
    line(ctx, x + dx, dy + 2, x + dx + 4, dy - 6, "#5d3a22", 3);
    ellipse(ctx, x + dx + 9, dy - 4, 7, 3.5, "#4d9b47", -0.5);
  }
  roundRect(ctx, x + 126, 360, 58, 38, 5, "#8a5a38");
  for (const [dx, dy] of [[140, 366], [162, 362], [150, 350]]) circle(ctx, x + dx, dy + 8, 12, "#ffb340");
  lantern(ctx, x + 52, 302, 17, "#ff8a5c", true);
  lantern(ctx, x + 150, 302, 17, "#2ee6c8", true);
}

function drawClothGoods(ctx, x, altered) {
  const bolts = ["#b388ff", "#ff5d73", "#2ee6c8", "#ffb340"];
  bolts.forEach((color, i) => {
    roundRect(ctx, x + 24 + i * 38, 292, 28, 66, 8, color);
    roundRect(ctx, x + 24 + i * 38, 292, 28, 12, 6, "rgba(255,255,255,0.35)");
  });
  circle(ctx, x + 150, 392, 20, "#ffd98a");
  star(ctx, x + 150, 392, 11, "#d97b16");
  drawVendor(ctx, x - 18, 330, altered);
}

function drawVendor(ctx, x, y, altered) {
  roundRect(ctx, x - 20, y + 6, 42, 58, 14, "#159a8c");
  circle(ctx, x + 1, y - 16, 17, "#c98a5e");
  if (!altered) {
    ellipse(ctx, x + 1, y - 32, 27, 8, "#ffd76e");
    roundRect(ctx, x - 15, y - 48, 32, 20, 8, "#ffb340");
  } else {
    ctx.beginPath();
    ctx.arc(x + 1, y - 20, 17, Math.PI, Math.PI * 2);
    ctx.fillStyle = "#2b1c14";
    ctx.fill();
  }
  circle(ctx, x - 6, y - 17, 2.4, "#241305");
  circle(ctx, x + 8, y - 17, 2.4, "#241305");
  ctx.strokeStyle = "#241305";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x + 1, y - 9, 7, 0.25, Math.PI - 0.25);
  ctx.stroke();
  line(ctx, x - 18, y + 22, x - 38, y + 46, "#c98a5e", 9);
  line(ctx, x + 20, y + 22, x + 40, y + 40, "#c98a5e", 9);
}

function drawSignAndPlant(ctx, altered) {
  line(ctx, 458, 128, 458, 160, "#14102a", 4);
  circle(ctx, 458, 192, 31, "#f7ead0");
  ctx.strokeStyle = "#8c3b54";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(458, 192, 29, 0, Math.PI * 2);
  ctx.stroke();
  if (altered) {
    star(ctx, 458, 192, 17, "#8c3b54");
  } else {
    ellipse(ctx, 452, 192, 17, 9, "#2f6f8f");
    poly(ctx, [[466, 192], [482, 182], [482, 202]], "#2f6f8f");
    circle(ctx, 444, 189, 2.6, "#ffffff");
  }
  roundRect(ctx, 492, 258, 60, 62, 6, "#ffd98a");
  line(ctx, 522, 258, 522, 320, "#8a5a38", 4);
  if (!altered) {
    poly(ctx, [[508, 320], [536, 320], [531, 296], [513, 296]], "#b5502f");
    for (const [dx, dy] of [[522, 282], [508, 290], [536, 290], [515, 274], [530, 274]]) {
      ellipse(ctx, dx, dy, 9, 5, "#4d9b47", dx < 522 ? -0.7 : 0.7);
    }
    circle(ctx, 522, 284, 5, "#ff5d73");
  }
}

function drawGround(ctx) {
  ctx.fillStyle = "#2a1e3d";
  ctx.fillRect(0, 400, 600, 50);
  ctx.strokeStyle = "rgba(255, 220, 170, 0.22)";
  ctx.lineWidth = 3;
  for (const [x, y, w] of [[30, 424, 70], [180, 436, 90], [330, 422, 76], [470, 436, 92]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  ellipse(ctx, 300, 424, 120, 12, "rgba(255, 179, 64, 0.14)");
}

export function drawMarketScene(ctx, altered) {
  drawNightSky(ctx, altered);
  drawRoofs(ctx, altered);
  drawStringLights(ctx, altered);
  lantern(ctx, 300, 152, 30, altered ? "#8c6fe8" : "#ffb340", true);
  line(ctx, 300, 104, 300, 118, "#14102a", 4);
  drawStall(ctx, 26, altered ? "#159a8c" : "#e23b3b", "#fff3e0", (c, x) => drawFruitGoods(c, x, altered));
  drawStall(ctx, 378, "#5c4a8c", "#ffe9c4", (c, x) => drawClothGoods(c, x, altered));
  drawSignAndPlant(ctx, altered);
  drawGround(ctx);
}
