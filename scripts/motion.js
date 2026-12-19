/* Air, water and celebrations. Motion never gates navigation or a quiz answer. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const random = (a, b) => a + Math.random() * (b - a);
  const colors = [
    "#ffd546",
    "#ff865d",
    "#67dbad",
    "#6bc7ff",
    "#b3a5ff",
    "#ff839c",
  ];

  function floaters(area, kind, amount, box) {
    const [x0, x1, y0, y1] = box;
    for (let i = 0; i < amount; i++) {
      const el = document.createElement("i");
      el.className = "fx-" + kind;
      const duration =
        kind === "water"
          ? random(2, 5)
          : kind === "cloud"
            ? random(20, 30)
            : random(6, 12);
      el.style.cssText = `left:${random(x0, x1)}%;top:${random(y0, y1)}%;
     --time:${duration}s;--delay:-${random(0, duration)}s;--s:${random(0.5, 1.25)};`;
      area.append(el);
    }
  }
  function scenery(area) {
    if (!area || reduced.matches) return;
    floaters(area, "water", 20, [37, 70, 65, 92]);
    floaters(area, "cloud", 3, [3, 51, 2, 19]);
    floaters(area, "petal", 12, [77, 105, -10, 0]);
    floaters(area, "pollen", 9, [68, 98, 74, 100]);
  }
  function burst(node, amount = 28, mode = "confetti") {
    if (!node || reduced.matches || !Element.prototype.animate) return;
    const rect = node.getBoundingClientRect();
    const parent = node.closest("dialog") || document.body;
    const layer = document.createElement("div");
    layer.className = "burst";
    layer.ariaHidden = "true";
    parent.append(layer);
    for (let i = 0; i < amount; i++) {
      const part = document.createElement("i");
      const dx = random(-1, 1) * Math.min(innerWidth * 0.43, 320);
      const dy = random(40, 180);
      const spin = random(-330, 330);
      const x = rect.left + rect.width / 2,
        y = rect.top + rect.height / 2;
      part.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};`;
      if (mode === "star") {
        part.className = "star-bit";
        part.style.background = i % 2 ? "#ffbd26" : "#ff6882";
      }
      layer.append(part);
      const motion = part.animate(
        [
          { transform: "scale(.35)", opacity: 0 },
          { opacity: 1, offset: 0.06 },
          {
            transform: `translate(${dx * 0.65}px,${-dy}px) rotate(${spin}deg)`,
            offset: 0.45,
            opacity: 1,
          },
          {
            transform: `translate(${dx}px,${dy * 0.82}px) rotate(${spin * 2}deg) scale(.45)`,
            opacity: 0,
          },
        ],
        {
          duration: random(730, 1320),
          easing: "cubic-bezier(.2,.7,.45,1)",
          delay: random(0, 140),
          fill: "both",
        },
      );
      motion.onfinish = () => part.remove();
    }
    setTimeout(() => layer.remove(), 1600);
  }
  function travel(panel) {
    if (reduced.matches || !panel.animate) return;
    panel.animate(
      [
        { transform: "translateY(20px) scale(.965)", opacity: 0.2 },
        { transform: "translateY(0) scale(1)", opacity: 1 },
      ],
      { duration: 260, easing: "cubic-bezier(.16,.86,.38,1)" },
    );
  }
  window.TankenMotion = { scenery, burst, travel, reduced };
})();
