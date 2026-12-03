import { useEffect, useRef, useState } from 'react'
import './App.css'

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

const SERVICES = [
  {
    id: 'diseno-ux-ui',
    index: '01',
    title: 'Diseño de interfaces UX/UI',
    description:
      'Estructuramos experiencias claras y sistemas de diseño modulares que reducen la fricción y mejoran la lectura en cada pantalla.',
    deliverables: [
      'Flujos de usuario y prototipos navegables',
      'Componentes documentados y tokens visuales',
      'Pruebas de usabilidad y accesibilidad',
    ],
    iconType: 'design',
  },
  {
    id: 'desarrollo-web',
    index: '02',
    title: 'Desarrollo web a medida',
    description:
      'Implementamos sitios y aplicaciones web veloces, semánticas y adaptables, priorizando código mantenible y estándares modernos.',
    deliverables: [
      'Arquitectura frontend responsive en React',
      'Optimización de carga y SEO técnico',
      'Integración limpia de interfaces interactivas',
    ],
    iconType: 'code',
  },
  {
    id: 'identidad-digital',
    index: '03',
    title: 'Identidad digital estratégica',
    description:
      'Construimos lenguajes visuales distintivos, paletas con alto contraste y tipografía coherente para marcas digitales contemporáneas.',
    deliverables: [
      'Dirección de arte y sistema cromático',
      'Guías de estilo y uso tipográfico digital',
      'Recursos gráficos vectoriales ligeros',
    ],
    iconType: 'brand',
  },
]

const PROJECT_FILTERS = ['Todos', 'Web', 'Diseño', 'Branding']

const PROJECTS = [
  {
    id: 'kinetix-cloud',
    title: 'Kinetix Cloud',
    clientMeta: 'Plataforma SaaS · 2026',
    category: 'Web',
    description:
      'Portal de producto y consola web modular enfocada en métricas de infraestructura en tiempo real con carga instantánea.',
    challenge:
      'Unificar paneles técnicos complejos en una experiencia clara y veloz para equipos de ingeniería.',
    solution:
      'Arquitectura modular en React con componentes ligeros, jerarquía tipográfica editorial y navegación directa.',
    tags: ['Web', 'React', 'Arquitectura UI'],
    artworkType: 'nodes',
  },
  {
    id: 'atelier-solis',
    title: 'Atelier Solís',
    clientMeta: 'Estudio de arquitectura · 2026',
    category: 'Branding',
    description:
      'Identidad digital minimalista, sistema tipográfico editorial y papelería digital para un estudio de arquitectura contemporánea.',
    challenge:
      'Traducir la sobriedad material del estudio físico a una presencia digital coherente y memorable.',
    solution:
      'Sistema de retículas limpias, monograma geométrico y una paleta neutra con acentos precisos.',
    tags: ['Branding', 'Tipografía', 'Dirección de arte'],
    artworkType: 'monogram',
  },
  {
    id: 'pulso-fintech',
    title: 'Pulso Fintech',
    clientMeta: 'Banca digital · 2025',
    category: 'Diseño',
    description:
      'Rediseño integral de flujos financieros personales y sistema de tarjetas de análisis con foco en accesibilidad visual.',
    challenge:
      'Reducir la fricción al consultar movimientos y metas de ahorro desde pantallas pequeñas.',
    solution:
      'Tarjetas modulares de alto contraste, microcopy claro y sistema de diseño documentado.',
    tags: ['Diseño', 'UX/UI', 'Design System'],
    artworkType: 'cards',
  },
  {
    id: 'vertice-labs',
    title: 'Vértice Labs',
    clientMeta: 'Laboratorio tecnológico · 2026',
    category: 'Web',
    description:
      'Landing interactiva y documentación técnica unificada para una plataforma de herramientas analíticas orientadas a equipos.',
    challenge:
      'Comunicar capacidades técnicas avanzadas sin saturar al visitante en su primer contacto.',
    solution:
      'Narrativa por bloques escaneables, ilustraciones vectoriales ligeras y rendimiento optimizado.',
    tags: ['Web', 'Accesibilidad', 'Rendimiento'],
    artworkType: 'wave',
  },
  {
    id: 'lumen-editorial',
    title: 'Lumen Editorial',
    clientMeta: 'Revista cultural · 2025',
    category: 'Diseño',
    description:
      'Maquetación digital de lectura inmersiva, retículas asimétricas y prototipado de navegación por capítulos temáticos.',
    challenge:
      'Mantener el ritmo y la elegancia de una publicación impresa dentro de un navegador moderno.',
    solution:
      'Escala tipográfica fluida, espaciado generoso y transiciones suaves entre artículos.',
    tags: ['Diseño', 'Editorial', 'Prototipado'],
    artworkType: 'grid',
  },
  {
    id: 'nordic-botanica',
    title: 'Nordic Botánica',
    clientMeta: 'Cosmética sostenible · 2025',
    category: 'Branding',
    description:
      'Universo visual, paleta cromática y lenguaje gráfico limpio para el lanzamiento digital de una línea botánica de cuidado diario.',
    challenge:
      'Diferenciar la marca en un mercado saturado mediante un lenguaje visual honesto y contemporáneo.',
    solution:
      'Composición geométrica orgánica, sistema cromático equilibrado y guía de aplicaciones digitales.',
    tags: ['Branding', 'Identidad', 'Sistema visual'],
    artworkType: 'orbit',
  },
  {
    id: 'nexus-educa',
    title: 'Nexus Educa',
    clientMeta: 'Plataforma educativa · 2026',
    category: 'Web',
    description:
      'Aula virtual ligera y catálogo interactivo de cursos con seguimiento de progreso y diseño adaptable para estudio móvil.',
    challenge:
      'Facilitar la navegación entre módulos y lecciones sin sobrecargar la interfaz en dispositivos básicos.',
    solution:
      'Interfaz progresiva en React con tarjetas claras, filtros rápidos y alto contraste tipográfico.',
    tags: ['Web', 'Educación', 'React'],
    artworkType: 'campus',
  },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CURRENT_YEAR = new Date().getFullYear()
const BACK_TO_TOP_SCROLL_THRESHOLD = 400

function ServiceIcon({ type }) {
  if (type === 'design') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="8"
          height="8"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <rect
          x="13"
          y="13"
          width="8"
          height="8"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M14 6.5H19.5M16.75 3.75V9.25M4.5 17.5L9.5 12.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (type === 'code') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 7.5L4 12L8.5 16.5M15.5 7.5L20 12L15.5 16.5M13.25 5.5L10.75 18.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="2.75" fill="currentColor" />
      <path
        d="M12 2.5V4.5M12 19.5V21.5M2.5 12H4.5M19.5 12H21.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Ilustración SVG local para cada tarjeta de proyecto */
function ProjectArtwork({ type }) {
  if (type === 'nodes') {
    return (
      <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#14213D" />
        <path
          d="M0 45H360M0 90H360M0 135H360M90 0V180M180 0V180M270 0V180"
          stroke="rgba(248, 250, 252, 0.08)"
          strokeWidth="1"
        />
        <path
          d="M72 118L148 64L224 102L292 48"
          stroke="#0F766E"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="72" cy="118" r="10" fill="#1D4ED8" />
        <circle cx="148" cy="64" r="12" fill="#0F766E" />
        <circle cx="224" cy="102" r="9" fill="#F8FAFC" />
        <circle cx="292" cy="48" r="11" fill="#1D4ED8" />
      </svg>
    )
  }

  if (type === 'monogram') {
    return (
      <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#FFFFFF" />
        <rect x="24" y="22" width="140" height="136" rx="10" fill="#F1F5F9" />
        <path
          d="M58 128V52H96C113 52 125 63 125 78C125 93 113 104 96 104H58"
          stroke="#14213D"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="184" y="34" width="144" height="14" rx="7" fill="#14213D" />
        <rect x="184" y="62" width="110" height="10" rx="5" fill="#1D4ED8" opacity="0.7" />
        <rect x="184" y="88" width="132" height="8" rx="4" fill="#CBD5E1" />
        <rect x="184" y="106" width="96" height="8" rx="4" fill="#CBD5E1" />
        <circle cx="308" cy="134" r="16" fill="#0F766E" opacity="0.22" />
      </svg>
    )
  }

  if (type === 'cards') {
    return (
      <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#EEF2FF" />
        <rect x="30" y="34" width="176" height="112" rx="14" fill="#14213D" />
        <rect x="48" y="54" width="54" height="10" rx="5" fill="#0F766E" />
        <rect x="48" y="76" width="118" height="16" rx="6" fill="#F8FAFC" opacity="0.9" />
        <rect x="48" y="114" width="70" height="10" rx="5" fill="#1D4ED8" />
        <rect x="224" y="24" width="108" height="58" rx="12" fill="#FFFFFF" />
        <rect x="240" y="42" width="76" height="8" rx="4" fill="#1D4ED8" />
        <rect x="240" y="58" width="50" height="8" rx="4" fill="#CBD5E1" />
        <rect x="224" y="96" width="108" height="60" rx="12" fill="#FFFFFF" />
        <path
          d="M240 138L264 118L286 128L314 110"
          stroke="#0F766E"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (type === 'wave') {
    return (
      <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="waveGrad" x1="20" y1="20" x2="340" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
        </defs>
        <rect width="360" height="180" rx="12" fill="#0F172A" />
        <path
          d="M16 122C62 62 114 148 168 92C222 36 278 136 344 62"
          stroke="url(#waveGrad)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M16 142C72 92 126 160 180 112C234 64 286 150 344 88"
          stroke="rgba(248, 250, 252, 0.25)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="28" y="24" width="84" height="14" rx="7" fill="rgba(255,255,255,0.14)" />
        <circle cx="318" cy="34" r="9" fill="#0F766E" />
      </svg>
    )
  }

  if (type === 'grid') {
    return (
      <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#FFFFFF" />
        <rect x="24" y="24" width="96" height="132" rx="10" fill="#1D4ED8" opacity="0.12" />
        <rect x="40" y="44" width="64" height="12" rx="6" fill="#1D4ED8" />
        <rect x="40" y="68" width="52" height="8" rx="4" fill="#64748B" opacity="0.45" />
        <rect x="136" y="24" width="200" height="60" rx="10" fill="#14213D" />
        <rect x="154" y="44" width="112" height="10" rx="5" fill="#F8FAFC" />
        <rect x="154" y="62" width="76" height="7" rx="3.5" fill="#0F766E" />
        <rect x="136" y="96" width="94" height="60" rx="10" fill="#F1F5F9" />
        <rect x="242" y="96" width="94" height="60" rx="10" fill="#0F766E" opacity="0.16" />
        <circle cx="289" cy="126" r="15" fill="#0F766E" />
      </svg>
    )
  }

  if (type === 'campus') {
    return (
      <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
        <rect width="360" height="180" rx="12" fill="#EFF6FF" />
        <rect x="28" y="28" width="132" height="124" rx="12" fill="#14213D" />
        <rect x="46" y="48" width="68" height="10" rx="5" fill="#F8FAFC" />
        <rect x="46" y="70" width="96" height="8" rx="4" fill="#94A3B8" opacity="0.65" />
        <rect x="46" y="114" width="76" height="18" rx="9" fill="#0F766E" />
        <rect x="176" y="28" width="156" height="54" rx="12" fill="#FFFFFF" />
        <rect x="194" y="46" width="84" height="8" rx="4" fill="#1D4ED8" />
        <rect x="194" y="62" width="112" height="6" rx="3" fill="#CBD5E1" />
        <rect x="176" y="96" width="156" height="56" rx="12" fill="#FFFFFF" />
        <rect x="194" y="114" width="64" height="8" rx="4" fill="#0F766E" />
        <rect x="194" y="130" width="98" height="6" rx="3" fill="#CBD5E1" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 360 180" fill="none" aria-hidden="true">
      <rect width="360" height="180" rx="12" fill="#F8FAFC" />
      <circle cx="180" cy="90" r="64" stroke="#1D4ED8" strokeOpacity="0.22" strokeWidth="2" />
      <circle cx="180" cy="90" r="42" stroke="#0F766E" strokeOpacity="0.45" strokeWidth="2" />
      <circle cx="180" cy="90" r="20" fill="#14213D" />
      <circle cx="236" cy="54" r="11" fill="#1D4ED8" />
      <circle cx="122" cy="126" r="13" fill="#0F766E" />
    </svg>
  )
}

function HeroComposition() {
  return (
    <div className="hero-visual">
      <div className="hero-canvas">
        <div className="hero-floating-tag hero-floating-tag--top">
          <span className="tag-indicator tag-indicator--turquoise" aria-hidden="true" />
          <span>Sistemas UI</span>
        </div>

        <svg
          className="hero-svg"
          viewBox="0 0 420 430"
          fill="none"
          role="img"
          aria-label="Composición visual editorial con retícula geométrica y tarjetas de interfaz"
        >
          <defs>
            <linearGradient id="heroGradMain" x1="40" y1="30" x2="380" y2="390" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
            <linearGradient id="heroGradSoft" x1="80" y1="80" x2="340" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Retícula de fondo editorial */}
          <path
            d="M20 75H400M20 150H400M20 225H400M20 300H400M20 375H400M85 20V410M170 20V410M255 20V410M340 20V410"
            stroke="#14213D"
            strokeOpacity="0.06"
            strokeWidth="1"
          />

          {/* Órbita y forma principal */}
          <circle cx="215" cy="205" r="138" fill="url(#heroGradSoft)" />
          <circle
            cx="215"
            cy="205"
            r="156"
            stroke="url(#heroGradMain)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Ventana / tarjeta editorial principal */}
          <rect
            x="56"
            y="84"
            width="284"
            height="196"
            rx="20"
            fill="#14213D"
          />
          <circle cx="84" cy="108" r="5" fill="#1D4ED8" />
          <circle cx="102" cy="108" r="5" fill="#0F766E" />
          <circle cx="120" cy="108" r="5" fill="#64748B" />

          <rect x="80" y="136" width="136" height="16" rx="8" fill="#F8FAFC" />
          <rect x="80" y="164" width="196" height="10" rx="5" fill="#94A3B8" opacity="0.65" />
          <rect x="80" y="184" width="152" height="10" rx="5" fill="#94A3B8" opacity="0.4" />

          {/* Barra de espectro degradada */}
          <rect x="80" y="216" width="236" height="36" rx="12" fill="rgba(248, 250, 252, 0.08)" />
          <rect x="92" y="228" width="138" height="12" rx="6" fill="url(#heroGradMain)" />
          <circle cx="294" cy="234" r="8" fill="#0F766E" />

          {/* Tarjeta modular inferior derecha */}
          <rect
            x="176"
            y="246"
            width="196"
            height="120"
            rx="18"
            fill="#FFFFFF"
            stroke="#14213D"
            strokeOpacity="0.1"
          />
          <rect x="198" y="268" width="74" height="10" rx="5" fill="#1D4ED8" />
          <path
            d="M198 334L236 304L268 320L308 286L348 302"
            stroke="url(#heroGradMain)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="308" cy="286" r="6" fill="#0F766E" />

          {/* Acentos geométricos */}
          <circle cx="344" cy="128" r="18" fill="url(#heroGradMain)" />
          <rect x="44" y="302" width="44" height="44" rx="14" fill="#0F766E" opacity="0.18" />
        </svg>

        <div className="hero-floating-tag hero-floating-tag--bottom">
          <span className="tag-indicator tag-indicator--violet" aria-hidden="true" />
          <span>Diseño + Código</span>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const homeLinkRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState(null)
  const [formValues, setFormValues] = useState({
    nombre: '',
    correo: '',
    mensaje: '',
  })
  const [formErrors, setFormErrors] = useState({})
  const [submittedDemo, setSubmittedDemo] = useState(null)

  useEffect(() => {
    function updateBackToTopVisibility() {
      setShowBackToTop(window.scrollY >= BACK_TO_TOP_SCROLL_THRESHOLD)
    }

    updateBackToTopVisibility()
    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateBackToTopVisibility)
  }, [])

  const filteredProjects =
    activeFilter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter)

  function handleNavLinkClick() {
    setMenuOpen(false)
  }

  function handleBackToTop() {
    homeLinkRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  // Lleva al formulario de contacto con un mensaje inicial según el servicio o proyecto elegido
  function prefillContactAndScroll(prefilledMessage) {
    setSelectedProject(null)
    setSubmittedDemo(null)
    setFormErrors({})
    setFormValues((prev) => ({
      ...prev,
      mensaje: prefilledMessage,
    }))

    const contactSection = document.getElementById('contacto')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }

    const nameInput = document.getElementById('contact-nombre')
    if (nameInput) {
      nameInput.focus({ preventScroll: true })
    }
  }

  function handleInputChange(event) {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))

    // Limpia el error del campo mientras el usuario corrige el dato
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  function validateForm(values) {
    const errors = {}
    const nombre = values.nombre.trim()
    const correo = values.correo.trim()
    const mensaje = values.mensaje.trim()

    if (!nombre) {
      errors.nombre = 'Por favor, escribe tu nombre.'
    }

    if (!correo) {
      errors.correo = 'Por favor, escribe tu correo electrónico.'
    } else if (!EMAIL_PATTERN.test(correo)) {
      errors.correo = 'Ingresa un correo con formato válido (ejemplo@dominio.com).'
    }

    if (!mensaje) {
      errors.mensaje = 'Por favor, cuéntanos brevemente sobre tu proyecto.'
    }

    return errors
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    const errors = validateForm(formValues)

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setSubmittedDemo({
      nombre: formValues.nombre.trim(),
      correo: formValues.correo.trim(),
    })
    setFormErrors({})
    setFormValues({ nombre: '', correo: '', mensaje: '' })
  }

  return (
    <div className="page-shell">
      <a className="skip-link" href="#inicio">
        Saltar al contenido principal
      </a>

      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false)
          }
        }}
      >
        <div className="container header-inner">
          <a
            ref={homeLinkRef}
            href="#inicio"
            className="brand-logo"
            aria-label="Kroma Studio, ir al inicio"
            onClick={handleNavLinkClick}
          >
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 6V18M7 12L14.5 6M9.5 10L15.5 18"
                  stroke="#F8FAFC"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18.5" cy="7" r="2.2" fill="#0F766E" />
              </svg>
            </span>
            <span className="brand-wordmark">
              <span className="brand-nova">KROMA</span>
              <span className="brand-slash" aria-hidden="true">
                /
              </span>
              <span className="brand-studio">STUDIO</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  link.href === '#contacto' ? 'nav-link nav-link-cta' : 'nav-link'
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Navegación móvil"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={handleNavLinkClick}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="hero-meta-row">
                <div className="hero-pill">
                  <span className="hero-pill-badge">Agencia creativa</span>
                  <span>Producto digital, diseño e ingeniería</span>
                </div>
                <span className="hero-version-tag">Versión 2</span>
              </div>

              <h1 className="hero-title">
                Diseñamos experiencias digitales{' '}
                <span className="hero-title-accent">memorables</span>
              </h1>

              <p className="hero-subtitle">
                Ideas creativas que se convierten en experiencias digitales
              </p>

              <div className="hero-actions">
                <a href="#proyectos" className="btn-primary">
                  <span>Ver proyectos</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12H19M13 6L19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a href="#contacto" className="btn-secondary">
                  Iniciar conversación
                </a>
              </div>

              <div className="hero-highlights">
                <div className="highlight-item">
                  <strong>Enfoque editorial</strong>
                  <span>Claridad y jerarquía visual</span>
                </div>
                <div className="highlight-item">
                  <strong>Código limpio</strong>
                  <span>Rendimiento y accesibilidad</span>
                </div>
                <div className="highlight-item">
                  <strong>Sistemas escalables</strong>
                  <span>Diseño listo para crecer</span>
                </div>
              </div>
            </div>

            <HeroComposition />
          </div>
        </section>

        <section id="servicios" className="section section-muted">
          <div className="container">
            <header className="section-header">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Servicios
              </p>
              <h2 className="section-title">
                Capacidades pensadas para cada etapa de tu producto digital
              </h2>
              <p className="section-lead">
                Trabajamos en tres disciplinas complementarias para asegurar coherencia desde la
                identidad inicial hasta la implementación final.
              </p>
            </header>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.id} className="service-card">
                  <div className="service-card-top">
                    <span className="service-icon-box">
                      <ServiceIcon type={service.iconType} />
                    </span>
                    <span className="service-index">{service.index}</span>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <ul className="service-deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="card-action-btn"
                    onClick={() =>
                      prefillContactAndScroll(
                        `Hola Kroma Studio, me gustaría consultar sobre el servicio de ${service.title}.`
                      )
                    }
                  >
                    <span>Consultar servicio</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M5 12H19M13 6L19 12L13 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className="section">
          <div className="container">
            <div className="projects-toolbar">
              <header className="section-header">
                <p className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Proyectos
                </p>
                <h2 className="section-title">Selección de trabajos recientes</h2>
                <p className="section-lead">
                  Explora casos ficticios representativos por disciplina utilizando los filtros
                  interactivos.
                </p>
              </header>

              <div className="filter-controls">
                <div
                  className="filter-group"
                  role="group"
                  aria-label="Filtrar proyectos por categoría"
                >
                  {PROJECT_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      className={`filter-btn${activeFilter === filter ? ' is-active' : ''}`}
                      aria-pressed={activeFilter === filter}
                      onClick={() => setActiveFilter(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
                <p className="filter-count" aria-live="polite">
                  Mostrando {filteredProjects.length} de {PROJECTS.length} proyectos
                </p>
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-preview">
                    <ProjectArtwork type={project.artworkType} />
                    <span className="project-category-badge">{project.category}</span>
                  </div>

                  <div className="project-body">
                    <span className="project-meta">{project.clientMeta}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-tags" aria-label={`Etiquetas de ${project.title}`}>
                      {project.tags.map((tag) => (
                        <li key={tag} className="project-tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="card-action-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>Ver detalles</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M5 12H19M13 6L19 12L13 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section section-muted">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Contacto
              </p>
              <h2 className="section-title">Cuéntanos qué estás construyendo</h2>
              <p className="section-lead">
                ¿Tienes en mente un sitio web, un sistema de diseño o una nueva identidad digital?
                Completa el formulario para probar la experiencia interactiva.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-card">
                  <strong>Modalidad de trabajo</strong>
                  <span>Equipo digital remoto · Colaboración en español</span>
                </div>
                <div className="contact-info-card">
                  <strong>Enfoque de proyecto</strong>
                  <span>Diseño de interfaces, desarrollo frontend e identidad</span>
                </div>
              </div>

              <div className="demo-notice" role="note">
                <strong>Aviso de demostración:</strong> este sitio y su formulario son una{' '}
                <strong>DEMOSTRACIÓN</strong> local de interfaz. No envía correos reales ni almacena
                tus datos en ningún servidor.
              </div>
            </div>

            <div className="contact-form-card">
              {submittedDemo ? (
                <div className="form-success-box" role="status" aria-live="polite">
                  <span className="form-success-badge">Confirmación local · Demostración</span>
                  <h3>¡Gracias, {submittedDemo.nombre}!</h3>
                  <p>
                    Validamos correctamente los datos ingresados ({submittedDemo.correo}). Recuerda
                    que esto es una <strong>DEMOSTRACIÓN</strong>: no se ha enviado ningún mensaje
                    real ni se guardó información externa.
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setSubmittedDemo(null)}
                  >
                    Probar con otro mensaje
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleFormSubmit} noValidate>
                  <div className="form-field">
                    <label htmlFor="contact-nombre" className="form-label">
                      Nombre <span className="form-required">*</span>
                    </label>
                    <input
                      id="contact-nombre"
                      name="nombre"
                      type="text"
                      className={`form-input${formErrors.nombre ? ' has-error' : ''}`}
                      placeholder="Ej. Valeria Mendoza"
                      value={formValues.nombre}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(formErrors.nombre)}
                      aria-describedby={formErrors.nombre ? 'error-nombre' : undefined}
                      required
                    />
                    {formErrors.nombre && (
                      <span id="error-nombre" className="field-error" role="alert">
                        {formErrors.nombre}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-correo" className="form-label">
                      Correo <span className="form-required">*</span>
                    </label>
                    <input
                      id="contact-correo"
                      name="correo"
                      type="email"
                      className={`form-input${formErrors.correo ? ' has-error' : ''}`}
                      placeholder="nombre@ejemplo.com"
                      value={formValues.correo}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(formErrors.correo)}
                      aria-describedby={formErrors.correo ? 'error-correo' : undefined}
                      required
                    />
                    {formErrors.correo && (
                      <span id="error-correo" className="field-error" role="alert">
                        {formErrors.correo}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-mensaje" className="form-label">
                      Mensaje <span className="form-required">*</span>
                    </label>
                    <textarea
                      id="contact-mensaje"
                      name="mensaje"
                      className={`form-textarea${formErrors.mensaje ? ' has-error' : ''}`}
                      placeholder="Describe brevemente tu proyecto, objetivos o dudas..."
                      value={formValues.mensaje}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(formErrors.mensaje)}
                      aria-describedby={formErrors.mensaje ? 'error-mensaje' : undefined}
                      required
                    />
                    {formErrors.mensaje && (
                      <span id="error-mensaje" className="field-error" role="alert">
                        {formErrors.mensaje}
                      </span>
                    )}
                  </div>

                  <div className="form-footer">
                    <button type="submit" className="btn-primary">
                      Enviar mensaje
                    </button>
                    <p className="form-demo-caption">
                      DEMOSTRACIÓN: al enviar verás una confirmación local en pantalla; no se envían
                      mensajes reales.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setSelectedProject(null)
            }
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="project-meta">{selectedProject.clientMeta}</span>
                <h3 id="modal-project-title" className="project-title">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Cerrar detalle del proyecto"
                onClick={() => setSelectedProject(null)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="modal-preview">
              <ProjectArtwork type={selectedProject.artworkType} />
            </div>

            <p className="project-description">{selectedProject.description}</p>

            <div className="modal-details-grid">
              <div className="modal-detail-box">
                <strong>Reto</strong>
                <p>{selectedProject.challenge}</p>
              </div>
              <div className="modal-detail-box">
                <strong>Solución</strong>
                <p>{selectedProject.solution}</p>
              </div>
            </div>

            <ul className="project-tags" aria-label={`Etiquetas de ${selectedProject.title}`}>
              {selectedProject.tags.map((tag) => (
                <li key={tag} className="project-tag">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSelectedProject(null)}
              >
                Cerrar
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  prefillContactAndScroll(
                    `Hola Kroma Studio, me interesa un proyecto similar a ${selectedProject.title} (${selectedProject.category}).`
                  )
                }
              >
                Solicitar proyecto similar
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-wordmark">
              <span className="brand-nova">KROMA</span>
              <span className="brand-slash" aria-hidden="true">
                /
              </span>
              <span className="brand-studio">STUDIO</span>
            </span>
            <p className="footer-copy">
              © {CURRENT_YEAR} Kroma Studio. Proyecto de demostración de diseño y desarrollo web.
            </p>
          </div>

          <nav className="footer-links" aria-label="Enlaces del pie de página">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {showBackToTop && !selectedProject && !menuOpen && (
        <button type="button" className="btn-primary back-to-top" onClick={handleBackToTop}>
          <span aria-hidden="true">↑</span>
          Volver arriba
        </button>
      )}
    </div>
  )
}

export default App
