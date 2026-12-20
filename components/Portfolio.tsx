"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import Reveal from "./Reveal";

type CategoryId = "all" | "tiendas" | "sistemas" | "webs";

interface ProjectItem {
  id: string;
  name: string;
  clientType: string;
  badge: string;
  highlight: string;
  categories: Exclude<CategoryId, "all">[];
  theme: "dark" | "light";
  shortDesc: string;
  image: string;
  liveUrl: string;
  displayUrl: string;
  features: string[];
}

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "tiendas", label: "Tiendas y Catálogos" },
  { id: "sistemas", label: "Sistemas y Turnos" },
  { id: "webs", label: "Webs Comerciales" },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "shurian",
    name: "Shurian Store & Servicio Técnico",
    clientType: "Tecnología, Accesorios y Laboratorio",
    badge: "Tienda Online + Reparaciones",
    highlight: "Carrito directo a WhatsApp",
    categories: ["tiendas"],
    theme: "light",
    shortDesc:
      "Catálogo de tecnología con carrito de pedidos directo a WhatsApp y cotizador rápido de reparaciones en tiempo real.",
    image: "/portfolio/shurian-home.png",
    liveUrl: "https://shurian.vercel.app/",
    displayUrl: "shurian.vercel.app",
    features: [
      "Catálogo de accesorios, repuestos y tecnología con precios actualizados.",
      "Carrito de compras inteligente con envío de pedido directo al WhatsApp.",
      "Asistente interactivo para presupuestar y consultar el estado de reparaciones.",
    ],
  },
  {
    id: "resetart-barbershop",
    name: "Reset ART Barbershop",
    clientType: "Barbería Premium & Academia",
    badge: "Landing Page + Academia",
    highlight: "Identidad visual + Academia",
    categories: ["webs"],
    theme: "dark",
    shortDesc:
      "Sitio web moderno con identidad visual de impacto, catálogo de servicios, cursos y contacto directo.",
    image: "/portfolio/resetart-home.png",
    liveUrl: "https://resetart-barbershop.vercel.app/",
    displayUrl: "resetart-barbershop.vercel.app",
    features: [
      "Diseño de alto impacto visual optimizado para celulares y computadoras.",
      "Presentación de cortes, estilos, servicios de barbería y programas de academia.",
      "Acceso directo para consultas y reservas por WhatsApp en un toque.",
    ],
  },
  {
    id: "punto-barba",
    name: "Punto Barba Barbería",
    clientType: "Barbería & Cuidado Masculino",
    badge: "Sistema de Turnos Online",
    highlight: "Turnos 24/7 por barbero",
    categories: ["sistemas"],
    theme: "dark",
    shortDesc:
      "Plataforma oficial con reserva de turnos online, elección de barbero, horarios disponibles y beneficios exclusivos.",
    image: "/portfolio/puntobarba-home.png",
    liveUrl: "https://www.puntobarbabarberia.com.ar/",
    displayUrl: "puntobarbabarberia.com.ar",
    features: [
      "Sistema de reservas online donde el cliente elige fecha, horario y profesional.",
      "Recordatorios y confirmaciones automáticas para evitar ausencias.",
      "Gestión de turnos y agenda centralizada para el equipo de trabajo.",
    ],
  },
  {
    id: "orono-bike",
    name: "Oroño Bike",
    clientType: "Tienda de Ciclismo & Taller Especializado",
    badge: "E-commerce + Cuotas MercadoPago",
    highlight: "Simulador de cuotas MP",
    categories: ["tiendas"],
    theme: "dark",
    shortDesc:
      "Tienda online de alto rendimiento con catálogo de bicicletas, simulador de cuotas de MercadoPago y gestión de taller.",
    image: "/portfolio/orono-home.png",
    liveUrl: "https://orono-bike.vercel.app/",
    displayUrl: "orono-bike.vercel.app",
    features: [
      "Simulador automático de cuotas y promociones con tarjetas de crédito.",
      "Catálogo completo de bicicletas de competición, accesorios e indumentaria.",
      "Panel de administración integrado con facturación y control de stock.",
    ],
  },
  {
    id: "gallardo-performance",
    name: "GallardoPerformance",
    clientType: "Taller Mecánico & Performance",
    badge: "Web + Historial por Patente",
    highlight: "Historial online por patente",
    categories: ["sistemas", "webs"],
    theme: "dark",
    shortDesc:
      "Sitio web para taller mecánico con buscador de historial de servicios por patente, panel de gestión privado y contacto directo.",
    image: "/portfolio/gallardoperformance-home.png",
    liveUrl: "https://www.gallardoperformance.com.ar/",
    displayUrl: "gallardoperformance.com.ar",
    features: [
      "Consulta online del historial de reparaciones, fechas y kilometrajes ingresando la patente del vehículo.",
      "Panel privado de administración para registrar servicios, mantenimientos y seguimiento del taller.",
      "Presentación de servicios mecánicos, ubicación en Google Maps y consultas directas por WhatsApp.",
    ],
  },
  {
    id: "mayorista-mp",
    name: "MP Distribuciones",
    clientType: "Mayorista de Informática B2B",
    badge: "Catálogo Mayorista B2B",
    highlight: "+740 artículos · Acceso B2B",
    categories: ["tiendas", "sistemas"],
    theme: "light",
    shortDesc:
      "Plataforma mayorista con catálogo de más de 700 artículos, precios y stock exclusivos para comercios registrados y pedidos online.",
    image: "/portfolio/mayoristamp-home.png",
    liveUrl: "https://www.mayoristamp.com.ar/",
    displayUrl: "mayoristamp.com.ar",
    features: [
      "Catálogo mayorista con filtros por rubro, disponibilidad, vista en galería/listado y fichas técnicas.",
      "Acceso exclusivo para comercios y revendedores con visualización de stock, lista de precios e historial.",
      "Armado de pedidos online con envío de consultas y coordinación directa por WhatsApp.",
    ],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  const getCategoryCount = (cat: CategoryId) =>
    cat === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(cat)).length;

  // Manage native <dialog> top-layer modal open/close & Safari light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelected(null);
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback when closedBy is not supported (e.g. Safari)
    let cleanupOutside: (() => void) | undefined;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupOutside = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupOutside?.();
    };
  }, []);

  return (
    <section
      id="casos"
      className="py-14 md:py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Clean Section Header */}
      <Reveal className="text-center max-w-2xl mx-auto mb-9">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-[#00F5A0] mb-3">
          Trabajos Realizados
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
          Páginas y Sistemas que Hicimos
        </h2>
        <p className="text-[#94A3B8] text-sm sm:text-base mt-2.5 [text-wrap:balance]">
          Hacé clic en cualquier proyecto para ver qué incluye o visitar el
          sitio publicado en vivo.
        </p>
      </Reveal>

      {/* Interactive Category Filters */}
      <Reveal delayMs={80} className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
                isActive
                  ? "bg-white text-[#090D16] border-white shadow-[0_0_20px_rgba(255,255,255,0.16)]"
                  : "bg-[#131B2E]/70 text-[#94A3B8] border-white/[0.08] hover:text-white hover:border-white/20"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`font-mono text-[11px] px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? "bg-[#090D16]/12 text-[#090D16]"
                    : "bg-white/[0.06] text-slate-400"
                }`}
              >
                {getCategoryCount(cat.id)}
              </span>
            </button>
          );
        })}
      </Reveal>

      {/* Curated 2-Column Visual Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.id} delayMs={(idx % 2) * 120} className="flex">
            <article
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              tabIndex={0}
              className="agency-card group w-full cursor-pointer rounded-2xl border border-white/[0.08] hover:border-[#00D2FF]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(0,210,255,0.22)] flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
            >
              {/* Uniform Dark Studio Stage + Framed 16:10 Browser Window */}
              <div className="relative px-3.5 pt-3.5 sm:px-5 sm:pt-5 bg-gradient-to-b from-[#0E1629] via-[#0B1120] to-[#11192D] border-b border-white/[0.07] overflow-hidden">
                {/* Subtle studio ambient glow behind frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full bg-[#00D2FF]/[0.09] blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Framed Browser Mockup (consistent across light & dark client sites) */}
                <div className="relative rounded-t-xl overflow-hidden border border-white/[0.11] border-b-0 bg-[#090D16] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                  {/* Clean Browser Top Bar — full width for URL, no badge crowding */}
                  <div className="h-7 px-3 bg-[#090D16] border-b border-white/[0.08] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-rose-500/75" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/75" />
                      <span className="w-2 h-2 rounded-full bg-[#00F5A0]/75" />
                    </div>
                    <span className="font-mono text-[10px] sm:text-[11px] text-[#94A3B8] truncate">
                      {project.displayUrl}
                    </span>
                    <span className="w-8 shrink-0" aria-hidden="true" />
                  </div>

                  {/* Native 16:10 Viewport — zero awkward cropping */}
                  <div className="relative w-full aspect-[16/10] bg-[#090D16] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`Captura de pantalla de ${project.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />

                    {/* Subtle tonal harmonization for light screenshots + soft bottom vignette */}
                    {project.theme === "light" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#090D16]/[0.06]"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#090D16]/75 via-[#090D16]/20 to-transparent"
                    />

                    {/* High-contrast Hover Overlay */}
                    <div className="absolute inset-0 bg-[#090D16]/65 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#090D16] font-bold text-xs shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
                        <Eye className="w-4 h-4" />
                        Ver qué incluye
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Card Info */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20">
                      {project.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#00F5A0]">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      {project.highlight}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] font-medium">
                    {project.clientType}
                  </p>
                  <h3 className="text-xl font-bold text-white mt-0.5 group-hover:text-[#00D2FF] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-semibold text-white">
                  <span className="text-slate-300 group-hover:text-[#00F5A0] transition-colors">
                    Ver detalles del proyecto
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono text-[#00D2FF] hover:text-white flex items-center gap-1.5 py-1 px-2.5 -mr-2 rounded-lg hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
                    aria-label={`Visitar web de ${project.name}`}
                  >
                    <span>Visitar web</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Upgraded 2-Column Native Top-Layer Modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="modal-project-title"
        className="agency-dialog w-full max-w-4xl"
      >
        {selected && (
          <div className="agency-card rounded-2xl border border-white/[0.14] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Studio Framed Preview */}
              <div className="lg:col-span-6 p-5 sm:p-6 bg-gradient-to-br from-[#0D1526] via-[#090D16] to-[#111B30] border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/25">
                    {selected.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00F5A0]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0]" />
                    En producción
                  </span>
                </div>

                {/* Browser Frame Preview */}
                <div className="rounded-xl overflow-hidden border border-white/[0.12] bg-[#090D16] shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                  <div className="h-7 px-3 bg-[#090D16] border-b border-white/[0.08] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500/75" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/75" />
                      <span className="w-2 h-2 rounded-full bg-[#00F5A0]/75" />
                    </div>
                    <span className="font-mono text-[11px] text-[#94A3B8] truncate px-2">
                      {selected.displayUrl}
                    </span>
                    <span className="w-6" aria-hidden="true" />
                  </div>
                  <div className="relative w-full aspect-[16/10] bg-[#090D16]">
                    <Image
                      src={selected.image}
                      alt={`Captura completa de ${selected.name}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Highlight Pill + Direct Link */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300">
                    <Sparkles className="w-3.5 h-3.5 text-[#00F5A0]" />
                    {selected.highlight}
                  </span>
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#00D2FF] hover:text-white transition-colors"
                  >
                    <span>Abrir sitio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Project Details, Features & CTAs */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#00F5A0]">
                        {selected.clientType}
                      </p>
                      <h1
                        id="modal-project-title"
                        className="text-2xl font-extrabold text-white mt-0.5 tracking-tight"
                      >
                        {selected.name}
                      </h1>
                    </div>
                    <button
                      type="button"
                      autoFocus
                      onClick={() => dialogRef.current?.close()}
                      className="p-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[#94A3B8] hover:text-white hover:bg-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
                      aria-label="Cerrar ventana de proyecto"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {selected.shortDesc}
                  </p>

                  <div className="space-y-2.5 pt-1">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                      Lo que hicimos en este proyecto
                    </p>
                    {selected.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[#090D16]/80 border border-white/[0.06]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00F5A0] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-200 leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.12] hover:border-[#00D2FF]/60 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Visitar web</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#00D2FF]" />
                  </a>
                  <a
                    href="#contacto"
                    onClick={() => dialogRef.current?.close()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#00F5A0] text-[#090D16] font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(0,210,255,0.22)] hover:shadow-[0_0_28px_rgba(0,245,160,0.4)] transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Quiero algo así para mi negocio</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
