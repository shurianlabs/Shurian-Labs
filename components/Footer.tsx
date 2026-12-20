import { Github, Instagram, ArrowUpRight } from "lucide-react";
import Logo from "@/logo";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="bg-[#090D16] border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-24 sm:pb-12">
        <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <Logo iconOnly className="w-10 h-10" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold tracking-wider text-white text-lg">
                    SHURIAN
                  </span>
                  <span className="font-mono font-bold text-base bg-gradient-to-r from-[#00D2FF] to-[#00F5A0] bg-clip-text text-transparent">
                    [LABS]
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Páginas Web, Sistemas y Automatizaciones para Negocios
                </p>
              </div>
            </div>

            <p className="text-sm text-[#94A3B8] max-w-md leading-relaxed">
              Ayudamos a comercios, profesionales y empresas a vender más y
              trabajar mejor con tecnología rápida, moderna y hecha a medida.
            </p>

            {/* Social Links (only verified live profiles) */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/shurian_labs/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Shurian Labs"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-[#94A3B8] hover:text-white hover:border-[#00D2FF]/50 transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
                <span>@shurian_labs</span>
              </a>
              <a
                href="https://github.com/shurianlabs/Shurian-Labs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Shurian Labs"
                className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[#94A3B8] hover:text-white hover:border-[#00D2FF]/50 transition-all duration-200"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Secciones
            </h3>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <a
                  href="#casos"
                  className="hover:text-white transition-colors duration-200"
                >
                  Páginas que Hicimos
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="hover:text-white transition-colors duration-200"
                >
                  Nuestros Servicios
                </a>
              </li>
              <li>
                <a
                  href="#proceso"
                  className="hover:text-white transition-colors duration-200"
                >
                  Cómo Trabajamos
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-white transition-colors duration-200"
                >
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:text-white transition-colors duration-200"
                >
                  Pedir Presupuesto
                </a>
              </li>
            </ul>
          </div>

          {/* Discreet Ecosystem Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Ecosistema Shurian
            </h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              División de desarrollo de software de Grupo Shurian.
            </p>
            <a
              href="https://shurian.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#00D2FF] transition-colors duration-200"
            >
              <span>Shurian Store & Servicio Técnico</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} SHURIAN [LABS]. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F5A0] pulse-glow" />
            <span>Atención online para comercios y empresas</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
