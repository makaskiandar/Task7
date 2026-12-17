import { Gem, Flower2, ShieldCheck } from "lucide-react";

const aboutImages = {
  lipstick: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
  palette: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
};

const features = [
  {
    icon: Gem,
    title: "Pure Pigments",
    text: "One-stroke couture payoff with weightless wear.",
  },
  {
    icon: Flower2,
    title: "Silk Botanicals",
    text: "Infused with rosehip oil, squalane & peptides.",
  },
  {
    icon: ShieldCheck,
    title: "Curated Quality",
    text: "Every release is inspected & approved by Maison directors.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#e0b94f]">The Maison</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1] text-white mt-4">
            Where Couture Artistry Meets <em className="text-[#e0b94f]">Timeless Luxury</em>
          </h2>
          <p className="text-[15px] leading-relaxed text-white/75 mt-6 max-w-[560px]">
            Born from a devotion to luminous skin and unapologetic glamour,{" "}
            <strong className="text-white">MAHI</strong> blends high-fashion pigment mastery with
            skin-loving botanicals. Every silhouette—from our velvet matte lip couture to our 24K
            gold-infused primers—is crafted to elevate your daily ritual into an unforgettable
            statement.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border border-white/10 bg-white/[0.03] rounded-xl p-5">
                <Icon size={16} className="text-[#e0b94f]" />
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-white mt-3">
                  {title}
                </p>
                <p className="text-xs text-white/50 mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image collage */}
        <div className="grid grid-cols-2 gap-5">
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square bg-[#15151f]">
              <img
                src={aboutImages.lipstick}
                alt="MAHI lipstick"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d0e1a] p-6">
              <p className="font-display text-3xl text-[#e8d9b0]">
                4.9 <span className="text-[#e0b94f]">★</span>
              </p>
              <p className="text-xs text-white/60 mt-1">
                Rated by 12,000+ beauty connoisseurs worldwide.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-white/10 bg-[#0d0e1a] p-6">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#e0b94f]">
                Atelier Promise
              </p>
              <p className="font-display text-xl text-white mt-3 leading-snug">
                Dermatologist tested, vegan &amp; cruelty-free.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 flex-1 min-h-[260px] bg-[#15151f]">
              <img
                src={aboutImages.palette}
                alt="MAHI palette"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}