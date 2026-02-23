import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Mariana Costa",
    age: "34 anos",
    avatar: "MC",
    color: "#2b8fd4",
    treatment: "Lentes de Contato Dental",
    stars: 5,
    text: "Sempre tive vergonha de sorrir em fotos. Fiz as lentes de contato dental e minha vida mudou. A equipe foi incrível, me explicou tudo detalhadamente e não senti nada durante o procedimento. Em 2 sessões, meu sorriso ficou dos sonhos!",
  },
  {
    name: "Roberto Almeida",
    age: "52 anos",
    avatar: "RA",
    color: "#1a6fa8",
    treatment: "Implante em 1 Dia (Day Clinic)",
    stars: 5,
    text: "Fiquei sem o dente frontal por anos e tinha pavor de dentista. O Day Clinic foi revelador — entrei com medo e saí com o sorriso novo no mesmo dia! A sedação consciente foi minha salvação. Profissionalismo impecável.",
  },
  {
    name: "Camila Santos",
    age: "28 anos",
    avatar: "CS",
    color: "#5ba4d4",
    treatment: "Invisalign® + Clareamento",
    stars: 5,
    text: "O planejamento digital 3D foi incrível — vi meu sorriso antes mesmo de começar o tratamento. Hoje estou na metade do Invisalign e a diferença já é visível. O clareamento complementou perfeitamente!",
  },
  {
    name: "Antônio Ferreira",
    age: "61 anos",
    avatar: "AF",
    color: "#2b8fd4",
    treatment: "Reabilitação Oral Completa",
    stars: 5,
    text: "Precisei de uma reabilitação oral completa e estava apavorado com o custo e tempo. Eles fizeram um planejamento por etapas e em 6 meses resolvi tudo. O scanner digital evitou aquelas moldagens horríveis. Recomendo demais!",
  },
  {
    name: "Fernanda Lima",
    age: "41 anos",
    avatar: "FL",
    color: "#1a6fa8",
    treatment: "Sedação + Tratamento Periodontal",
    stars: 5,
    text: "Fui diagnosticada com periodontite avançada e estava com muito medo. A sedação consciente foi fundamental — não lembro de nada, só acordei com as gengivas já tratadas. Atendimento humanizado de verdade.",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <section className="py-28 bg-[#f0f8ff]">
      <div className="max-w-5xl mx-auto px-6">
        <div ref={ref} className="section-enter text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Histórias Reais
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl text-[#0d2d42] mb-4">
            Pacientes que{" "}
            <span className="italic text-[#2b8fd4]">voltaram a sorrir</span>
          </h2>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-[#e8f4fd] bg-white shadow-xl shadow-blue-100/50 p-10 lg:p-14 text-center transition-all duration-500">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(t.stars)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-[#2d5a7a]/80 text-lg lg:text-xl leading-relaxed mb-8 italic max-w-3xl mx-auto">
              "{t.text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ background: t.color }}
              >
                {t.avatar}
              </div>
              <div className="text-left">
                <div className="text-[#0d2d42] font-semibold">{t.name}</div>
                <div className="text-[#2d5a7a]/50 text-sm">{t.age} · {t.treatment}</div>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active ? "w-8 h-2.5 bg-[#2b8fd4]" : "w-2.5 h-2.5 bg-[#c8dff0] hover:bg-[#5ba4d4]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Before/after teaser */}
        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {[
            { emoji: "😁", title: "Antes & Depois", desc: "Galeria de transformações reais dos nossos pacientes", color: "#2b8fd4" },
            { emoji: "🏆", title: "+50 Prêmios", desc: "Reconhecimentos nacionais em odontologia estética e restauradora", color: "#1a6fa8" },
            { emoji: "📋", title: "Casos de Sucesso", desc: "Documentação completa de casos complexos e suas soluções", color: "#5ba4d4" },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl border border-[#e8f4fd] bg-white p-6 text-center card-hover shadow-sm">
              <div className="text-3xl mb-3">{item.emoji}</div>
              <div className="text-[#0d2d42] font-bold mb-2">{item.title}</div>
              <div className="text-[#2d5a7a]/50 text-sm leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
