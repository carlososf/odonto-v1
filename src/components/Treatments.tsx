import { useState, useEffect, useRef } from "react";
import { Sparkles, Activity, ShieldCheck, Moon, Globe, Sun } from "lucide-react";

const treatments = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    category: "Estética",
    title: "Lentes de Contato Dental",
    description: "Facetas ultrafinas que transformam seu sorriso sem desgaste excessivo. Resultado natural em 2 sessões.",
    time: "2 sessões",
    tag: "Mais procurado",
    color: "#2b8fd4",
    bg: "#e8f4fd",
    details: ["Sem desgaste de estrutura", "Resultado imediato", "Durabilidade de 15+ anos"],
    img: "https://images.unsplash.com/photo-1606265863640-ebc6528f4cc1?w=400&q=75&auto=format&fit=crop",
  },
  {
    icon: <Activity className="w-6 h-6" />,
    category: "Implantologia",
    title: "Implante em 1 Dia",
    description: "Protocolo All-on-4 e All-on-6 com carga imediata. Saia com o sorriso novo no mesmo dia.",
    time: "1 dia",
    tag: "Day Clinic",
    color: "#1a6fa8",
    bg: "#dceefa",
    details: ["Carga imediata", "Sem desconforto", "Garantia vitalícia"],
    img: "https://images.unsplash.com/photo-1598256989800-efbf1bc0f828?w=400&q=75&auto=format&fit=crop",
  },
  {
    icon: <Sun className="w-6 h-6" />,
    category: "Estética",
    title: "Clareamento Dental",
    description: "Tecnologia LED de última geração para clareamento de até 8 tons. Seguro, eficaz e duradouro.",
    time: "1 sessão",
    tag: "Resultado Rápido",
    color: "#5ba4d4",
    bg: "#e8f4fd",
    details: ["Até 8 tons mais claro", "Sem sensibilidade", "Efeito duradouro"],
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=75&auto=format&fit=crop",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    category: "Ortodontia",
    title: "Invisalign®",
    description: "Alinhadores transparentes digitalmente planejados. Corrija seu sorriso sem que ninguém perceba.",
    time: "12–24 meses",
    tag: "Tecnologia Digital",
    color: "#2b8fd4",
    bg: "#e8f4fd",
    details: ["100% invisível", "Removível", "Planejamento 3D"],
    img: "https://images.unsplash.com/photo-1588776814546-1ffedbe47d4e?w=400&q=75&auto=format&fit=crop",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    category: "Preventiva",
    title: "Check-up Digital Completo",
    description: "Radiografia panorâmica 3D, análise periodontal e mapeamento de cáries em um protocolo de 45 min.",
    time: "45 minutos",
    tag: "Check-up Completo",
    color: "#1a6fa8",
    bg: "#dceefa",
    details: ["Rx 3D panorâmica", "Análise de gengiva", "Relatório digital"],
    img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&q=75&auto=format&fit=crop",
  },
  {
    icon: <Moon className="w-6 h-6" />,
    category: "Conforto",
    title: "Sedação Consciente",
    description: "Para pacientes com fobia ou procedimentos longos. Você fica relaxado e confortável durante todo o tratamento.",
    time: "Conforme procedimento",
    tag: "Sem Medo",
    color: "#5ba4d4",
    bg: "#e8f4fd",
    details: ["Segurança monitorada", "Zero ansiedade", "Recuperação rápida"],
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=75&auto=format&fit=crop",
  },
];

export function Treatments() {
  const [active, setActive] = useState<number | null>(null);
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
    <section id="treatments" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="section-enter text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Meu Novo Sorriso
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl text-[#0d2d42] mb-5">
            Soluções para{" "}
            <span className="italic text-[#2b8fd4]">cada necessidade</span>
          </h2>
          <p className="text-[#2d5a7a]/60 text-lg max-w-2xl mx-auto">
            Do diagnóstico ao resultado final, oferecemos uma jornada completa de transformação — com tecnologia de ponta e cuidado humano.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((t, i) => (
            <div
              key={i}
              className="relative rounded-2xl border border-[#e8f4fd] bg-white shadow-sm shadow-blue-100/50 overflow-hidden card-hover cursor-pointer group"
              onClick={() => setActive(active === i ? null : i)}
            >
              {/* Image top */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={t.img}
                  alt={t.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                {/* Tag */}
                {t.tag && (
                  <div
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase"
                    style={{ background: `${t.bg}`, color: t.color, border: `1px solid ${t.color}40` }}
                  >
                    {t.tag}
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="text-[10px] font-semibold tracking-widest uppercase mb-2 flex items-center justify-between" style={{ color: t.color }}>
                  {t.category}
                  <span style={{ color: t.color }}>{t.icon}</span>
                </div>
                <h3 className="text-[#0d2d42] font-bold text-xl mb-3 leading-tight">{t.title}</h3>
                <p className="text-[#2d5a7a]/60 text-sm leading-relaxed mb-5">{t.description}</p>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[#2d5a7a]/50">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {t.time}
                  </div>
                  <span className="text-[#5ba4d4] font-medium text-[11px]">
                    {active === i ? "Fechar ▲" : "Ver detalhes ▼"}
                  </span>
                </div>

                {/* Expanded details */}
                {active === i && (
                  <div className="mt-5 pt-5 border-t border-[#e8f4fd]">
                    <div className="flex flex-col gap-2">
                      {t.details.map((d, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-[#2d5a7a]/70">
                          <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: t.bg }}>
                            <svg className="w-2.5 h-2.5" style={{ color: t.color }} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          {d}
                        </div>
                      ))}
                      <a
                        href="#contact"
                        className="mt-3 w-full py-2.5 rounded-xl text-center text-sm font-semibold text-white transition-all hover:scale-105 gradient-blue"
                      >
                        Quero este tratamento →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
