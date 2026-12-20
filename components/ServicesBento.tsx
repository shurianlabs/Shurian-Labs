import {
  ShoppingBag,
  MessageCircle,
  LayoutGrid,
  CheckCheck,
  CreditCard,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Reveal from "./Reveal";

export default function ServicesBento() {
  return (
    <section
      id="servicios"
      className="py-14 md:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/[0.07]"
    >
      <Reveal className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-[#00D2FF] mb-3">
          Qué Hacemos
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
          Soluciones para tu Negocio
        </h2>
        <p className="text-[#94A3B8] text-sm sm:text-base mt-2.5 [text-wrap:balance]">
          Herramientas concretas diseñadas a medida para atraer clientes,
          ordenar tu operación y ahorrar horas cada semana.
        </p>
      </Reveal>

      {/* Asymmetric Agency Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Páginas Web y Tiendas Online (7 cols) */}
        <Reveal className="lg:col-span-7 flex">
          <div className="agency-card group w-full rounded-2xl border border-white/[0.08] hover:border-[#00D2FF]/45 p-6 sm:p-8 flex flex-col justify-between gap-7 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#00D2FF]/10 border border-[#00D2FF]/25 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#00D2FF]" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#00D2FF] px-2.5 py-1 rounded-full bg-[#00D2FF]/10 border border-[#00D2FF]/20">
                  Ventas 24/7
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Páginas Web y Tiendas Online
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mt-2.5 max-w-xl">
                Mostrá tus productos con fotos, stock y precios claros. Tus
                clientes arman el pedido desde el celular y te llega listo a tu
                WhatsApp o pagan con MercadoPago.
              </p>
            </div>

            {/* Mini Storefront / Checkout UI Preview */}
            <div
              aria-hidden="true"
              className="rounded-xl bg-[#090D16]/90 border border-white/[0.08] p-4 space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] pb-2.5 border-b border-white/[0.06]">
                <span className="flex items-center gap-1.5 text-white font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#00F5A0]" />
                  Catálogo Online Activo
                </span>
                <span>Carrito · 3 ítems</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-[#131B2E]/80 border border-white/[0.06] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Pedido Mayorista / Minorista
                    </p>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5 flex items-center gap-1">
                      <CreditCard className="w-3 h-3 text-[#00D2FF]" />
                      Cuotas con MercadoPago
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#00F5A0]">
                    OK
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-[#00F5A0]/[0.08] border border-[#00F5A0]/25 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Envío directo a WhatsApp
                    </p>
                    <p className="text-[11px] text-[#00F5A0] mt-0.5">
                      Detalle + total automático
                    </p>
                  </div>
                  <MessageCircle className="w-4 h-4 text-[#00F5A0] shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Card 2: Automatización de WhatsApp (5 cols) */}
        <Reveal delayMs={90} className="lg:col-span-5 flex">
          <div className="agency-card group w-full rounded-2xl border border-white/[0.08] hover:border-[#00F5A0]/45 p-6 sm:p-8 flex flex-col justify-between gap-7 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#00F5A0]/10 border border-[#00F5A0]/25 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-[#00F5A0]" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#00F5A0] px-2.5 py-1 rounded-full bg-[#00F5A0]/10 border border-[#00F5A0]/20">
                  Respuesta Instantánea
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Automatización de WhatsApp
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mt-2.5">
                Un asistente responde precios, stock, horarios o turnos las 24
                horas automáticamente para que no pierdas ventas cuando estás
                ocupado.
              </p>
            </div>

            {/* Mini Automated Chat UI Preview */}
            <div
              aria-hidden="true"
              className="rounded-xl bg-[#090D16]/90 border border-white/[0.08] p-4 space-y-2.5"
            >
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#131B2E] border border-white/[0.06] px-3.5 py-2">
                  <p className="text-xs text-slate-200">
                    Hola! ¿Tienen turnos disponibles para hoy a la tarde?
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[90%] rounded-2xl rounded-tr-sm bg-[#00F5A0]/[0.12] border border-[#00F5A0]/30 px-3.5 py-2">
                  <p className="text-xs text-white leading-snug">
                    ¡Hola! Sí, hoy hay lugar a las{" "}
                    <span className="font-mono font-bold text-[#00F5A0]">
                      16:30
                    </span>{" "}
                    y{" "}
                    <span className="font-mono font-bold text-[#00F5A0]">
                      18:00
                    </span>
                    . ¿Cuál te reservo?
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px] font-mono text-[#00F5A0]/80">
                    <span>Auto · 2s</span>
                    <CheckCheck className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Card 3: Sistemas de Gestión a Medida (Full-width 12 cols Bento) */}
        <Reveal delayMs={140} className="lg:col-span-12">
          <div className="agency-card group rounded-2xl border border-white/[0.08] hover:border-[#00D2FF]/45 p-6 sm:p-8 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#00D2FF]/10 border border-[#00D2FF]/25 flex items-center justify-center">
                    <LayoutGrid className="w-5 h-5 text-[#00D2FF]" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#00D2FF] px-2.5 py-1 rounded-full bg-[#00D2FF]/10 border border-[#00D2FF]/20">
                    Panel Simple en la Nube
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Sistemas de Gestión a Medida
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mt-2.5">
                  Olvidate de anotar en cuadernos o planillas desordenadas.
                  Controlá tus clientes, turnos, reparaciones, historial por
                  patente, stock y presupuestos desde una pantalla clara en tu
                  celular o PC.
                </p>
              </div>

              {/* Mini Management Dashboard Preview */}
              <div
                aria-hidden="true"
                className="lg:col-span-7 rounded-xl bg-[#090D16]/90 border border-white/[0.08] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] pb-2 border-b border-white/[0.06]">
                  <span className="text-white font-semibold">
                    Panel de Operaciones · Tiempo Real
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#00F5A0]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0]" />
                    Sincronizado
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#131B2E]/75 border border-white/[0.05]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-[#00F5A0] shrink-0" />
                      <span className="text-xs font-medium text-white truncate">
                        Patente AA 123 BB · Service 60.000 km registrado
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#00F5A0] shrink-0">
                      Historial
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#131B2E]/75 border border-white/[0.05]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Clock className="w-4 h-4 text-[#00D2FF] shrink-0" />
                      <span className="text-xs font-medium text-white truncate">
                        Turno confirmado · 17:00 hs — Recordatorio enviado
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#00D2FF] shrink-0">
                      Agenda
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#131B2E]/75 border border-white/[0.05]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ShoppingBag className="w-4 h-4 text-[#00F5A0] shrink-0" />
                      <span className="text-xs font-medium text-white truncate">
                        Pedido mayorista #412 · Stock actualizado
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-300 shrink-0">
                      Listo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
