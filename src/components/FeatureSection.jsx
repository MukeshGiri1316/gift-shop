import { useReveal } from "../hooks/UseReveal";
import { FEATURES } from "../Data/appData";

export function FeatureSection() {
  const [headRef, headVis] = useReveal();
  const [imgRef, imgVis] = useReveal();

  return (
    <section
      id="why-us"
      className="py-20 md:py-28 relative overflow-hidden bg-(--background-color)"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-14 md:gap-20 items-center">
          {/* LEFT: Features */}
          <div
            ref={headRef}
            className="order-1"
            style={{
              opacity: headVis ? 1 : 0,
              transform: headVis ? "translateY(0)" : "translateY(40px)",
              transition: "all .8s ease",
            }}
          >
            <span
              className="inline-block text-xs sm:text-sm tracking-widest uppercase px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(201,123,110,.08)",
                color: "var(--primary-color)",
              }}
            >
              Why Us?
            </span>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-5 mb-10 leading-tight">
              Crafted with <span className="grad-text italic">care</span>,<br />
              designed to{" "}
              <span style={{ color: "var(--accent-color)" }}>
                last forever.
              </span>
            </h2>

            <div className="flex flex-col gap-6">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="flex gap-4 items-start group transition-all duration-300"
                >
                  {/* Icon */}
                  <div
                    className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg, var(--secondary-color), var(--warm-color))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.3rem",
                      boxShadow: "0 10px 25px rgba(201,123,110,.18)",
                    }}
                  >
                    {f.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <h4
                      className="font-display text-base sm:text-lg font-semibold mb-1"
                      style={{ color: "var(--text-color)" }}
                    >
                      {f.title}
                    </h4>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-light)" }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Premium Image */}
          <div
            ref={imgRef}
            className="order-2 relative flex justify-center"
            style={{
              opacity: imgVis ? 1 : 0,
              transform: imgVis ? "translateY(0)" : "translateY(40px)",
              transition: "all .8s ease",
            }}
          >
            {/* Glow behind image */}
            <div
              className="absolute rounded-full blur-3xl"
              style={{
                width: "320px",
                height: "320px",
                background:
                  "radial-gradient(circle, var(--secondary-color), transparent 70%)",
                opacity: 0.25,
              }}
            />

            {/* Image container */}
            <div className="relative rounded-4xl w-full max-w-75 sm:max-w-90 md:max-w-120 group">
              <img
                src="/images/banner2.webp"
                alt="Handmade product"
                className="w-full h-full object-cover rounded-4xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition-transform duration-700"
              />

              {/* Soft overlay (Apple depth) */}
              <div className="absolute inset-0 rounded-4xl bg-linear-to-b from-transparent to-black/10" />

              {/* Floating stat 1 */}
              <div className="animate-float absolute top-1 -right-4 px-4 py-3 rounded-2xl shadow-xl bg-(--warm-color)">
                <div className="font-display text-xl font-semibold grad-text">
                  500+
                </div>
                <div className="text-xs text-(--text-light)">
                  Happy Customers
                </div>
              </div>

              {/* Floating stat 2 */}
              <div className="animate-float absolute bottom-1 -left-4 px-6 py-3 rounded-2xl shadow-xl bg-(--warm-color)">
                <div className="font-display text-xl font-semibold grad-text">
                  100%
                </div>
                <div className="text-xs" style={{ color: "var(--text-light)" }}>
                  Handmade
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
