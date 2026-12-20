import { ArrowDown, MessageCircle, CheckCircle2 } from "lucide-react";

const CLIENT_STRIP = [
  "GallardoPerformance",
  "MP Distribuciones",
  "Punto Barba",
  "Oroño Bike",
  "Reset ART",
  "Shurian Store",
];

export default function Hero() {
  return (
    <section className="relative overflow-x-clip pt-32 pb-10 md:pt-40 md:pb-14 px-4 sm:px-6 max-w-5xl mx-auto text-center">
      {/* Subtle focused radial highlight behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[min(560px,92vw)] h-[240px] rounded-full bg-gradient-to-r from-[#00D2FF]/[0.11] via-[#00F5A0]/[0.08] to-[#00D2FF]/[0.11] blur-3xl -z-10"
      />

      {/* Balanced Editorial Headline */}
      <h1
        className="hero-enter text-4xl sm:text-5xl md:text-[3.75rem] font-extrabold text-white tracking-[-0.03em] leading-[1.08] max-w-4xl mx-auto [text-wrap:balance]"
        style={{ animationDelay: "0ms" }}
      >
        Páginas web y sistemas a medida para{" "}
        <span className="bg-gradient-to-r from-[#00D2FF] via-[#4FE6CF] to-[#00F5A0] bg-clip-text text-transparent">
          vender más y trabajar mejor
        </span>
      </h1>

      {/* Balanced Subtitle */}
      <p
        className="hero-enter text-base sm:text-lg md:text-xl text-[#94A3B8] max-w-2xl mx-auto mt-6 leading-relaxed [text-wrap:balance]"
        style={{ animationDelay: "100ms" }}
      >
        Diseños modernos para celulares y PC, con integraciones ágiles que
        potencian la presencia y gestión diaria de tu negocio.
      </p>

      {/* Primary Actions */}
      <div
        className="hero-enter flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-9"
        style={{ animationDelay: "190ms" }}
      >
        <a
          href="#casos"
          className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#00F5A0] text-[#090D16] font-bold text-base transition-all duration-200 shadow-[0_0_24px_rgba(0,210,255,0.25)] hover:shadow-[0_0_34px_rgba(0,245,160,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
        >
          <span>Ver Páginas que Hicimos</span>
          <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>

        <a
          href="#contacto"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#131B2E]/90 border border-white/[0.1] hover:border-[#00D2FF]/60 hover:bg-[#172138] text-white font-semibold text-base transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
        >
          <MessageCircle className="w-4 h-4 text-[#00F5A0]" />
          <span>Pedir Presupuesto</span>
        </a>
      </div>

      {/* 3 Simple Reassurance Points */}
      <div
        className="hero-enter mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#94A3B8]"
        style={{ animationDelay: "280ms" }}
      >
        <span className="inline-flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00F5A0] shrink-0" />
          Fácil de manejar desde tu celular
        </span>
        <span className="inline-flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00D2FF] shrink-0" />
          Pedidos y avisos directos al WhatsApp
        </span>
        <span className="inline-flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00F5A0] shrink-0" />
          Te acompañamos paso a paso
        </span>
      </div>

      {/* Active Clients Editorial Strip (clean inline typography, no pill boxes) */}
      <div
        className="hero-enter mt-12 pt-7 border-t border-white/[0.07]"
        style={{ animationDelay: "370ms" }}
      >
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#64748B] mb-4">
          Proyectos activos en producción
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-400">
          {CLIENT_STRIP.map((client) => (
            <a
              key={client}
              href="#casos"
              className="hover:text-white transition-colors duration-200"
            >
              {client}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
