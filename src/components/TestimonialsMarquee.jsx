import { motion } from "framer-motion";
import { TestimonialCard } from "./TestimonialCard";
import { useMemo } from "react";

export function TestimonialsMarquee({ reviews }) {
  const mid = Math.ceil(reviews.length / 2);
  const row1 = reviews.slice(0, mid);
  const row2 = reviews.slice(mid);

  const duration = useMemo(() => {
    if (typeof window === "undefined") return 30;
    return window.innerWidth < 640 ? 20 : 30;
  }, []);

  return (
    <div className="relative w-full overflow-hidden py-8 sm:py-10">
      {/* 🔥 LEFT FADE */}
      <div className="pointer-events-none hidden md:block absolute left-0 top-0 h-full w-12 sm:w-20 z-10 bg-gradient-to-r from-[var(--background-color)] to-transparent backdrop-blur-sm" />

      {/* 🔥 RIGHT FADE */}
      <div className="pointer-events-none hidden md:block absolute right-0 top-0 h-full w-12 sm:w-20 z-10 bg-gradient-to-l from-[var(--background-color)] to-transparent backdrop-blur-sm" />

      {/* ROW 1 */}
      <div className="overflow-hidden w-full">
        <motion.div
          className="flex gap-4 sm:gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration,
          }}
        >
          {[...row1, ...row1].map((review, i) => (
            <div
              key={`r1-${i}`}
              className="min-w-[240px] sm:min-w-[280px] md:min-w-[320px] lg:min-w-[360px] max-w-[85vw] sm:max-w-none"
            >
              <TestimonialCard review={review} delay={`${i * 0.05}s`} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* ROW 2 */}
      <div className="overflow-hidden w-full mt-4 sm:mt-6">
        <motion.div
          className="flex gap-4 sm:gap-6 w-max"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: duration + 5,
          }}
        >
          {[...row2, ...row2].map((review, i) => (
            <div
              key={`r2-${i}`}
              className="min-w-[240px] sm:min-w-[280px] md:min-w-[320px] lg:min-w-[360px] max-w-[85vw] sm:max-w-none"
            >
              <TestimonialCard review={review} delay={`${i * 0.05}s`} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
