import React from "react";
import { OCCASIONS } from "../Data/appData";
import { useReveal } from "../hooks/UseReveal";

export function Occasions() {
  return (
    <section
      id="occasions"
      className="py-20 md:py-24 relative overflow-hidden"
      style={{ background: "var(--surface-color)" }}
    >
      {/* Soft blob (less harsh) */}
      <div
        className="absolute -z-0 rounded-full blur-3xl"
        style={{
          left: "-8%",
          bottom: "-10%",
          width: "320px",
          height: "320px",
          opacity: 0.12,
          background:
            "radial-gradient(circle, var(--secondary-color), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-14">
          <span
            className="inline-block text-xs sm:text-sm tracking-widest uppercase px-4 py-1.5 rounded-full"
            style={{
              background: "rgba(138,90,109,.08)",
              color: "var(--accent-color)",
            }}
          >
            Every Moment
          </span>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-3">
            Gifts for <span className="grad-text">Every Occasion</span>
          </h2>

          <p
            className="text-sm sm:text-base max-w-lg mx-auto"
            style={{ color: "var(--text-light)" }}
          >
            Whether it's a whispered confession or a roaring birthday party — we
            have something made just for that moment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {OCCASIONS.map((o, i) => {
            const [ref, vis] = useReveal();

            return (
              <div
                key={o.name}
                ref={ref}
                className="group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500"
                style={{
                  opacity: vis ? 1 : 0,
                  transform: vis ? "translateY(0)" : "translateY(30px)",
                  transition: `all .7s ${i * 0.08}s`,
                }}
              >
                {/* Background */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: o.bg,
                  }}
                />

                {/* Soft overlay (depth) */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/40" />

                {/* Content */}
                <div className="relative p-6 sm:p-7 flex flex-col h-full">
                  {/* Emoji */}
                  <div
                    className="text-4xl sm:text-5xl mb-4 transition-transform duration-500"
                    style={{
                      filter: "drop-shadow(0 6px 18px rgba(0,0,0,.25))",
                    }}
                  >
                    {o.emoji}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg sm:text-xl font-semibold mb-2 text-white">
                    {o.name}
                  </h3>

                  {/* Desc */}
                  <p className="text-xs sm:text-sm leading-relaxed text-white/85 mb-5">
                    {o.desc}
                  </p>

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* CTA Button */}
                  <button className="relative overflow-hidden tracking-wider text-[11px] sm:text-sm font-light px-4 py-2 rounded-full border border-(--warm-color)/40 text-white self-start cursor-pointer">
                    {/* fill animation */}
                    <span
                      className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"
                      style={{ background: "var(--primary-color)" }}
                    />

                    {/* text */}
                    <span className="relative z-10">Shop {o.name} →</span>
                  </button>
                </div>

                {/* Hover lift */}
                <div className="absolute inset-0 rounded-3xl pointer-events-none transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] group-hover:-translate-y-1" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-14"
        >
          <path
            d="M0,30 C360,60 1080,0 1440,40 L1440,60 L0,60 Z"
            fill="var(--background-color)"
          />
        </svg>
      </div>
    </section>
  );
}
