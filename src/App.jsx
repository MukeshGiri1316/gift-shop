import { useReveal } from "./hooks/UseReveal";
import { REVIEWS, PRODUCTS } from "./Data/appData";
import {
  Hero,
  FeatureSection,
  Footer,
  Navbar,
  ProductCard,
  TestimonialsMarquee,
  CTA,
  Occasions,
} from "./components/index";

export default function App() {
  return (
    <div style={{ background: "var(--background-color)" }}>
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Featured Products */}
      <section
        id="products"
        className="py-24 relative"
        style={{ background: "var(--surface-color)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span
              className="font-sans text-sm tracking-widest uppercase px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(201,123,110,.1)",
                color: "var(--primary-color)",
              }}
            >
              Our Craft
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">
              Made With <span className="grad-text">Every Stitch</span>
            </h2>
            <p
              className="font-body text-base max-w-xl mx-auto"
              style={{ color: "var(--text-light)" }}
            >
              Each piece is crafted by hand, woven with patience, and sent with
              a little extra love.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.name} product={p} delay={`${i * 0.08}s`} />
            ))}
          </div>
        </div>
        <div className="wavy absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{ height: 60 }}
          >
            <path
              d="M0,20 C480,60 960,0 1440,30 L1440,60 L0,60 Z"
              fill="var(--background-color)"
            />
          </svg>
        </div>
      </section>

      {/* Why Us */}
      <FeatureSection />

      {/* Occasions */}
      <Occasions />

      {/* Testimonials */}
      <section
        id="reviews"
        className="py-24"
        style={{ background: "var(--background-color)" }}
      >
        <div className="mx-auto">
          <div className="text-center mb-14">
            <span
              className="font-sans text-sm tracking-widest uppercase px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(201,123,110,.1)",
                color: "var(--primary-color)",
              }}
            >
              Testimonials
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
              Words From <span className="grad-text">Warm Hearts</span>
            </h2>
          </div>
          <TestimonialsMarquee reviews={REVIEWS} />
        </div>
      </section>

      {/* CTA */}
      <CTA />

      <Footer />
    </div>
  );
}
