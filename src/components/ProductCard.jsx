import { useReveal } from "../hooks/UseReveal";

export function ProductCard({ product, delay }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className="group relative rounded-3xl overflow-hidden cursor-pointer reveal transition-all duration-500"
      style={{
        transitionDelay: delay,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: "opacity .7s ease, transform .7s ease",
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(61,44,40,0.85) 100%)",
        }}
      />

      {/* Hanging Tag */}
      <div className="absolute top-0 right-6 flex flex-col items-center z-20">
        {/* string */}
        <div className="w-[1px] h-6 bg-(--primary-color)" />

        {/* swinging tag */}
        <div
          className="tag-swing bg-(--primary-color) px-3 py-1 text-[10px] sm:text-xs font-semibold text-(--surface-color) rounded-md shadow-md"
          style={{
            animationDelay: `${delay || "0s"}`,
          }}
        >
          {product.tag}
        </div>
      </div>

      {/* Content */}
      <div className="relative p-5 sm:p-6 md:p-7 pb-5 flex flex-col justify-end min-h-55 sm:min-h-65 backdrop-blur-[3px] hover:backdrop-blur-[0px]">
        <div>
          <h3 className="font-sans text-base sm:text-lg md:text-xl font-semibold mb-1 text-(--surface-color) tracking-wide">
            {product.name}
          </h3>

          <p className="text-[11px] sm:text-sm leading-relaxed tracking-wider mb-4 text-(--warm-color)">
            {product.desc}
          </p>

          <div className="flex items-center justify-between">
            <span
              className="text-lg sm:text-xl font-semibold"
              style={{ color: "var(--warm-color)" }}
            >
              {product.price}
            </span>

            {/* Animated Button */}
            <button className="relative overflow-hidden tracking-widest text-[10px] sm:text-[12px] font-light px-4 py-2 rounded-full border border-white/40 text-white group/btn cursor-pointer">
              {/* fill layer */}
              <span
                className="absolute inset-0 translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-300"
                style={{ background: "var(--primary-color)" }}
              />

              {/* text */}
              <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-white">
                Shop Now →
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div
        className="h-[2px] w-full opacity-60"
        style={{
          background: `linear-gradient(90deg, ${product.tagHex}, transparent)`,
        }}
      />

      {/* Hover shadow */}
      <div className="absolute inset-0 rounded-3xl pointer-events-none transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]" />
    </div>
  );
}
