import { ArrowRight } from "lucide-react";

const stats = [
  { value: "16+", label: "Atelier Pieces" },
  { value: "100%", label: "Cruelty Free" },
  { value: "24K", label: "Botanical Gold" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-white/10">
      {/* Background image */}
      <img
        src="/images/hero.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-right"
      />

      {/* Dark fade from the left so the text stays readable */}
      <div className="absolute inset-0 bg-linear-to-r from-[#090a12] via-[#090a12]/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#090a12] to-transparent" />

      {/* Content */}
      <div className="relative max-w-[1400px] mx-auto px-6 py-20 lg:py-28 min-h-[600px] flex flex-col justify-center">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 self-start border border-white/15 rounded-full px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#e0b94f] bg-black/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e0b94f]" />
          Maison MAHI — 2026 Couture Collection
        </span>

        {/* Heading */}
        <h1 className="font-display font-medium text-5xl md:text-6xl lg:text-7xl leading-[1.05] mt-8 max-w-[640px] text-white">
          Sculpted in <em className="text-[#e0b94f]">Gold</em>, Crafted for Radiance.
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-[470px] text-[15px] leading-relaxed text-white/80">
          Discover velvet-rich pigments, 24K botanical elixirs, and iconic luminous finishes
          designed in our signature obsidian and brushed-gold atelier.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-4 mt-8">
          <a
            href="#products"
            className="inline-flex items-center gap-3 bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-[12px] font-semibold tracking-[0.2em] uppercase rounded-full px-8 h-12 shadow-[0_0_25px_rgba(224,185,79,0.25)] hover:brightness-110 transition"
          >
            Shop Collection
            <ArrowRight size={15} />
          </a>
          <a
            href="#categories"
            className="inline-flex items-center border border-white/20 bg-black/30 text-white text-[12px] font-semibold tracking-[0.2em] uppercase rounded-full px-8 h-12 hover:border-[#e0b94f] hover:text-[#e0b94f] transition"
          >
            Explore Categories
          </a>
        </div>

        {/* Stats */}
        <div className="flex gap-12 mt-12 pt-8 border-t border-white/10 max-w-[400px]">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl text-[#e8d9b0]">{stat.value}</p>
              <p className="text-[10px] tracking-[0.15em] uppercase text-white/50 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}