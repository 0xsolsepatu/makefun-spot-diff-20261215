// Small canvas drawing helpers shared by every painted scene.
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function skyGradient(ctx, stops, height = 450) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 600, height);
}

export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, fill);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 28 * scale, 13 * scale, fill);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 30 * scale, 14 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 27 * scale, 16 * scale, fill);
}

export function star(ctx, x, y, r, fill) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    points.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
  }
  poly(ctx, points, fill);
}

export function lantern(ctx, x, y, r, body, glow) {
  if (glow) {
    const halo = ctx.createRadialGradient(x, y, 2, x, y, r * 3.2);
    halo.addColorStop(0, "rgba(255, 205, 92, 0.55)");
    halo.addColorStop(1, "rgba(255, 205, 92, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  }
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = "rgba(70, 35, 10, 0.55)";
  ctx.lineWidth = 1.6;
  for (const offset of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x + offset * r, y, r * 0.34, r * 0.96, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - r * 0.42, y - r - 4, r * 0.84, 7, 3, "#5a3418");
  roundRect(ctx, x - r * 0.42, y + r - 2, r * 0.84, 7, 3, "#5a3418");
  line(ctx, x, y + r + 5, x, y + r + 15, "#e8b34b", 2.5);
  circle(ctx, x, y + r + 18, 3.5, "#e8b34b");
}

export function tree(ctx, x, y, scale, leaf, trunk = "#5d3a22") {
  roundRect(ctx, x - 6 * scale, y - 58 * scale, 12 * scale, 62 * scale, 5 * scale, trunk);
  line(ctx, x, y - 44 * scale, x - 30 * scale, y - 78 * scale, trunk, 7 * scale);
  line(ctx, x, y - 50 * scale, x + 32 * scale, y - 84 * scale, trunk, 7 * scale);
  circle(ctx, x, y - 104 * scale, 44 * scale, leaf);
  circle(ctx, x - 38 * scale, y - 78 * scale, 31 * scale, leaf);
  circle(ctx, x + 38 * scale, y - 80 * scale, 33 * scale, leaf);
  circle(ctx, x - 14 * scale, y - 118 * scale, 15 * scale, "rgba(255,255,255,0.16)");
}
