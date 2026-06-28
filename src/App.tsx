import React from 'react'
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Award,
  Users,
  Code2,
  Zap,
  ArrowRight
} from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { motion } from 'framer-motion'

const App: React.FC = () => {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast.success(`${label} copiado al portapapeles`)
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const skills = [
    { icon: <Code2 className="w-5 h-5" />, title: "Lenguajes", items: "Go, C# .NET 8+, TypeScript, SQL, Bash" },
    { icon: <Zap className="w-5 h-5" />, title: "AI & Agents", items: "Orquestación de Agentes, Fine-Tuning LLMs, SLMs, Prompt Engineering" },
    { icon: <Users className="w-5 h-5" />, title: "Arquitectura", items: "Clean Architecture, DDD, Inmutable Value Objects, Concurrencia" },
    { icon: <Award className="w-5 h-5" />, title: "Herramientas", items: "Docker, Playwright, Electron, SQLite, React, Linux" },
  ]

  const experiences = [
    {
      company: "Novafuria Lab SAS",
      role: "Co-Founder & Backend Engineer",
      period: "Ene 2025 - Presente",
      highlights: [
        "Cofundé laboratorio de IA especializado en sistemas agénticos",
        "Motor de búsqueda interno en C# .NET con Clean Architecture y DDD",
        "CLI en TypeScript/React/Ink para automatización multiagente",
        "Migración exitosa de traductor multilingüe Python → Go optimizando performance",
        "Fine-tuning de SLMs open-source (Qwen, Llama, Gemma) para tareas específicas"
      ]
    },
    {
      company: "Freelance / Contractor",
      role: "Software Engineer",
      period: "Ene 2023 - Dic 2024",
      highlights: [
        "Soluciones B2B personalizadas y herramientas de automatización",
        "Sistema de facturación y gestión de stock (TypeScript/Electron/SQLite)",
        "Gestor de contraseñas empresariales en formato caja negra",
        "Backend para app móvil de control horario en empresa de seguridad"
      ]
    }
  ]

  const education = [
    "Carrera UX/UI • Coderhouse (2022)",
    "Equipos de Alto Rendimiento • Platzi (2022)",
    "Certificación Inglés B2 • Instituto Británico (2014)",
    "Secundario Economía y Administración (2013)"
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Toaster position="top-center" richColors closeButton />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono text-sm font-medium tracking-[3px]">
            SERGIO ALDERETE
          </div>
          <div className="flex items-center gap-8 text-sm">
            <button onClick={() => scrollToSection('profile')} className="hover:text-slate-600 transition-colors">Perfil</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-slate-600 transition-colors">Competencias</button>
            <button onClick={() => scrollToSection('experience')} className="hover:text-slate-600 transition-colors">Experiencia</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-slate-600 transition-colors">Contacto</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 min-h-[100dvh] flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs tracking-[2px] mb-6 font-mono">
              BUENOS AIRES, ARGENTINA
            </div>
            
            <h1 className="text-7xl md:text-[90px] leading-[0.9] font-semibold tracking-[-4.5px] mb-6">
              SERGIO<br />ALDERETE
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/70 tracking-tight mb-12 max-w-2xl">
              Backend & AI Systems Engineer<br />
              <span className="text-xl">Co-Founder @ Novafuria Lab</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center justify-center gap-3 bg-white text-slate-900 px-8 h-14 rounded-2xl font-medium hover:bg-white/90 active:scale-[0.985] transition-all"
              >
                CONTACTARME
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="group inline-flex items-center justify-center gap-3 border border-white/30 px-8 h-14 rounded-2xl hover:bg-white/5 active:bg-white/10 active:scale-[0.985] transition-all"
              >
                VER EXPERIENCIA
              </button>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-12 right-12 hidden lg:block">
          <div className="text-white/10 text-[160px] font-mono font-bold tracking-[-12px] select-none">
            AI
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="profile" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-16">
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="text-xs tracking-[3px] font-medium text-slate-500 mb-4">PERFIL PROFESIONAL</div>
              <h2 className="text-6xl leading-[0.95] tracking-[-2.5px] font-semibold">Especialista en sistemas agénticos y backend de alto rendimiento.</h2>
            </div>
          </div>
          
          <div className="lg:col-span-7 text-[17px] leading-relaxed text-slate-600 pt-2">
            <p className="mb-8">
              Como Co-Founder y Backend & AI Systems Engineer, me especializo en desarrollar la infraestructura y sistemas agénticos que permiten a los modelos de lenguaje operar en producción con alta eficiencia, estabilidad y bajos costos.
            </p>
            <p>
              Utilizando lenguajes de tipado estático como <strong className="font-medium text-slate-900">Go</strong> y <strong className="font-medium text-slate-900">C# .NET</strong>, aplicando Clean Architecture y Domain-Driven Design, construyo backends robustos y orquestadores multifase.
            </p>
            <p className="mt-8">
              Mi experiencia abarca desde la automatización a nivel de protocolo y el fine-tuning de modelos open-source (<strong className="font-medium text-slate-900">Llama, Qwen</strong>), hasta la creación de herramientas que cierran la brecha entre el potencial experimental de la IA y las rigurosas demandas de escala industrial.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <div className="text-xs tracking-[3px] font-medium text-slate-500 mb-4">COMPETENCIAS TÉCNICAS</div>
            <h3 className="text-4xl tracking-tight font-semibold">Stack moderno para sistemas en producción</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {skills.map((skill, idx) => (
              <div key={idx} className="modern-card group border border-slate-200 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-4 text-slate-400 group-hover:text-slate-900 transition-colors">
                  {skill.icon}
                  <div className="font-medium text-base text-slate-900">{skill.title}</div>
                </div>
                <div className="font-mono text-sm leading-snug text-slate-600 tracking-tight break-words">
                  {skill.items}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-12 border-t border-slate-100 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500">
            <div className="flex items-center gap-2 font-medium text-slate-400">Idiomas:</div>
            <div><span className="font-medium text-slate-900">Español Nativo</span> • Inglés B2 Certificado (traducción técnica y análisis semántico avanzado)</div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-24">
        <div className="mb-16">
          <div className="text-xs tracking-[3px] font-medium text-slate-500 mb-4">EXPERIENCIA PROFESIONAL</div>
          <h3 className="text-6xl leading-none tracking-[-2.5px] font-semibold">Trayectoria en ingeniería de sistemas avanzados.</h3>
        </div>

        <div className="space-y-16">
          {experiences.map((exp, idx) => (
            <div key={idx} className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-16">
              <div className="lg:col-span-5">
                <div>
                  <div className="font-semibold text-4xl tracking-tight mb-1.5">{exp.company}</div>
                  <div className="text-slate-500 mb-2">{exp.role}</div>
                  <div className="inline-block px-4 py-px bg-slate-100 text-xs tracking-widest font-mono rounded-full">{exp.period}</div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <ul className="space-y-3 text-[15px] leading-relaxed text-slate-600">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="inline-block w-[5px] h-[5px] rounded-full bg-slate-300 mt-[9px] flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-24 pt-12 border-t border-slate-100">
          <div className="text-xs tracking-[2.5px] font-medium text-slate-500 mb-7">FORMACIÓN ACADÉMICA</div>
          <div className="grid md:grid-cols-2 gap-y-2 gap-x-8 text-sm text-slate-600">
            {education.map((edu, i) => (
              <div key={i} className="font-light">{edu}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-md mb-16">
            <div className="text-xs font-mono tracking-widest mb-3 text-white/40">LISTO PARA EL SIGUIENTE PROYECTO</div>
            <h3 className="text-white text-7xl leading-none font-semibold tracking-[-3.5px]">Hablemos.</h3>
          </div>

          <div className="flex flex-col gap-y-4 text-3xl text-white/90 font-light">
            <a 
              href="mailto:alderete.sergio.j@gmail.com" 
              className="inline-flex items-center gap-4 group hover:text-white transition-colors"
              onClick={(e) => { e.preventDefault(); copyToClipboard('alderete.sergio.j@gmail.com', 'Email') }}
            >
              <Mail className="w-6 h-6 flex-shrink-0" /> alderete.sergio.j@gmail.com
              <ExternalLink className="opacity-30 w-5 h-5 group-hover:opacity-60" />
            </a>
            
            <div 
              onClick={() => copyToClipboard('+54 9 11 2250-9178', 'Teléfono')}
              className="inline-flex items-center gap-4 group cursor-pointer hover:text-white transition-colors"
            >
              <Phone className="w-6 h-6 flex-shrink-0" /> +54 9 11 2250-9178
            </div>

            <div className="pt-3 flex items-center gap-4 text-[17px] leading-none text-white/70 font-mono tracking-wide">
              <MapPin className="w-6 h-6" /> Buenos Aires, Argentina
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-white/10 flex gap-x-8">
            <a href="https://github.com/sergio-alderete" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white opacity-70 hover:opacity-100 transition-all">
              <Github className="w-5 h-5" /> github.com/sergio-alderete
            </a>
            <a href="https://linkedin.com/in/sergio-alderete" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white opacity-70 hover:opacity-100 transition-all">
              <Linkedin className="w-5 h-5" /> linkedin.com/in/sergio-alderete
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-white/5 text-[10px] font-mono tracking-[2px] text-white/40 py-6 px-6 text-center">
        © {new Date().getFullYear()} Sergio Alderete — Disponible para oportunidades en IA, Backend y Arquitectura de Sistemas
      </footer>
    </div>
  )
}

export default App