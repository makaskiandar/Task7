const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Categories", href: "#categories" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090a12]">
      <div className="max-w-[1400px] mx-auto px-6 py-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="font-display text-3xl tracking-[0.3em] text-[#e0b94f]">MAHI</p>
          <p className="text-xs text-white/50 mt-2">
            © 2026 Maison MAHI Haute Cosmetics. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-white/80 hover:text-[#e0b94f] transition-colors">
              {link.label}
            </a>
          ))}
          <a href="/login" className="text-[#e0b94f] hover:brightness-125 transition">
            Portal Login
          </a>
        </nav>
      </div>
    </footer>
  );
}