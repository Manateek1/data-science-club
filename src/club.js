// Bookmarks from the 2026 event homepage still point to the right section.
function openEventBookmark() {
  if (['#schedule', '#awards', '#photos', '#prizes', '#sponsors', '#faq'].includes(location.hash)) {
    location.replace('/datafest' + location.hash);
  }
}
openEventBookmark();
window.addEventListener('hashchange', openEventBookmark);

// Draw a wireframe surface at the hero's own size, including on high-DPI displays.
const canvas = document.querySelector('.wave');
const ctx = canvas.getContext('2d');
const mobile = matchMedia('(max-width: 760px)');

function draw() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  ctx.scale(scale, scale);
  const compact = mobile.matches;
  const start = compact ? -0.1 * w : w / 2 - Math.min(w * 0.15, 220);
  const height = compact ? Math.min(w * .38, 202) : h;
  const ink = ctx.createLinearGradient(start, 0, w, 0);
  ink.addColorStop(0, '#2869ff00');
  ink.addColorStop(.3, compact ? '#4984ff80' : '#4984ff20');
  ink.addColorStop(.7, '#1055f9ba');
  ink.addColorStop(1, '#003ecc');
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  const rows = compact ? 38 : 66;
  const cols = compact ? 55 : 88;
  const surface = [];
  for (let i = 0; i <= rows; i++) {
    const z = i / rows;
    const line = [];
    for (let j = 0; j <= cols; j++) {
      const u = j / cols;
      const x = start + u * (w - start);
      const peak = Math.exp(-(((u - .79 - .13 * z) / .18) ** 2));
      const swell = Math.sin(u * 8.8 + z * 4.3);
      const y = .73 + .39 * z - (.49 + .11 * Math.cos(z * 6)) * peak + .105 * swell;
      line.push([x, h - height + height * y]);
    }
    surface.push(line);
  }
  const stroke = (points, alpha, width) => {
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (const p of points) ctx.lineTo(...p);
    ctx.stroke();
  };
  surface.forEach((line, i) => stroke(line, .88 - i / rows * .42, 1));
  for (let j = 0; j <= cols; j++) {
    stroke(surface.map(line => line[j]), .32, .75);
  }
  ctx.globalAlpha = 1;
  surface.forEach((line, i) => {
    if (i % 4) return;
    for (let j = 0; j <= cols; j += 4) {
      ctx.beginPath();
      ctx.arc(...line[j], compact ? 1.4 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

new ResizeObserver(draw).observe(canvas);
mobile.addEventListener('change', draw);
