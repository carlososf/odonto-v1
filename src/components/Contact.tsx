import { useState, useEffect, useRef } from "react";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "", subject: "" });
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const whatsappLink = `https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta. Meu nome é ${encodeURIComponent(form.name || "...")}`;

  return (
    <section id="contact" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#5ba4d4]/5 blur-[100px] rounded-full pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="section-enter text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Agende Agora
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl text-[#0d2d42] mb-5">
            Sua jornada começa{" "}
            <span className="italic text-[#2b8fd4]">com uma mensagem</span>
          </h2>
          <p className="text-[#2d5a7a]/60 text-lg max-w-xl mx-auto">
            Nossa equipe responde em até 2 horas. Sem filas, sem burocracia — só cuidado.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="rounded-3xl border border-[#e8f4fd] bg-white shadow-xl shadow-blue-100/40 p-8 lg:p-10">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="w-20 h-20 rounded-full gradient-blue flex items-center justify-center mb-6 shadow-2xl shadow-blue-200/50">
                  <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl text-[#0d2d42] mb-3">Mensagem enviada!</h3>
                <p className="text-[#2d5a7a]/60 mb-6">Nossa equipe entrará em contato em breve via WhatsApp ou e-mail.</p>
                <a href={whatsappLink} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold hover:scale-105 transition-transform">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Continuar pelo WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#2d5a7a]/60 text-sm font-medium block mb-2">Nome completo *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Seu nome"
                      className="w-full bg-[#f8fbff] border border-[#e8f4fd] rounded-xl px-4 py-3 text-[#0d2d42] placeholder-[#2d5a7a]/30 text-sm outline-none focus:border-[#5ba4d4] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[#2d5a7a]/60 text-sm font-medium block mb-2">WhatsApp / Telefone *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(11) 99999-9999"
                      className="w-full bg-[#f8fbff] border border-[#e8f4fd] rounded-xl px-4 py-3 text-[#0d2d42] placeholder-[#2d5a7a]/30 text-sm outline-none focus:border-[#5ba4d4] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[#2d5a7a]/60 text-sm font-medium block mb-2">E-mail</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="seu@email.com"
                    className="w-full bg-[#f8fbff] border border-[#e8f4fd] rounded-xl px-4 py-3 text-[#0d2d42] placeholder-[#2d5a7a]/30 text-sm outline-none focus:border-[#5ba4d4] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[#2d5a7a]/60 text-sm font-medium block mb-2">Assunto / Tratamento de interesse</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#f8fbff] border border-[#e8f4fd] rounded-xl px-4 py-3 text-[#0d2d42] text-sm outline-none focus:border-[#5ba4d4] transition-colors"
                  >
                    <option value="">Selecione um interesse...</option>
                    <option>Check-up Digital Gratuito</option>
                    <option>Lentes de Contato Dental</option>
                    <option>Implante Dental</option>
                    <option>Clareamento Dental</option>
                    <option>Invisalign®</option>
                    <option>Sedação Consciente</option>
                    <option>Day Clinic</option>
                    <option>Emergência / Dor</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div>
                  <label className="text-[#2d5a7a]/60 text-sm font-medium block mb-2">Sua mensagem</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Conte-nos como podemos ajudar..."
                    className="w-full bg-[#f8fbff] border border-[#e8f4fd] rounded-xl px-4 py-3 text-[#0d2d42] placeholder-[#2d5a7a]/30 text-sm outline-none focus:border-[#5ba4d4] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl gradient-blue text-white font-bold text-base shadow-xl shadow-blue-200/50 hover:scale-[1.02] transition-transform"
                >
                  Enviar e Agendar Consulta →
                </button>
              </form>
            )}
          </div>

          {/* Info panel */}
          <div className="flex flex-col gap-6">
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 p-6 rounded-2xl bg-green-50 border border-green-200 card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-[#25D366] flex items-center justify-center flex-shrink-0 shadow-lg">
                <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <div className="text-green-700 font-bold text-lg">WhatsApp Direto</div>
                <div className="text-green-600/70 text-sm">Atendimento em até 2 horas • Seg–Sáb 8h–20h</div>
                <div className="text-green-500/60 text-xs mt-1">(11) 99999-9999</div>
              </div>
            </a>

            {/* Clinic image inside contact */}
            <div className="relative rounded-2xl overflow-hidden h-48 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1570612861542-284f4c12e75f?w=800&q=80&auto=format&fit=crop"
                alt="Ambiente acolhedor da clínica"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2d42]/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="text-white font-semibold text-sm">Ambiente projetado para seu conforto</div>
                <div className="text-white/70 text-xs">Av. Paulista, 1000 — São Paulo, SP</div>
              </div>
            </div>

            {/* Info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: "📍",
                  title: "Localização",
                  info: "Av. Paulista, 1000 — São Paulo, SP",
                  sub: "Perto da estação Brigadeiro",
                },
                {
                  icon: "⏰",
                  title: "Horários",
                  info: "Seg–Sex: 8h às 20h",
                  sub: "Sábado: 8h às 14h",
                },
                {
                  icon: "🚗",
                  title: "Estacionamento",
                  info: "Convênio com Park Paulista",
                  sub: "2h grátis para pacientes",
                },
                {
                  icon: "💳",
                  title: "Pagamento",
                  info: "Até 24x sem juros",
                  sub: "Convênios aceitos",
                },
              ].map((item, i) => (
                <div key={i} className="rounded-2xl border border-[#e8f4fd] bg-[#f8fbff] p-5">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-[#0d2d42] font-semibold text-sm mb-1">{item.title}</div>
                  <div className="text-[#2d5a7a]/70 text-sm">{item.info}</div>
                  <div className="text-[#5ba4d4] text-xs mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
