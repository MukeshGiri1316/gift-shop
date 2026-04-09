// ─────────────────────────────────────────────
// COMPONENT: Footer
// ─────────────────────────────────────────────
export function Footer() {
  const shopLinks = [
    "Crochet Gifts",
    "Woolen Keychains",
    "Paper Art",
    "Custom Hampers",
    "Occasion Gifts",
  ];
  return (
    <footer id="contact" style={{ background: "#2a1c19", color: "#e8c5b0" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🧶</span>
              <span
                className="font-display text-xl font-bold"
                style={{ color: "var(--secondary-color)" }}
              >
                Knotted with Love
              </span>
            </div>
            <p className="font-body text-sm leading-relaxed opacity-70 max-w-xs">
              We believe the most beautiful gifts aren't bought — they're made.
              Each piece carries a little piece of the maker's heart.
            </p>
            <div className="flex gap-4 mt-6">
              {["📷", "📌", "💬"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all hover:scale-110"
                  style={{ background: "rgba(232,197,176,.15)" }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4
              className="font-display font-semibold mb-4"
              style={{ color: "var(--secondary-color)" }}
            >
              Shop
            </h4>
            <ul className="flex flex-col gap-2.5">
              {shopLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="font-sans text-sm opacity-60 hover:opacity-100 transition-opacity"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-display font-semibold mb-4"
              style={{ color: "var(--secondary-color)" }}
            >
              Connect
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2">
                <span className="text-sm mt-0.5">📧</span>
                <a
                  href="mailto:hello@knottedwithlove.in"
                  className="font-sans text-sm opacity-60 hover:opacity-100 transition-opacity break-all"
                >
                  hello@knottedwithlove.in
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sm mt-0.5">📱</span>
                <a
                  href="tel:+919876543210"
                  className="font-sans text-sm opacity-60 hover:opacity-100 transition-opacity"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sm mt-0.5">📍</span>
                <span className="font-sans text-sm opacity-60">
                  Jodhpur, Rajasthan, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs opacity-40">
            © 2026 Knotted with Love. All rights reserved.
          </p>
          <p className="font-sans text-xs opacity-40">Made with ❤️ in Jodhpur</p>
        </div>
      </div>
    </footer>
  );
}
