import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "#hero" },
    { label: "Tratamentos", href: "#treatments" },
    { label: "Tecnologia", href: "#technology" },
    { label: "A Clínica", href: "#clinic-gallery" },
    { label: "Check-up Digital", href: "#roi" },
    { label: "Contato", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-blue-100/60 py-3"
          : "bg-white/80 backdrop-blur-md py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl gradient-blue flex items-center justify-center shadow-lg shadow-blue-300/40 group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C9.5 2 7 4 7 7c0 2.5.5 4.5 2 6.5L12 22l3-8.5C16.5 11.5 17 9.5 17 7c0-3-2.5-5-5-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 8c0-1.5 1.3-2.5 3-2.5s3 1 3 2.5" />
            </svg>
          </div>
          <div>
            <div className="text-[#1a4a6e] font-bold text-sm tracking-widest uppercase">CSD Clínica</div>
            <div className="text-[#5ba4d4] text-[10px] tracking-wider font-light">Centro de Soluções Definitivas</div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#2d5a7a]/70 hover:text-[#2b8fd4] text-sm font-medium tracking-wide transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#5ba4d4] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-200 text-red-500 text-sm font-medium hover:bg-red-100 transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Emergência
          </a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-full gradient-blue text-white text-sm font-semibold shadow-lg shadow-blue-300/40 hover:scale-105 transition-transform"
          >
            Agendar Consulta
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-[#1a4a6e] p-2"
        >
          <div className={`w-6 h-0.5 bg-[#1a4a6e] mb-1.5 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-6 h-0.5 bg-[#1a4a6e] mb-1.5 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-[#1a4a6e] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-blue-100 px-6 py-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#2d5a7a] hover:text-[#2b8fd4] text-base font-medium transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-500 font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Emergência / Dor
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="px-5 py-3 rounded-xl gradient-blue text-white font-semibold text-center"
          >
            Agendar Consulta
          </a>
        </div>
      )}
    </nav>
  );
}
