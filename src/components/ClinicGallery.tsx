import { useEffect, useRef } from "react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffedbe47d4e?w=800&q=80&auto=format&fit=crop",
    alt: "Recepção moderna da clínica",
    label: "Recepção",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80&auto=format&fit=crop",
    alt: "Consultório odontológico equipado",
    label: "Consultório",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80&auto=format&fit=crop",
    alt: "Equipamento de scanner 3D",
    label: "Scanner 3D",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&q=80&auto=format&fit=crop",
    alt: "Atendimento ao paciente",
    label: "Atendimento",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80&auto=format&fit=crop",
    alt: "Equipe especializada",
    label: "Nossa Equipe",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1570612861542-284f4c12e75f?w=700&q=80&auto=format&fit=crop",
    alt: "Sala de espera confortável",
    label: "Sala de Espera",
    span: "col-span-2 row-span-1",
  },
];

export function ClinicGallery() {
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
    <section id="clinic-gallery" className="py-28 bg-[#f0f8ff]">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="section-enter text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Nossa Clínica
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl text-[#0d2d42] mb-5">
            Um ambiente feito para{" "}
            <span className="italic text-[#2b8fd4]">você se sentir bem</span>
          </h2>
          <p className="text-[#2d5a7a]/60 text-lg max-w-2xl mx-auto">
            Projetamos cada detalhe — da recepção ao consultório — para que você chegue tranquilo e saia sorrindo.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-4 grid-rows-3 gap-4 h-[680px]">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.span}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2d42]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                <span className="text-white font-semibold text-sm bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30">
                  {img.label}
                </span>
              </div>
              {/* Always visible label on mobile */}
              <div className="absolute bottom-3 left-3 lg:hidden">
                <span className="text-white font-semibold text-xs bg-[#0d2d42]/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar below gallery */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "🏥", label: "4 consultórios equipados", sub: "Cadeiras de última geração" },
            { icon: "🔬", label: "Laboratório digital próprio", sub: "Fresagem CAD/CAM in-house" },
            { icon: "♿", label: "100% acessível", sub: "Elevador e rampas de acesso" },
            { icon: "🅿️", label: "Estacionamento convênio", sub: "2h grátis para pacientes" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-white rounded-2xl p-5 shadow-sm shadow-blue-100/50 border border-[#e8f4fd]">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="text-[#0d2d42] font-semibold text-sm">{item.label}</div>
                <div className="text-[#5ba4d4] text-xs mt-0.5">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
