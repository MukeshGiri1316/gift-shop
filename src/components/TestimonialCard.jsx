// ─────────────────────────────────────────────
// COMPONENT: TestimonialCard

import { useReveal } from "../hooks/UseReveal";

// ─────────────────────────────────────────────
export function TestimonialCard({ review, delay }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className="testi-card rounded-3xl p-7"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .7s ${delay}, transform .7s ${delay}`,
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-2xl shrink-0"
          style={{
            background:
              "linear-gradient(135deg, var(--secondary-color), var(--warm-color))",
          }}
        >
          {review.avatar}
        </div>
        <div>
          <div
            className="font-display font-semibold text-sm"
            style={{ color: "var(--text-color)" }}
          >
            {review.name}
          </div>
          <div
            className="font-sans text-xs"
            style={{ color: "var(--text-light)" }}
          >
            {review.loc}
          </div>
        </div>
        <div className="ml-auto flex gap-0.5">
          {"★"
            .repeat(review.stars)
            .split("")
            .map((_, i) => (
              <span key={i} className="star">
                ★
              </span>
            ))}
        </div>
      </div>
      <p
        className="font-body text-sm leading-relaxed italic"
        style={{ color: "var(--text-light)" }}
      >
        "{review.quote}"
      </p>
    </div>
  );
}
