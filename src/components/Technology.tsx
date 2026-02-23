import { useEffect, useRef } from "react";

const techs = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
    title: "Scanner 3D Intraoral",
    description: "Eliminamos as moldagens com alginato. Nosso scanner captura um modelo digital preciso da sua boca em minutos.",
    badge: "Sem Moldagem",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.798-1.414 2.798H4.21c-1.444 0-2.414-1.799-1.414-2.798L4 15.3" />
      </svg>
    ),
    title: "Raio-X Panorâmico 3D (CBCT)",
    description: "Visualização tridimensional completa da estrutura óssea, dentes e nervos — diagnóstico com máxima precisão.",
    badge: "Alta Precisão",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: "CAD/CAM — Fresagem Digital",
    description: "Coroas, inlays e próteses fabricadas em nosso laboratório digital na mesma sessão.",
    badge: "Mesmo Dia",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Laser Odontológico",
    description: "Cirurgias minimamente invasivas, tratamento de gengivite e clareamento com laser. Menos dor, cicatrização rápida.",
    badge: "Minimamente Invasivo",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Sedação Consciente Monitorada",
    description: "Monitoramento de oximetria e pressão durante toda a sessão. Seguro e confortável para quem tem fobia.",
    badge: "Zero Ansiedade",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
    title: "Check-in Digital por QR Code",
    description: "Preencha sua ficha antes de chegar, sem papelada na recepção. Sua consulta começa na hora marcada.",
    badge: "Sem Burocracia",
  },
];

export function Technology() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="technology" className="py-28 relative overflow-hidden bg-[#f0f8ff]">
      {/* Decorative circle */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#5ba4d4]/6 blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="section-enter text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Tecnologia que Acolhe
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl text-[#0d2d42] mb-5">
            Inovação a serviço do{" "}
            <span className="italic text-[#2b8fd4]">seu conforto</span>
          </h2>
          <p className="text-[#2d5a7a]/60 text-lg max-w-2xl mx-auto">
            Menos moldagens desconfortáveis, menos idas ao consultório, mais precisão e mais segurança.
          </p>
        </div>

        {/* Day Clinic highlight with image */}
        <div className="mb-10 rounded-3xl overflow-hidden shadow-xl shadow-blue-100/60 border border-[#e8f4fd]">
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 lg:h-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=900&q=80&auto=format&fit=crop"
                alt="Day Clinic - Tratamento em um dia"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
              <div className="absolute top-4 left-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2b8fd4] text-white text-xs font-bold tracking-widest uppercase">
                  ⚡ Day Clinic — Exclusivo
                </div>
              </div>
            </div>
            {/* Content */}
            <div className="bg-white px-10 py-12 flex flex-col justify-center">
              <h3 className="font-serif text-3xl lg:text-4xl text-[#0d2d42] mb-4">
                Tratamentos complexos,{" "}
                <span className="italic text-[#2b8fd4]">um único dia.</span>
              </h3>
              <p className="text-[#2d5a7a]/60 leading-relaxed mb-6">
                Nosso protocolo Day Clinic concentra diagnóstico, planejamento e execução em uma única jornada. Implantes, extrações, próteses — tudo resolvido enquanto você aproveita sua tarde.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  "Planejamento digital pré-operatório",
                  "Sedação consciente disponível",
                  "Alta no mesmo dia com relatório digital",
                  "Acompanhamento pós-operatório via WhatsApp",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[#2d5a7a]/70 text-sm">
                    <div className="w-5 h-5 rounded-full gradient-blue flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mt-8">
                {[
                  { num: "1", unit: " dia", label: "tratamentos completos" },
                  { num: "45", unit: " min", label: "de check-up digital" },
                  { num: "98", unit: "%", label: "de satisfação" },
                  { num: "0", unit: " filas", label: "check-in 100% digital" },
                ].map((stat, i) => (
                  <div key={i} className="rounded-xl bg-[#f0f8ff] border border-[#e8f4fd] p-4 text-center">
                    <div className="text-2xl font-bold text-[#0d2d42]">
                      {stat.num}<span className="text-[#2b8fd4] text-base">{stat.unit}</span>
                    </div>
                    <div className="text-[#2d5a7a]/50 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tech grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {techs.map((tech, i) => (
            <div key={i} className="group rounded-2xl border border-[#e8f4fd] bg-white p-6 card-hover relative overflow-hidden shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4fd]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#e8f4fd] border border-[#5ba4d4]/25 flex items-center justify-center text-[#2b8fd4]">
                    {tech.icon}
                  </div>
                  <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-1 rounded-full bg-[#e8f4fd] text-[#2b8fd4] border border-[#5ba4d4]/25">
                    {tech.badge}
                  </span>
                </div>
                <h3 className="text-[#0d2d42] font-bold text-base mb-2">{tech.title}</h3>
                <p className="text-[#2d5a7a]/60 text-sm leading-relaxed">{tech.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
