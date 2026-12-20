"use client";

import { useState, FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal";

const SOLUTION_TYPES = [
  "Página Web",
  "Tienda Online",
  "Sistema de Turnos",
  "Sistema de Gestión",
  "Automatizar WhatsApp",
  "Asesoramiento",
] as const;

export default function ContactCta() {
  const [name, setName] = useState("");
  const [solutionType, setSolutionType] = useState<string>("Página Web");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim() || "Mi Negocio";
    const cleanMsg =
      message.trim() || "Me gustaría recibir asesoramiento para mi negocio.";

    const whatsappText = [
      "¡Hola *Shurian Labs*! Quiero hacer una consulta:",
      `• *Nombre / Negocio:* ${cleanName}`,
      `• *Me interesa:* ${solutionType}`,
      `• *Consulta:* ${cleanMsg}`,
    ].join("\n");

    const url = `https://wa.me/5493416055274?text=${encodeURIComponent(whatsappText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contacto"
      className="py-14 md:py-20 px-4 sm:px-6 max-w-2xl mx-auto border-t border-white/[0.07]"
    >
      <Reveal>
        <div className="agency-card rounded-2xl border border-white/[0.1] p-6 sm:p-10">
          <div className="text-center mb-8">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-[#00F5A0] mb-3">
              Presupuesto sin compromiso
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight [text-wrap:balance]">
              ¿Hacemos la página o el sistema para tu negocio?
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] mt-2 [text-wrap:balance]">
              Completá estos datos y hablamos directo por WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-slate-200 mb-2"
              >
                Tu Nombre o el de tu Negocio
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Martín — Bicicletería del Centro"
                className="w-full px-4 py-3 rounded-xl bg-[#090D16]/90 border border-white/[0.1] text-white placeholder:text-[#94A3B8]/50 text-sm focus-visible:outline-none focus-visible:border-[#00D2FF] focus-visible:ring-2 focus-visible:ring-[#00D2FF]/30 transition-colors"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-200 mb-2">
                ¿Qué estás buscando?
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SOLUTION_TYPES.map((type) => {
                  const active = solutionType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSolutionType(type)}
                      aria-pressed={active}
                      className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
                        active
                          ? "bg-[#00D2FF]/[0.14] border-[#00D2FF]/80 text-white shadow-[0_0_18px_rgba(0,210,255,0.16)]"
                          : "bg-[#090D16]/85 border-white/[0.08] text-[#94A3B8] hover:text-white hover:border-white/20"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-200 mb-2"
              >
                Contanos brevemente qué necesitás (opcional)
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ej: Quiero mostrar mi catálogo de productos y que me pidan por WhatsApp..."
                className="w-full px-4 py-3 rounded-xl bg-[#090D16]/90 border border-white/[0.1] text-white placeholder:text-[#94A3B8]/50 text-sm focus-visible:outline-none focus-visible:border-[#00D2FF] focus-visible:ring-2 focus-visible:ring-[#00D2FF]/30 resize-y transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white text-[#090D16] hover:bg-slate-100 font-bold text-base transition-all duration-200 shadow-[0_0_30px_rgba(255,255,255,0.14)] hover:shadow-[0_0_32px_rgba(0,245,160,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
            >
              <MessageCircle className="w-5 h-5 text-[#00A86B]" />
              <span>Enviar Consulta por WhatsApp</span>
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
