import sharp from "sharp";
let seed = 127;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const grad = (id, colors, rad = false) => {
  let tag = rad ? "radialGradient" : "linearGradient";
  return (
    "<" +
    tag +
    ' id="' +
    id +
    '">' +
    colors
      .map(
        (c, i) =>
          '<stop offset="' +
          i / (colors.length - 1) +
          '" stop-color="' +
          c +
          '"/>',
      )
      .join("") +
    "</" +
    tag +
    ">"
  );
};
const defs = `<defs>${grad("edge", ["#92918d", "#171819", "#343436", "#161513", "#312215", "#5c412a", "#111011", "#332822", "#141413", "#797671"])}
${grad("face", ["#555456", "#1c1c1f", "#0e0e10", "#161619", "#28272a", "#111112", "#060607", "#131213", "#2d2c2c"], true)}
${grad("top", ["#38383c", "#19191b", "#202023", "#101011", "#1e1d1f"])}
${grad("light", ["#be4c08", "#ffe1a5", "#ffa024", "#fc8202", "#fff1be", "#ffc052", "#ff940f", "#ffdd8e", "#aa490d"])}
${grad("lava", ["#fffbd8", "#ffd569", "#ff9000", "#a84804", "#321907", "#171411"], true)}
${[2, 6, 18, 38].map((n) => '<filter x="-100%" y="-150%" width="300%" height="400%" id="b' + n + '"><feGaussianBlur stdDeviation="' + n + '"/></filter>').join("")}</defs>`;
const slab = (s, y, h, fill, stroke = "none", w = 1) =>
  `<g transform="translate(0 ${y}) scale(${s})"><path fill="${fill}" stroke="${stroke}" stroke-width="${w}" d="M-277 -10L-24 -135Q0 -147 24 -135L277 -10Q287 -5 287 0v${h}q0 5 -10 10L24 ${135 + h}Q0 ${147 + h} -24 ${135 + h}L-277 ${10 + h}Q-287 ${5 + h} -287 ${h}V0Q-287 -5 -277 -10Z"/></g>`;
const glow = (s, y) =>
  [18, 6, 2, 0]
    .map((n) =>
      `<g filter="url(#b${n})">${slab(s, y, 0, "none", n ? "#ff8500" : "url(#light)", n ? n * 0.62 + 2 : 2.2)}</g>`.replace(
        'filter="url(#b0)"',
        "",
      ),
    )
    .join("");
const plane = (body, y = 0) =>
  `<g transform="translate(0 ${y}) matrix(.71 .35 -.71 .35 0 0)">${body}</g>`;
const circuits = many(
  4,
  (i) =>
    `<g transform="rotate(${90 * i})">` +
    many(27, (j) => {
      let x = j * 9 - 117,
        d = rnd() * 55 + 72;
      return `<path d="M${x} 192v-${192 - d - 14}l${x > 0 ? -14 : 14} -14v-15" stroke="${rnd() < 0.16 ? "#ffad49" : "#aaaaaa"}" fill="none" opacity="${rnd() * 0.5}" stroke-width=".8"/><circle cx="${x}" cy="186" r="1.4" fill="#ffbd67" opacity="${rnd()}"/>`;
    }) +
    "</g>",
);
const logo =
  '<path d="M-41 -38L-86 0L-41 38M41 -38L86 0L41 38M15 -60L-15 60" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="15"/>';
const plate = (top) =>
  slab(0.975, 11, 34, "#050506", "#524135") +
  glow(0.97, 42) +
  slab(0.994, 1, 34, "url(#edge)", "#aa8d65", 0.8) +
  slab(1, 0, 31, "url(#edge)", "#161517", 2) +
  [-1, 1]
    .map(
      (dir) =>
        `<g transform="scale(${dir} 1) matrix(1 -.494 0 1 0 147)">` +
        many(
          34,
          (j) =>
            `<rect x="${28 + j * 5}" y="6" width="2.6" height="17" rx="1" fill="#050504" stroke="#797770" stroke-width=".44"/>`,
        ) +
        many(
          4,
          (j) =>
            `<circle cx="${223 + j * 12}" cy="14" r="4.5" fill="#080808"/><circle cx="${223 + j * 12}" cy="14" r="2.4" fill="#ffbf4a"/><circle cx="${223 + j * 12}" cy="14" r="6" filter="url(#b6)" fill="#ff8b06"/>`,
        ) +
        "</g>",
    )
    .join("") +
  slab(1, 0, 3, "url(#edge)", "#797776") +
  slab(1, 0, 0, "url(#top)", "#dad6cc", 1.3) +
  slab(0.975, 0, 0, "none", "#080808", 2) +
  slab(0.953, 0, 0, "none", "#767575", 0.7) +
  plane(circuits) +
  (top
    ? slab(0.49, -2, 0, "#111113", "#4a4948") +
      slab(0.465, -3, 0, "none", "#272729") +
      plane(
        [18, 6, 2, 0]
          .map(
            (n) =>
              `<g transform="rotate(-14)" stroke="${n ? "#ff8900" : "#ffdb88"}" ${n ? 'filter="url(#b' + n + ')"' : ""}>${logo}</g>`,
          )
          .join(""),
        -3,
      )
    : slab(0.91, -1, 0, "url(#lava)") +
      glow(0.855, -2) +
      slab(0.78, -5, 0, "#ffc256", "#ffdb78") +
      `<g filter="url(#b18)">${slab(0.84, -24, 0, "#ff9800")}</g>` +
      glow(0.74, -30));
const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1600" viewBox="-450 -400 900 800">${defs}${body}</svg>`;
let all = "";
for (let i = 0; i < 3; i++) {
  const layer = `<g transform="translate(0 ${105 - i * 128})">${plate(i === 2)}</g>`;
  all += layer;
  await sharp(Buffer.from(wrap(layer)))
    .webp({ quality: 94 })
    .toFile("public/plate" + i + ".webp");
}
const paths = many(
  4,
  (i) =>
    `<g transform="rotate(${90 * i})">` +
    many(18, (j) => {
      let x = j * 21 - 178,
        k = 220 + rnd() * 155;
      return `<path d="M${x} 120V${k}l65 65v280" stroke="${j % 3 ? "#72502d" : "#fe930f"}" opacity="${0.12 + rnd() * 0.45}" stroke-width="1" fill="none"/><circle cx="${x}" cy="${k}" r="2" fill="#ffa428"/>`;
    }) +
    "</g>",
);
const bg =
  plane(paths, 144) +
  many(195, () => {
    let x = rnd() * 860 - 430,
      y = rnd() * 710 - 355,
      r = rnd() ** 4 * 2 + 0.4;
    return (
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffbf60" opacity="${rnd()}"/>` +
      (r > 1.7
        ? `<circle cx="${x}" cy="${y}" r="5" filter="url(#b6)" fill="#ff8100"/>`
        : "")
    );
  });
await sharp(Buffer.from(wrap(bg)))
  .webp({ quality: 91 })
  .toFile("public/circuit.webp");
await sharp(Buffer.from(wrap(bg + all)))
  .flatten({ background: "#0a0a0b" })
  .resize(620)
  .png()
  .toFile("public/stack.png");
await sharp("public/circuit.webp")
  .composite([0, 1, 2].map((i) => ({ input: "public/plate" + i + ".webp" })))
  .png()
  .toBuffer()
  .then((buffer) =>
    sharp(buffer)
      .resize(756)
      .webp({ quality: 75, alphaQuality: 42 })
      .toFile("public/mobile.webp"),
  );
