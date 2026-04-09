// ─────────────────────────────────────────────
// COMPONENT: Hero
// ─────────────────────────────────────────────

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* BG blobs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top Left */}
        <div
          className="absolute rounded-full blur-lg"
          style={{
            top: "3%",
            left: "1%",
            width: "220px",
            height: "220px",
            background:
              "radial-gradient(circle, var(--secondary-color), var(--warm-color))",
            opacity: 0.5,
          }}
        />

        {/* Top Right */}
        <div
          className="absolute rounded-full blur-md"
          style={{
            top: "10%",
            right: "8%",
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, var(--primary-color), transparent 70%)",
            opacity: 0.4,
          }}
        />

        {/* Bottom Left */}
        {/* <div
          className="absolute rounded-full blur-md"
          style={{
            bottom: "8%",
            left: "10%",
            width: "240px",
            height: "240px",
            background:
              "radial-gradient(circle, #e8b4c0, var(--secondary-color))",
            opacity: 0.45,
          }}
        /> */}

        {/* Bottom Right (NEW - adds balance) */}
        <div
          className="absolute rounded-full blur-2xl"
          style={{
            bottom: "5%",
            right: "5%",
            width: "180px",
            height: "180px",
            background:
              "radial-gradient(circle, var(--accent-color), transparent 70%)",
            opacity: 0.35,
          }}
        />
      </div>

      {/* Thread lines */}
      <svg
        className="thread-line"
        style={{ top: 0, left: 0, width: "100%", height: "100%" }}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-50 200 Q 300 50 600 250 T 1300 150 T 1500 320"
          stroke="var(--accent-color)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="8 6"
        />
        <path
          d="M-30 600 Q 400 750 800 580 T 1480 700"
          stroke="var(--text-color)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 8"
        />
      </svg>

      {/* Floating deco */}
      {[
        { el: "🧶", s: { top: "12%", left: "6%" }, cls: "animate-float" },
        {
          el: "🎀",
          s: { top: "18%", right: "8%", animationDelay: "1s" },
          cls: "animate-float",
        },
        {
          el: "🌸",
          s: { bottom: "22%", left: "6%", animationDelay: ".5s" },
          cls: "animate-floatR",
        },
        {
          el: "💝",
          s: { bottom: "16%", right: "6%", animationDelay: "1.6s" },
          cls: "animate-float",
        },
      ].map((d, i) => (
        <span key={i} className={`deco ${d.cls}`} style={d.s}>
          {d.el}
        </span>
      ))}

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Text */}
        <div className="text-center md:text-left">
          <span
            className="inline-block font-sans text-xs sm:text-sm tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{
              background: "rgba(201,123,110,.12)",
              color: "var(--primary-color)",
              border: "1px solid rgba(201,123,110,.25)",
            }}
          >
            ✨ Handcrafted with Intention
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="grad-text">Handmade</span>
            <br />
            <em style={{ color: "var(--accent-color)" }}>with Love,</em>
            <br />
            <span style={{ color: "var(--text-color)" }}>Gifted</span>{" "}
            <span className="grad-text">with Heart.</span>
          </h1>

          <p
            className="font-body text-base sm:text-lg leading-relaxed mb-8 mx-auto md:mx-0"
            style={{ color: "var(--text-light)", maxWidth: 480 }}
          >
            Every stitch, knot, and fold tells a story. We craft one-of-a-kind
            gifts that celebrate the people who matter most — because some
            moments deserve more than ordinary.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#products"
              className="btn-shimmer text-white font-sans font-semibold px-6 sm:px-8 py-3 rounded-full shadow-xl text-sm"
            >
              Explore Our Gifts →
            </a>
            <a
              href="#cta"
              className="font-sans font-medium px-6 sm:px-8 py-3 rounded-full text-sm border-2 transition-all hover:-translate-y-1"
              style={{
                borderColor: "var(--primary-color)",
                color: "var(--primary-color)",
              }}
            >
              Order Custom 🎀
            </a>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap gap-4 sm:gap-5 mt-8 justify-center md:justify-start">
            {[
              "💯 500+ Happy Customers",
              "🌿 Eco-Friendly Materials",
              "🎨 Fully Customizable",
            ].map((t) => (
              <span
                key={t}
                className="text-xs"
                style={{ color: "var(--text-light)" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Illustration */}
        <div className="relative flex items-center justify-center">
          {/* Blob behind cards */}
          <div
            className="absolute rounded-full blur-2xl animate-pulse2 
                       w-[260px] h-[260px] 
                       sm:w-[320px] sm:h-[320px] 
                       md:w-[380px] md:h-[380px]"
            style={{
              background:
                "linear-gradient(135deg, var(--secondary-color), var(--warm-color) 50%, #f5c8c0)",
              opacity: 0.6,
            }}
          />

          {/* Cards */}
          <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6">
            {[
              {
                image: "/images/crochet-flower-bouquet.png",
                label: "Crochet Gifts",
                price: "From ₹299",
                delay: "0s",
              },
              {
                image: "/images/keychain1.webp",
                label: "Wool Keychains",
                price: "From ₹149",
                delay: ".6s",
              },
              {
                image: "/images/paper-art.jpg",
                label: "Paper Art",
                price: "From ₹249",
                delay: "1.1s",
              },
              {
                image: "/images/hamper1.webp",
                label: "Custom Hampers",
                price: "From ₹599",
                delay: "1.7s",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="glass rounded-2xl shadow-xl animate-float overflow-hidden"
                style={{ animationDelay: card.delay }}
              >
                <div className="relative w-full h-32 sm:h-40 md:h-44">
                  <img
                    src={card.image}
                    alt={card.label}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-black/30" />

                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-display text-xs sm:text-sm md:text-base font-semibold text-[var(--surface-color)]">
                      {card.label}
                    </p>
                    <p className="font-sans text-[10px] sm:text-xs text-[var(--background-color)]">
                      {card.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Extra deco */}
          <span
            className="absolute top-0 right-2 text-xl animate-wiggle"
            style={{ color: "var(--primary-color)" }}
          >
            ❤️
          </span>
          <span
            className="absolute bottom-0 left-4 text-lg animate-float"
            style={{ animationDelay: "2s" }}
          >
            💕
          </span>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full h-16"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="var(--surface-color)"
          />
        </svg>
      </div>
    </section>
  );
}
