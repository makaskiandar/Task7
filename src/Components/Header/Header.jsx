
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";

import { useCart } from "../../context/CartContext/CartContext";
import { useAuth } from "../../context/AuthContext/AuthContext";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Categories", href: "#categories" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
];

export default function Header() {
  const { cartCount, setIsCartOpen } = useCart();
  const { user, openAuth, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0b0c16]/95 backdrop-blur border-b border-white/10">

      {/* Announcement bar */}
      <div className="bg-[#0d0e1a] border-b border-white/10 text-center py-2 px-4">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#e0b94f] font-medium">
          Complimentary silk gift wrapping &amp; express delivery on orders over $120 ✦
        </p>
      </div>

      {/* Main bar */}
      <div className="max-w-[1400px] mx-auto px-6 h-[72px] flex items-center justify-between gap-6">

        {/* Logo */}
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-full border border-[#d4af37] flex items-center justify-center font-display text-[#e0b94f] text-lg">
            M
          </div>
          <div className="leading-none">
            <p className="font-display text-2xl tracking-[0.3em] text-[#e8d9b0]">MAHI</p>
            <p className="text-[8px] tracking-[0.3em] text-white/50 mt-1">
              HAUTE COSMETICS
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium tracking-[0.12em] text-white/85 hover:text-[#e0b94f] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 h-9 w-[240px]">
            <Search size={14} className="text-white/50" />
            <input
              type="text"
              placeholder="Search lipsticks, glow..."
              className="bg-transparent outline-none text-xs text-white placeholder:text-white/40 w-full"
            />
          </div>

          {/* Cart */}
          <button
            onClick={() => {
              setIsCartOpen(true);
              closeMenu();
            }}
            className="relative w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:border-[#d4af37] transition-colors cursor-pointer"
          >
            <ShoppingBag size={15} className="text-white/80" />
            <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#e0b94f] text-[#090a12] text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          {/* Desktop Auth */}
          <div className="hidden sm:flex items-center gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 h-9 pl-2 pr-4 rounded-full border border-[#e0b94f]/40 bg-white/5">
                  <span className="w-5 h-5 rounded-full bg-[#e0b94f] text-[#090a12] flex items-center justify-center">
                    <User size={12} />
                  </span>
                  <span className="text-[12px] font-semibold text-[#e8d9b0] max-w-[110px] truncate">
                    {user.name}
                  </span>
                </div>

                <button
                  onClick={logout}
                  title="Log out"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:border-rose-400 hover:text-rose-400 transition cursor-pointer"
                >
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <button
                onClick={() => openAuth("signin")}
                className="bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-[11px] font-semibold tracking-[0.15em] uppercase rounded-full px-5 h-9 shadow-[0_0_20px_rgba(224,185,79,0.25)] hover:brightness-110 transition cursor-pointer"
              >
                Sign In / Up
              </button>
            )}
          </div>

          {/* Hamburger - Mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e0b94f] hover:border-[#d4af37] transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0d0e1a] border-b border-white/10 shadow-xl px-6 py-6">

          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="text-sm font-medium tracking-widest text-white/80 hover:text-[#e0b94f] transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/10 mt-6 pt-5">

            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#e8d9b0]">
                  <User size={16} />
                  <span className="text-sm font-semibold">{user.name}</span>
                </div>

                <button
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="flex items-center gap-2 text-rose-400 text-sm"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  openAuth("signin");
                  closeMenu();
                }}
                className="w-full h-11 rounded-full bg-linear-to-r from-[#e8c566] to-[#c9a23f] text-[#090a12] text-xs font-bold tracking-widest uppercase"
              >
                Sign In / Up
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
