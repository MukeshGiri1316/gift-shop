import React from "react";

export function CTA() {
  return (
    <section id="cta" className="py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, var(--accent-color), var(--primary-color) 50%, #d4806b)",
        }}
      />
      <span className="absolute top-8 left-10 opacity-20 text-5xl animate-float">
        🎀
      </span>
      <span className="absolute bottom-8 right-12 opacity-20 text-4xl animate-floatR">
        🧶
      </span>
      <span className="absolute top-1/2 left-1/4 opacity-10 text-3xl animate-wiggle">
        💝
      </span>
      <div className="max-w-3xl mx-auto px-6 text-center ">
        <h2 className="font-display text-primary text-4xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="grad-text italic">Your Story</span>,
          <br />
          <em>Handwoven</em> Into a Gift.
        </h2>
        <p className="font-body text-lg opacity-90 mb-10 max-w-xl mx-auto">
          Tell us who it's for, what they love, and the occasion — and we'll
          craft something they'll treasure forever.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="mailto:hello@knottedwithlove.in"
            className="btn-shimmer text-white text-md px-8 py-4.5 rounded-full shadow-xl transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            Order a Custom Gift 🎁
          </a>
          <a
            href="#products"
            className="border-2 border-opacity-60  font-sans font-medium text-md px-8 py-4.5 rounded-full transition-all hover:-translate-y-1"
            style={{
              borderColor: "var(--muted-color)"
            }}
          >
            Browse Products →
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-6 justify-center">
          {[
            "📦 Ships across India",
            "🎀 Gift wrapping included",
            "📸 Preview before dispatch",
          ].map((t) => (
            <span key={t} className="font-sans text-sm opacity-80">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
