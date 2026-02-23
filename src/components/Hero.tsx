import { useEffect, useRef } from "react";
import { Zap, Moon, Star } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.classList.add("visible");
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Full background clinic image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1606265863640-ebc6528f4cc1?w=1800&q=85&auto=format&fit=crop"
          alt="Clínica CSD"
          className="w-full h-full object-cover animate-kenburns"
        />
        {/* Overlay gradient — left side lighter for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
      </div>

      {/* Floating accent dots */}
      <div className="absolute top-32 right-8 w-3 h-3 rounded-full bg-[#5ba4d4] opacity-60 animate-float" style={{ animationDelay: "0s" }} />
      <div className="absolute top-52 right-24 w-2 h-2 rounded-full bg-[#2b8fd4] opacity-40 animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-40 right-16 w-4 h-4 rounded-full bg-[#a8d4f0] opacity-50 animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-7xl mx-auto px-6 py-32 lg:py-0 grid lg:grid-cols-2 gap-16 items-center min-h-screen">
        {/* Left content */}
        <div ref={ref} className="section-enter">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4] animate-pulse" />
            Odontologia Biológica & Digital
          </div>

          <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl text-[#0d2d42] leading-[1.05] mb-6">
            A tecnologia que{" "}
            <span className="italic text-[#2b8fd4]">remove</span>{" "}
            a dor.
            <br />
            O cuidado que{" "}
            <span className="italic text-[#1a6fa8]">devolve</span>
            <br />
            o prazer de sorrir.
          </h1>

          <p className="text-[#2d5a7a]/70 text-lg leading-relaxed mb-10 max-w-xl">
            Tratamentos complexos realizados em um único dia. Menos tempo na
            cadeira, mais tempo celebrando a vida. Sua saúde bucal começa agora.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#roi"
              className="flex items-center gap-2 px-7 py-4 rounded-full gradient-blue text-white font-semibold shadow-2xl shadow-blue-300/40 hover:scale-105 transition-transform text-base"
            >
              Fazer Check-up Digital Gratuito
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              id="emergency"
              href="#contact"
              className="flex items-center gap-2 px-7 py-4 rounded-full border-2 border-red-400 text-red-500 font-semibold hover:bg-red-50 transition-all text-base animate-pulse-ring bg-white"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Preciso de Ajuda Agora
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-8">
            {[
              { label: "Anos de experiência", value: "15+" },
              { label: "Pacientes atendidos", value: "8.500+" },
              { label: "Especialidades", value: "12" },
              { label: "Satisfação", value: "98%" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#0d2d42] mb-0.5">{stat.value}</div>
                <div className="text-xs tracking-wide text-[#2d5a7a]/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — floating cards over image */}
        <div className="hidden lg:flex flex-col gap-4 items-end justify-center relative">
          {/* Floating info badges */}
          <div className="glass-white rounded-2xl px-5 py-4 shadow-xl shadow-blue-100/60 animate-float" style={{ animationDelay: "0s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-blue flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
              </div>
              <div>
                <div className="text-[#1a4a6e] font-bold text-sm">Scanner 3D Intraoral</div>
                <div className="text-[#5ba4d4] text-xs">Sem moldagem desconfortável</div>
              </div>
            </div>
          </div>

          <div className="glass-white rounded-2xl px-5 py-4 shadow-xl shadow-blue-100/60 animate-float" style={{ animationDelay: "1.2s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#e8f4fd] border border-[#5ba4d4]/30 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#2b8fd4]" />
              </div>
              <div>
                <div className="text-[#1a4a6e] font-bold text-sm">Day Clinic</div>
                <div className="text-[#5ba4d4] text-xs">Tratamento completo em 1 dia</div>
              </div>
            </div>
          </div>

          <div className="glass-white rounded-2xl px-5 py-4 shadow-xl shadow-blue-100/60 animate-float" style={{ animationDelay: "2.4s" }}>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <div>
                <div className="text-[#1a4a6e] font-bold text-sm">4.9 / 5.0</div>
                <div className="text-[#5ba4d4] text-xs">+1.200 avaliações</div>
              </div>
            </div>
          </div>

          <div className="glass-white rounded-2xl px-5 py-4 shadow-xl shadow-blue-100/60 animate-float" style={{ animationDelay: "0.6s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center">
                <Moon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-[#1a4a6e] font-bold text-sm">Sedação Consciente</div>
                <div className="text-[#5ba4d4] text-xs">Zero ansiedade, total conforto</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L60 72C120 64 240 48 360 40C480 32 600 32 720 36C840 40 960 48 1080 52C1200 56 1320 56 1380 56L1440 56V80H0Z" fill="#f0f8ff" />
        </svg>
      </div>
    </section>
  );
}
