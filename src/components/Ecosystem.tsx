import { useEffect, useRef } from "react";
import { HeartPulse, Moon, Accessibility, Brain, Utensils, Users, Leaf, Microscope, Droplet, Zap } from "lucide-react";

const connections = [
  {
    icon: <HeartPulse />,
    system: "Saúde Cardiovascular",
    description: "Bactérias periodontais aumentam em até 3x o risco de infarto e AVC. Gengivas saudáveis protegem o coração.",
    color: "#e05a5a",
    link: "Periodontia",
  },
  {
    icon: <Moon />,
    system: "Qualidade do Sono",
    description: "O bruxismo e a apneia do sono têm relação direta com problemas na ATM. Tratamos a causa raiz da insônia.",
    color: "#2b8fd4",
    link: "Disfunção de ATM",
  },
  {
    icon: <Accessibility />,
    system: "Postura Corporal",
    description: "A má oclusão causa tensão muscular cervical e lombar. Alinhamento dental = equilíbrio postural completo.",
    color: "#5ba4d4",
    link: "Reabilitação Oral",
  },
  {
    icon: <Brain />,
    system: "Saúde Mental",
    description: "A autoconfiança impacta diretamente na saúde mental. Um sorriso saudável muda a forma como você se vê.",
    color: "#7b6bc4",
    link: "Estética Dental",
  },
  {
    icon: <Utensils />,
    system: "Nutrição & Digestão",
    description: "A digestão começa na boca. Dentes saudáveis garantem mastigação eficiente e melhor absorção de nutrientes.",
    color: "#2b8fd4",
    link: "Odontologia Preventiva",
  },
  {
    icon: <Users />,
    system: "Relações Sociais",
    description: "Hálito, estética e função oral impactam comunicação, confiança profissional e vida social.",
    color: "#1a6fa8",
    link: "Estética & Funcional",
  },
];

export function Ecosystem() {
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
    <section id="ecosystem" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="section-enter text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Ecossistema de Saúde
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl text-[#0d2d42] mb-5">
            Sua boca é o espelho{" "}
            <span className="italic text-[#2b8fd4]">do seu corpo</span>
          </h2>
          <p className="text-[#2d5a7a]/60 text-lg max-w-2xl mx-auto">
            A odontologia biológica entende que a saúde bucal é inseparável da saúde sistêmica. Tratamos você como um todo.
          </p>
        </div>

        {/* Image + connections */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative rounded-3xl overflow-hidden h-96 shadow-xl shadow-blue-100/50">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80&auto=format&fit=crop"
              alt="Equipe de especialistas"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d2d42]/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-white font-serif text-2xl mb-1">Nossa equipe especializada</div>
              <div className="text-white/70 text-sm">Cirurgiões-dentistas com formação multidisciplinar</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {connections.slice(0, 4).map((c, i) => (
              <div key={i} className="group rounded-2xl border border-[#e8f4fd] bg-[#f8fbff] p-5 card-hover">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
                  style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}
                >
                  {c.icon}
                </div>
                <div className="text-[#0d2d42] font-bold text-sm mb-1">{c.system}</div>
                <div className="text-xs font-medium mb-2" style={{ color: c.color }}>{c.link}</div>
                <p className="text-[#2d5a7a]/55 text-xs leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {connections.slice(4).map((c, i) => (
            <div key={i} className="group rounded-2xl border border-[#e8f4fd] bg-[#f8fbff] p-6 card-hover">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}
                >
                  {c.icon}
                </div>
                <div>
                  <div className="text-[#0d2d42] font-bold text-base">{c.system}</div>
                  <div className="text-sm font-medium mt-0.5" style={{ color: c.color }}>{c.link}</div>
                </div>
              </div>
              <p className="text-[#2d5a7a]/60 text-sm leading-relaxed mt-4">{c.description}</p>
            </div>
          ))}
        </div>

        {/* Biologic section */}
        <div className="rounded-3xl border border-[#5ba4d4]/20 bg-gradient-to-r from-[#e8f4fd] to-[#f0f8ff] p-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#5ba4d4]/30 text-[#2b8fd4] text-xs font-bold tracking-widest uppercase mb-4">
                🌿 Odontologia Biológica
              </div>
              <h3 className="font-serif text-3xl text-[#0d2d42] mb-4">
                Tratamento que{" "}
                <span className="italic text-[#2b8fd4]">respeita seu organismo</span>
              </h3>
              <p className="text-[#2d5a7a]/60 leading-relaxed mb-6">
                Utilizamos materiais biocompatíveis, evitamos metais pesados em restaurações e priorizamos abordagens minimamente invasivas. Odontologia que cuida da sua saúde total.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Materiais Biocompatíveis", "Sem BPA", "Livre de Mercúrio", "Laserterapia", "Ozônio Terapêutico"].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full bg-white border border-[#5ba4d4]/30 text-[#2b8fd4] text-xs font-medium shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Leaf />, title: "Compostos Naturais", desc: "Materiais derivados de fontes naturais e biocompatíveis" },
                { icon: <Microscope />, title: "Análise Sistêmica", desc: "Avaliamos saúde geral antes de qualquer procedimento" },
                { icon: <Droplet />, title: "Protocolos de Detox", desc: "Remoção segura de restaurações de amálgama" },
                { icon: <Zap />, title: "Fototerapia", desc: "Uso de luz para acelerar cicatrização e reduzir inflamação" },
              ].map((item, i) => (
                <div key={i} className="rounded-xl bg-white border border-[#e8f4fd] p-4 shadow-sm">
                  <div className="text-2xl mb-2 text-[#2b8fd4]">{item.icon}</div>
                  <div className="text-[#0d2d42] font-semibold text-sm mb-1">{item.title}</div>
                  <div className="text-[#2d5a7a]/50 text-xs leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
