import { useState } from "react";

const concerns = [
  { id: "cavities", label: "Cáries / dor de dente", time: 1, treatment: "Restauração Estética" },
  { id: "whitening", label: "Dentes amarelados", time: 1, treatment: "Clareamento LED" },
  { id: "missing", label: "Dentes faltando", time: 1, treatment: "Implante Osseointegrado" },
  { id: "crooked", label: "Dentes tortos ou desalinhados", time: 12, treatment: "Invisalign® ou Aparelho Digital" },
  { id: "gums", label: "Gengiva sangrando / retraída", time: 2, treatment: "Periodontia + Laser" },
  { id: "sensitivity", label: "Sensibilidade ao frio/calor", time: 1, treatment: "Dessensibilização" },
  { id: "bruxism", label: "Bruxismo / ranger de dentes", time: 1, treatment: "Placa + Botox Masseter" },
  { id: "bad_breath", label: "Mau hálito persistente", time: 1, treatment: "Protocolo Antibacteriano" },
  { id: "aesthetics", label: "Quero um sorriso mais bonito", time: 2, treatment: "Lentes de Contato Dental" },
  { id: "snoring", label: "Ronco / apneia do sono", time: 2, treatment: "Placa de Avanço Mandibular" },
];

const urgency = [
  { id: "now", label: "Estou com dor agora" },
  { id: "soon", label: "Quero resolver em breve" },
  { id: "plan", label: "Estou planejando" },
];

export function ROICalculator() {
  const [selected, setSelected] = useState<string[]>([]);
  const [urgencyVal, setUrgencyVal] = useState<string>("");
  const [step, setStep] = useState<"select" | "result">("select");

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedConcerns = concerns.filter((c) => selected.includes(c.id));
  const totalTime = selectedConcerns.reduce((acc, c) => Math.max(acc, c.time), 0);
  const isEmergency = urgencyVal === "now";

  const getWhatsAppMessage = () => {
    const treatments = selectedConcerns.map((c) => `- ${c.treatment}`).join("%0A");
    const msg = `Olá! Fiz o Check-up Digital no site e tenho interesse nos seguintes tratamentos:%0A${treatments}%0A%0AUrgência: ${urgencyVal === "now" ? "Tenho dor agora" : urgencyVal === "soon" ? "Em breve" : "Planejando"}`;
    return `https://wa.me/5511999999999?text=${msg}`;
  };

  return (
    <section id="roi" className="py-28 relative overflow-hidden bg-[#f0f8ff]">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#5ba4d4]/8 blur-[100px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/4" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e8f4fd] border border-[#5ba4d4]/40 text-[#2b8fd4] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2b8fd4]" />
            Check-up Digital Gratuito
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl text-[#0d2d42] mb-5">
            O que incomoda{" "}
            <span className="italic text-[#2b8fd4]">você hoje?</span>
          </h2>
          <p className="text-[#2d5a7a]/60 text-lg max-w-xl mx-auto">
            Selecione suas queixas e receba uma estimativa personalizada de tratamento. Em 2 minutos, você terá um plano.
          </p>
        </div>

        {step === "select" ? (
          <div className="rounded-3xl border border-[#e8f4fd] bg-white shadow-xl shadow-blue-100/40 p-8 lg:p-10">
            <h3 className="text-[#0d2d42] font-semibold text-lg mb-6">
              1. Selecione o que te incomoda:
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {concerns.map((c) => {
                const isOn = selected.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => toggle(c.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-300 text-sm font-medium ${
                      isOn
                        ? "border-[#5ba4d4] bg-[#e8f4fd] text-[#0d2d42]"
                        : "border-[#e8f4fd] bg-[#f8fbff] text-[#2d5a7a]/60 hover:border-[#5ba4d4]/50 hover:text-[#2d5a7a]"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${isOn ? "border-[#2b8fd4] bg-[#2b8fd4]" : "border-[#c8dff0]"}`}>
                      {isOn && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    {c.label}
                  </button>
                );
              })}
            </div>

            <h3 className="text-[#0d2d42] font-semibold text-lg mb-4">
              2. Qual é sua urgência?
            </h3>
            <div className="flex flex-wrap gap-3 mb-8">
              {urgency.map((u) => (
                <button
                  key={u.id}
                  onClick={() => setUrgencyVal(u.id)}
                  className={`px-5 py-3 rounded-full border text-sm font-medium transition-all duration-300 ${
                    urgencyVal === u.id
                      ? u.id === "now"
                        ? "border-red-400 bg-red-50 text-red-500"
                        : "border-[#5ba4d4] bg-[#e8f4fd] text-[#2b8fd4]"
                      : "border-[#e0eef8] text-[#2d5a7a]/50 hover:border-[#5ba4d4]/40 hover:text-[#2d5a7a]"
                  }`}
                >
                  {u.id === "now" && <span className="mr-1.5">🚨</span>}
                  {u.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => selected.length > 0 && urgencyVal && setStep("result")}
              disabled={selected.length === 0 || !urgencyVal}
              className="w-full py-4 rounded-xl gradient-blue text-white font-bold text-base shadow-xl shadow-blue-200/50 hover:scale-[1.02] transition-transform disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Ver Meu Plano de Tratamento Personalizado →
            </button>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#e8f4fd] bg-white shadow-xl shadow-blue-100/40 p-8 lg:p-10">
            {isEmergency && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3">
                <span className="text-2xl">🚨</span>
                <div>
                  <div className="text-red-500 font-bold text-sm">Emergência identificada!</div>
                  <div className="text-[#2d5a7a]/60 text-sm">Priorizaremos seu atendimento. Entre em contato agora.</div>
                </div>
              </div>
            )}

            <div className="text-center mb-8">
              <div className="text-[#2b8fd4] text-sm font-semibold tracking-wider uppercase mb-2">Seu Plano Personalizado</div>
              <h3 className="font-serif text-3xl text-[#0d2d42] mb-2">
                {selectedConcerns.length} área{selectedConcerns.length !== 1 ? "s" : ""} identificada{selectedConcerns.length !== 1 ? "s" : ""}
              </h3>
              <p className="text-[#2d5a7a]/60">
                Estimativa de conclusão:{" "}
                <span className="text-[#0d2d42] font-semibold">
                  {totalTime === 1 ? "1 sessão (Day Clinic disponível)" : `${totalTime} meses de tratamento`}
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              {selectedConcerns.map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-[#f8fbff] border border-[#e8f4fd]">
                  <div className="w-8 h-8 rounded-full gradient-blue flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-[#0d2d42] font-medium text-sm">{c.label}</div>
                    <div className="text-[#2b8fd4] text-xs mt-0.5">→ {c.treatment}</div>
                  </div>
                  <div className="text-[#2d5a7a]/40 text-xs">
                    {c.time === 1 ? "1 sessão" : `${c.time} meses`}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={getWhatsAppMessage()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 py-4 rounded-xl bg-[#25D366] text-white font-bold text-base hover:scale-105 transition-transform shadow-xl shadow-green-200/50"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Agendar via WhatsApp
              </a>
              <button
                onClick={() => { setStep("select"); setSelected([]); setUrgencyVal(""); }}
                className="flex items-center justify-center gap-2 py-4 rounded-xl border border-[#e8f4fd] text-[#2d5a7a]/60 font-medium hover:border-[#5ba4d4]/40 hover:text-[#2b8fd4] transition-all"
              >
                ← Refazer avaliação
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
