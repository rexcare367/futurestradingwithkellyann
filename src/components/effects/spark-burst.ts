const COLORS = ["#6ff4ff", "#ffffff", "#ffd77a", "#a77bff"]

/** Throws a ring of sparks out of an element. Used when a promo code is copied. */
export function sparkBurst(source: Element) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const box = source.getBoundingClientRect()

  for (let i = 0; i < 22; i++) {
    const spark = document.createElement("span")
    const size = 6 + Math.random() * 9
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3
    const reach = 46 + Math.random() * 70
    Object.assign(spark.style, {
      position: "fixed",
      left: `${box.left + box.width / 2 - size / 2 + Math.cos(angle) * box.width * 0.35}px`,
      top: `${box.top + box.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: COLORS[i % COLORS.length],
      clipPath: "polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%)",
      pointerEvents: "none",
      zIndex: "60",
    })
    document.body.append(spark)
    const x = Math.cos(angle) * reach
    const y = Math.sin(angle) * reach
    spark.animate(
      [
        { transform: "translate(0, 0) scale(0.4)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px) scale(1.2) rotate(90deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${x * 1.15}px, ${y * 1.15 + 34}px) scale(0) rotate(180deg)`, opacity: 0 },
      ],
      { duration: 750 + Math.random() * 350, easing: "cubic-bezier(0.1, 0.8, 0.3, 1)" },
    ).onfinish = () => spark.remove()
  }
}
