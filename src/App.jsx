import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import { 
  Github, 
  Linkedin, 
  Mail, 
  Award, 
  Cog, 
  Server, 
  BrainCircuit, 
  CodeXml, 
  FileCode2, 
  Rocket, 
  Atom, 
  Smartphone, 
  Workflow, 
  Database, 
  GitBranch, 
  Package, 
  Component, 
  Cloud,
  Layers,
  Menu,
  X,
  ExternalLink,
  ArrowUpRight
} from 'lucide-react'
import Lenis from 'lenis'

// --- SMOOTH SCROLLING SETUP ---
const LenisScroll = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom ease out expo
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
      anchors: { offset: -96 }
    })

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])
  return null
}

// --- INTERACTIVE CUSTOM CURSOR ---
const CustomCursor = () => {
  useEffect(() => {
    const cursor = document.querySelector('.cursor')
    const cursorRing = document.querySelector('.cursor-ring')
    if (!cursor || !cursorRing) return

    document.body.classList.add('cursor-ready')

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
    }

    const tick = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMouseMove)
    tick()

    const handleMouseEnter = () => {
      cursor.style.width = '14px'
      cursor.style.height = '14px'
      cursorRing.style.width = '50px'
      cursorRing.style.height = '50px'
      cursorRing.style.borderColor = 'var(--accent)'
    }

    const handleMouseLeave = () => {
      cursor.style.width = '10px'
      cursor.style.height = '10px'
      cursorRing.style.width = '36px'
      cursorRing.style.height = '36px'
      cursorRing.style.borderColor = 'rgba(255, 255, 255, 0.9)'
    }

    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], .interactive')
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mouseleave', handleMouseLeave)
      })
    }

    addHoverListeners()

    // Re-bind listeners on DOM mutations (like route changes or dynamic components)
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.body.classList.remove('cursor-ready')
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="cursor pointer-events-none fixed left-0 top-0 z-[12000] h-2.5 w-2.5 rounded-full bg-white mix-blend-difference" />
      <div className="cursor-ring pointer-events-none fixed left-0 top-0 z-[12000] h-9 w-9 rounded-full border border-white mix-blend-difference" />
    </>
  )
}

// --- SCROLL PROGRESS BAR ---
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: '#314A48',
        transformOrigin: '0%',
        scaleX,
        zIndex: 9999,
        pointerEvents: 'none'
      }}
    />
  )
}

// --- TEXT REVEAL COMPONENT ---
const TextReveal = ({ text, as: Component = 'p', className, wordClassName = 'inline-block', delayChildren = 0.18, staggerChildren = 0.06, duration = 0.95, once = true, margin = '-60px' }) => {
  const words = text.trim().split(/\s+/)
  
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren,
        staggerChildren
      }
    }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <motion.span
      className="inline-block w-full"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
    >
      <Component className={className}>
        {words.map((word, idx) => (
          <React.Fragment key={idx}>
            <motion.span variants={wordVariants} className={wordClassName}>
              {word}
            </motion.span>
            {idx < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </Component>
    </motion.span>
  )
}

// --- LOADING SCREEN COMPONENT ---
const LoadingScreen = () => {
  const easeReveal = [0.22, 1, 0.36, 1]
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: easeReveal } }}
    >
      <div className="loading-screen-bg" aria-hidden="true">
        <motion.div 
          className="loading-aura-orb" 
          initial={{ opacity: 0, scale: 0.72, rotate: -8 }}
          animate={{ opacity: 0.5, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: easeReveal }}
        />
        <motion.div 
          className="loading-aura-orb loading-aura-orb-pulse" 
          animate={{ scale: [1, 1.08, 1], rotate: [0, 4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="loading-core text-center">
        <motion.div 
          className="loading-outline-depth font-bold tracking-widest text-[#ffffff2e]"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        >
          Yashvardhan
        </motion.div>
        <div className="loading-foreground-copy mt-3 font-bold text-white text-5xl md:text-7xl">
          <div className="loading-reveal-line overflow-hidden">
            <motion.span 
              className="loading-foreground-word inline-block"
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.05, delay: 0.2, ease: easeReveal }}
            >
              Khanna
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// --- NAVIGATION COMPONENT ---
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ]

  const navVariants = {
    open: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
    closed: { opacity: 0, y: -10 }
  }

  const itemVariants = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: -10 }
  }

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg)]/80 border-b border-[var(--border)] backdrop-blur-md"
    >
      <div className="container-max flex items-center justify-between h-16 md:h-20 min-h-16">
        <motion.a 
          href="#hero" 
          className="text-xl sm:text-2xl font-bold text-[var(--accent)] flex-shrink-0"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          YK
        </motion.a>
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <motion.a
              key={item.name}
              href={item.href}
              className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              whileHover={{ backgroundColor: 'rgba(49, 74, 72, 0.08)' }}
              whileTap={{ scale: 0.95 }}
            >
              {item.name}
            </motion.a>
          ))}
        </div>
        <motion.a
          href="/resume.pdf"
          download
          className="hidden md:inline-flex btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download Resume <span>→</span>
        </motion.a>
        <motion.button 
          onClick={() => setMobileOpen(!mobileOpen)} 
          className="md:hidden flex flex-col gap-1.5 flex-shrink-0 p-2 -mr-2 text-[var(--text)]"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial="closed"
            animate="open"
            exit="closed"
            variants={navVariants}
            className="md:hidden absolute left-0 right-0 top-full overflow-hidden bg-[var(--surface)] border-t border-[var(--border)] shadow-lg"
          >
            <div className="container-max py-6 space-y-3">
              {navItems.map(item => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  variants={itemVariants}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--accent)]/5 transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.a
                href="/resume.pdf"
                download
                variants={itemVariants}
                onClick={() => setMobileOpen(false)}
                className="block btn mt-4 text-center justify-center w-full"
              >
                Download Resume <span>→</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

// --- HERO COMPONENT ---
const Hero = ({ startReveal }) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '42%'])

  const staggerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.45,
        staggerChildren: 0.22
      }
    }
  }

  const childReveal = {
    hidden: { opacity: 0, y: 28, filter: 'blur(5px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section className="hero" id="hero" ref={containerRef}>
      <div className="hero-bg">
        <motion.img 
          src="/hero.jpg" 
          alt="Hero background" 
          className="hero-bg-img"
          style={{ y: backgroundY }}
          initial={{ scale: 1.32 }}
          animate={{ scale: 1.2 }}
          transition={{ duration: 14, ease: [0.25, 0.46, 0.45, 0.94] }}
          loading="eager"
        />
        <div className="hero-motion-layer pointer-events-none absolute inset-0" aria-hidden="true">
          <motion.div 
            className="hero-motion-orb" 
            animate={{ scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div 
            className="hero-swiss-grid" 
            animate={{ x: [0, -22] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div 
            className="hero-axis-line hero-axis-line-top" 
            animate={{ x: ['-6%', '12%'] }}
            transition={{ duration: 11, repeat: Infinity, repeatType: 'mirror', ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div 
            className="hero-axis-line hero-axis-line-bottom" 
            animate={{ x: ['8%', '-10%'] }}
            transition={{ duration: 13, repeat: Infinity, repeatType: 'mirror', ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="hero-overlay" />
      </div>

      <motion.div 
        className="hero-content"
        initial="hidden"
        animate={startReveal ? 'visible' : 'hidden'}
        variants={staggerVariants}
      >
        <div className="hero-left">
          <div className="hero-name-block">
            <motion.h1 className="hero-display-name" variants={childReveal}>
              Yashvardhan Khanna
            </motion.h1>
          </div>
          <div className="hero-text-main space-y-7">
            <motion.div className="hero-tagline-block" variants={childReveal}>
              <p className="hero-tagline font-semibold">
                Cloud Infrastructure & DevOps Engineer
              </p>
              <p className="hero-tagline-sub text-justify">
                Computer Science undergraduate specializing in Cloud Computing, building high-availability CI/CD pipelines, container orchestration, and serverless architectures with automated GitOps workflows.
              </p>
            </motion.div>
            <motion.a
              href="/resume.pdf"
              download
              className="btn btn-secondary hero-btn"
              variants={childReveal}
              whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.97 }}
            >
              Resume ↗
            </motion.a>
          </div>
        </div>
        <div className="hero-right">
          <motion.h2 className="hero-title font-semibold" variants={childReveal}>
            DevOps &<br />Cloud Architecture
          </motion.h2>
        </div>
      </motion.div>

      <motion.div 
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: startReveal ? 1 : 0 }}
        transition={{ delay: startReveal ? 2.1 : 0, duration: 1 }}
      >
        <motion.div 
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <div className="scroll-line" />
          <span>Scroll</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

// --- ABOUT ME COMPONENT ---
const About = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } }
  }

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
  }

  const bio = "I'm a B.Tech Computer Science undergraduate at SRM IST specializing in Cloud Computing, with a strong focus on building scalable infrastructure and automating deployments. I work at the intersection of systems architecture and modern DevOps, utilizing tools like Jenkins, Terraform, Docker, and AWS to build low-latency, resilient pipelines. I combine technical precision with design creativity, bringing MUN organizing experience, school leadership, and athletic agility into my approach to collaborative software engineering."

  const skills = [
    { label: 'AWS Cloud', icon: Cloud },
    { label: 'DevOps & IaC', icon: Cog },
    { label: 'CI/CD Automation', icon: Workflow },
    { label: 'Next.js', icon: Layers },
    { label: 'TypeScript', icon: FileCode2 },
    { label: 'Python & Java', icon: CodeXml },
    { label: 'Containers & K8s', icon: Package },
    { label: 'Relational DBs', icon: Database }
  ]

  return (
    <section id="about" className="py-[var(--section-gap)] bg-[var(--surface)] border-t border-[var(--border)]">
      <div className="container-max">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <motion.div variants={childVariants} className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-[var(--bg)]">
              <img 
                src="/about me.jpg" 
                alt="Yashvardhan Khanna" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -z-10 inset-0 bg-[var(--accent)] rounded-2xl -translate-x-4 -translate-y-4" />
          </motion.div>

          <div className="space-y-6">
            <motion.div variants={childVariants}>
              <div className="tag section-tag mb-4 before:hidden">
                <span className="text-[var(--accent)] font-semibold">About Me</span>
              </div>
              <TextReveal 
                as="h2" 
                text="Automating deployments and orchestrating scalable clouds"
                className="text-section"
                delayChildren={0.15}
                staggerChildren={0.07}
              />
            </motion.div>

            <TextReveal 
              as="p" 
              text={bio}
              className="text-body text-[var(--muted)] leading-relaxed text-justify"
              delayChildren={0.1}
              staggerChildren={0.04}
              duration={0.85}
              margin="-50px"
            />

            <motion.div variants={childVariants} className="pt-4">
              <TextReveal 
                as="h3" 
                text="Core Capabilities"
                className="text-small text-[var(--text)] mb-4"
                delayChildren={0.05}
                staggerChildren={0.09}
              />
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, idx) => {
                  const Icon = skill.icon
                  return (
                    <motion.div
                      key={skill.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.08, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)] bg-transparent px-3.5 py-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                    >
                      <Icon size={14} className="flex-shrink-0" />
                      <span>{skill.label}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// --- EXPERIENCE (FEATURED ENGINEERING TIMELINE) COMPONENT ---
const Experience = () => {
  const experiences = [
    {
      title: "Smart Serverless AI Music App",
      company: "Context Filtering & Recommendations",
      location: "AWS Infrastructure",
      period: "Next.js, SageMaker, Lambda, DynamoDB",
      logoType: "music",
      highlights: [
        "Owned end-to-end engineering of an AI-native SaaS application integrating web frontends with backend automated data pipelines using AWS Glue and PySpark.",
        "Deployed an Amazon SageMaker KNN machine learning model to serve personalized, real-time contextual recommendations, delivering a 20% discovery boost.",
        "Built a low-latency context filter leveraging DynamoDB TTL configurations to alter backend routing configurations automatically under fluctuating user environments."
      ]
    },
    {
      title: "Automated AI DevOps Pipeline",
      company: "High-Velocity CI/CD GitOps",
      location: "AWS EKS Cloud",
      period: "Jenkins, Terraform, Argo Rollouts",
      logoType: "devops",
      highlights: [
        "Designed and implemented a scalable, high-velocity infrastructure using Jenkins and GitOps workflows to automate deployments while guaranteeing 100% production uptime.",
        "Programmed automated validation stages utilizing custom Analysis Templates, dropping infrastructure rollback cycles to under 60s upon spotting faults.",
        "Integrated system metrics directly with Slack notifications using GitOps telemetry hooks, driving software sprint resolution speeds forward by 40%."
      ]
    },
    {
      title: "IoT Security: LoRa E2EE",
      company: "Lightweight Stream Cipher Protocol",
      location: "ESP32 Embedded System",
      period: "ChaCha20, Agile Product Development",
      logoType: "iot",
      highlights: [
        "Developed a 256-bit lightweight end-to-end encryption protocol for localized embedded endpoints, successfully protecting internal data transfers.",
        "Architected an asynchronous 96-bit Dynamic Nonce synchronization mechanism, saving memory and processing overhead by eliminating 20% packet bloat.",
        "Maintained development lifecycle using agile methodologies, tracking design requirements through sprints to ensure an 18% device energy efficiency boost."
      ]
    }
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
  }

  const cardVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  }

  // Beautiful SVG Logos mapped to type
  const renderLogo = (type, dark = false) => {
    const color = dark ? 'stroke-[#ffffff20]' : 'stroke-[var(--accent)]'
    if (type === 'music') {
      return (
        <svg className={`h-full w-full ${color}`} fill="none" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2Zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2ZM9 10l12-3" />
        </svg>
      )
    } else if (type === 'devops') {
      return (
        <svg className={`h-full w-full ${color}`} fill="none" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01" />
        </svg>
      )
    } else {
      return (
        <svg className={`h-full w-full ${color}`} fill="none" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  }

  return (
    <section id="experience" className="py-[var(--section-gap)] bg-gradient-to-t from-black via-[#314A48] to-[var(--surface)] border-t border-[var(--border)]">
      <div className="container-max">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <div className="tag section-tag justify-center mb-4">
            <span className="text-[var(--accent)] font-semibold">Engineering Journey</span>
          </div>
          <TextReveal 
            as="h2" 
            text="Core Engineering Projects"
            className="text-section mb-6 text-white"
            delayChildren={0.14}
            staggerChildren={0.08}
          />
          <TextReveal 
            as="p" 
            text="Deep technical focuses showcasing full-stack application logic, infrastructure as code deployment, and cryptography in embedded systems."
            className="text-body text-[rgba(255,255,255,0.7)] max-w-2xl mx-auto"
            delayChildren={0.2}
            staggerChildren={0.045}
          />
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="bento-card border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] transition-all duration-300 h-full relative">
                {/* Translucent background watermark */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="h-40 w-40 opacity-[0.05] grayscale">
                    {renderLogo(exp.logoType, true)}
                  </div>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-6">
                    <div className="mb-4 inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 px-3.5 py-3.5 backdrop-blur-sm h-12 w-12 text-[var(--accent)]">
                      {renderLogo(exp.logoType)}
                    </div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <TextReveal 
                          as="h3" 
                          text={exp.title}
                          className="text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors leading-tight"
                          delayChildren={0.02}
                          staggerChildren={0.045}
                          duration={0.7}
                        />
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-sm">
                          <span className="font-medium text-[var(--accent)]">{exp.company}</span>
                          <span className="text-xs text-[var(--muted)]">•</span>
                          <span className="text-[var(--muted)]">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)]">
                      <span className="text-xs font-medium text-[var(--muted)]">{exp.period}</span>
                    </div>
                  </div>

                  <div className="my-4 border-t border-[var(--border)]" />

                  <ul className="space-y-3 flex-1">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex gap-2.5 items-start">
                        <span className="text-[var(--accent)] font-bold mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
                        <TextReveal 
                          as="span" 
                          text={highlight}
                          className="text-sm text-[var(--muted)] leading-relaxed text-justify"
                          delayChildren={0.01}
                          staggerChildren={0.03}
                          duration={0.65}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-16 text-center"
        >
          <TextReveal 
            as="p" 
            text="Actively seeking cloud architecture, DevOps, and backend engineering opportunities."
            className="text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] font-medium"
            delayChildren={0.1}
            staggerChildren={0.05}
          />
        </motion.div>
      </div>
    </section>
  )
}

// --- PROJECTS (FEATURED GRID) COMPONENT ---
const Projects = () => {
  const projects = [
    {
      id: "1",
      name: "Smart Serverless AI Music App",
      description: "AI-native SaaS application integrating React frontend with serverless SageMaker KNN recommender model and AWS Glue data pipelines. Features context filter dynamically modifying routing configurations via DynamoDB TTL.",
      skills: ["Next.js", "SageMaker", "AWS Glue", "PySpark", "Lambda", "DynamoDB", "AudioContext"],
      github: "https://github.com/YashK3086"
    },
    {
      id: "2",
      name: "Automated AI DevOps GitOps Pipeline",
      description: "High-velocity automated pipeline containerizing software and orchestrating deployments on AWS EKS cluster. Managed via Jenkins, Terraform IaC, and progressive delivery rollback configurations via Argo Rollouts.",
      skills: ["AWS EKS", "Jenkins", "Terraform", "Argo Rollouts", "Docker", "GitOps", "Slack Telemetry"],
      github: "https://github.com/YashK3086"
    },
    {
      id: "3",
      name: "IoT Security: Stream Cipher for LoRa E2EE",
      description: "256-bit lightweight localized stream cipher security algorithm for ESP32 devices running on LoRa networks. Features custom 96-bit asynchronous dynamic nonce mapping to reduce processing and packet overhead.",
      skills: ["ESP32 Embedded", "ChaCha20 Cipher", "LoRa E2EE", "Agile Sprints", "Dynamic Nonce Synchronization"],
      github: "https://github.com/YashK3086"
    },
    {
      id: "4",
      name: "Corporate Customer Data Platform Warehouse",
      description: "BCNF-normalized relational database schema architected for retail warehousing pipelines. Implements automated validation checks, cursor routines, and transactional integrity triggers for data tracking.",
      skills: ["SQL Data Warehouse", "BCNF Normalization", "ETL Pipelines", "Database Triggers", "Transaction Validation"],
      github: "https://github.com/YashK3086"
    }
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
  }

  const cardReveal = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section id="projects" className="py-[var(--section-gap)] bg-[var(--bg)] border-t border-[var(--border)]" style={{ background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.05) 22%, var(--bg) 58%)' }}>
      <div className="container-max">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <div className="tag section-tag justify-center mb-4">
            <span className="text-[var(--accent)] font-semibold">Featured Work</span>
          </div>
          <TextReveal 
            as="h2" 
            text="Projects I'm Proud Of"
            className="text-section mb-6"
            delayChildren={0.14}
            staggerChildren={0.08}
          />
          <TextReveal 
            as="p" 
            text="A showcase of specialized applications demonstrating cloud infrastructure deployment, embedded cryptosystems, and relational data warehousing."
            className="text-body text-[var(--muted)] max-w-2xl mx-auto"
            delayChildren={0.18}
            staggerChildren={0.045}
          />
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {projects.map(proj => (
            <motion.div 
              key={proj.id}
              variants={cardReveal}
              whileHover={{ y: -4 }}
              className="group"
            >
              <a href={proj.github} target="_blank" rel="noopener noreferrer" className="block h-full">
                <div className="bento-card h-full flex flex-col border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] transition-all duration-300 p-8 min-h-[380px]">
                  <div className="mb-6 flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <TextReveal 
                          as="h3" 
                          text={proj.name}
                          className="text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors leading-tight"
                          delayChildren={0.03}
                          staggerChildren={0.04}
                          duration={0.7}
                        />
                      </div>
                      <div className="text-xl opacity-0 group-hover:opacity-100 transition-opacity mt-1 ml-2 flex-shrink-0 text-[var(--accent)]">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                    <TextReveal 
                      as="p" 
                      text={proj.description}
                      className="text-sm text-[var(--muted)] leading-relaxed text-justify"
                      delayChildren={0.05}
                      staggerChildren={0.03}
                      duration={0.7}
                    />
                  </div>
                  
                  <div className="space-y-4 pt-6 border-t border-[var(--border)] mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {proj.skills.slice(0, 4).map(skill => (
                        <span key={skill} className="tag tag--muted text-xs border border-[var(--border)] px-2 py-0.5 rounded-full bg-[var(--bg)]">
                          {skill}
                        </span>
                      ))}
                      {proj.skills.length > 4 && (
                        <span className="text-xs text-[var(--muted)] px-2 py-1">
                          +{proj.skills.length - 4} more
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-[var(--accent)] font-semibold text-sm group-hover:gap-2.5 transition-all">
                      <span>View Repository</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mt-16"
        >
          <motion.a 
            href="https://github.com/YashK3086" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View More on GitHub <span>→</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

// --- TECHNICAL SKILLS COMPONENT ---
const Skills = () => {
  const iconMap = {
    // Languages & Core
    "TypeScript": FileCode2,
    "Java": CodeXml,
    "Python": Rocket,
    "SQL": Database,
    "JavaScript": CodeXml,
    "OOP": Layers,
    // Frameworks & AI
    "React.js": Atom,
    "Next.js": Layers,
    "Node.js": Server,
    "MERN Stack": Component,
    "REST APIs": Workflow,
    "LLMs": BrainCircuit,
    // DevOps
    "AWS": Cloud,
    "Jenkins": Workflow,
    "Terraform": Cog,
    "Docker": Package,
    "GitOps": GitBranch,
    "Prometheus": Cog,
    "Grafana": Layers,
    "n8n Automation": Component
  }

  const skillGroups = [
    {
      title: "Languages & Core",
      skills: ["TypeScript", "Java", "Python", "SQL", "JavaScript", "OOP"],
      color: "from-blue-500 to-cyan-500",
      icon: CodeXml
    },
    {
      title: "Frameworks & AI-Native",
      skills: ["React.js", "Next.js", "Node.js", "MERN Stack", "REST APIs", "LLMs"],
      color: "from-purple-500 to-pink-500",
      icon: Atom
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "Jenkins", "Terraform", "Docker", "GitOps", "n8n Automation"],
      color: "from-orange-500 to-red-500",
      icon: Cloud
    }
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section id="skills" className="py-[var(--section-gap)] bg-[var(--surface)] border-t border-[var(--border)]">
      <div className="container-max">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <div className="tag section-tag justify-center mb-4">
            <span className="text-[var(--accent)] font-semibold">Technical Stack</span>
          </div>
          <TextReveal 
            as="h2" 
            text="Technologies I Work With"
            className="text-section mb-6"
            delayChildren={0.14}
            staggerChildren={0.07}
          />
          <TextReveal 
            as="p" 
            text="A comprehensive toolkit of languages, frameworks, and deployment engines specialized in cloud-native developer pipelines."
            className="text-body text-[var(--text)] opacity-75 max-w-2xl mx-auto"
            delayChildren={0.18}
            staggerChildren={0.05}
          />
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillGroups.map(group => (
            <motion.div key={group.title} variants={cardVariants} className="bento-card min-h-auto">
              <div className="mb-8">
                <div className="inline-flex items-center gap-3 mb-4">
                  {(() => {
                    const GroupIcon = group.icon
                    return (
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                        <GroupIcon size={20} strokeWidth={2.1} className="text-white" />
                      </div>
                    )
                  })()}
                </div>
                <TextReveal 
                  as="h3" 
                  text={group.title}
                  className="text-lg font-semibold text-[var(--text)]"
                  delayChildren={0.02}
                  staggerChildren={0.06}
                  duration={0.75}
                />
              </div>

              <div className="space-y-3">
                {group.skills.map((skill, sIdx) => {
                  const SkillIcon = iconMap[skill] || CodeXml
                  return (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: sIdx * 0.08, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 group/item"
                    >
                      <SkillIcon size={16} strokeWidth={1.8} className="text-[var(--accent)] group-hover/item:scale-110 transition-transform" />
                      <span className="text-sm opacity-90">{skill}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// --- CONTACT COMPONENT ---
const Contact = () => {
  const socials = [
    { name: 'GitHub', url: 'https://github.com/YashK3086', icon: Github },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/yashvardhan-khanna-985b51353/', icon: Linkedin },
    { name: 'Credly badges', url: 'https://www.credly.com/users/yashvardhan-khanna.1cd7d08c/badges/credly', icon: Award },
    { name: 'Email', url: 'mailto:yashvardhankhanna360@gmail.com', icon: Mail }
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  }

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section id="contact" className="py-[var(--section-gap)] bg-[var(--bg)] border-t border-[var(--border)]">
      <div className="container-max">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="max-w-3xl mx-auto"
        >
          <motion.div variants={childVariants} className="mb-16 text-center">
            <div className="tag section-tag justify-center mb-4">
              <span className="text-[var(--accent)] font-semibold">Get In Touch</span>
            </div>
            <TextReveal 
              as="h2" 
              text="Let's Create Something Amazing Together"
              className="text-section mb-6"
              delayChildren={0.15}
              staggerChildren={0.07}
            />
            <TextReveal 
              as="p" 
              text="I'm always interested in hearing about new cloud automation, devops roles, or system architect design opportunities. Let's connect!"
              className="text-body text-[var(--muted)] mb-8 text-justify"
              delayChildren={0.2}
              staggerChildren={0.045}
            />
          </motion.div>

          <motion.div variants={childVariants} className="bg-[var(--surface)] rounded-2xl p-12 text-center mb-12 border border-[var(--border)]">
            <TextReveal 
              as="h3" 
              text="Ready to build together?"
              className="text-2xl font-semibold text-[var(--text)] mb-4"
              delayChildren={0.05}
              staggerChildren={0.08}
            />
            <TextReveal 
              as="p" 
              text="Drop me an email and I'll get back to you as soon as possible."
              className="text-[var(--muted)] mb-8"
              delayChildren={0.1}
              staggerChildren={0.05}
            />
            <motion.a 
              href="mailto:yashvardhankhanna360@gmail.com" 
              className="btn inline-flex"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Me an Email <span>→</span>
            </motion.a>
          </motion.div>

          <motion.div variants={childVariants}>
            <TextReveal 
              as="h3" 
              text="Or connect with me on social media"
              className="text-center text-sm font-semibold text-[var(--muted)] mb-6"
              delayChildren={0.05}
              staggerChildren={0.07}
            />
            <div className="flex flex-wrap justify-center gap-4">
              {socials.map((social, idx) => {
                const SocialIcon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="w-14 h-14 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all flex items-center justify-center text-[var(--text)] hover:shadow-md"
                    title={social.name}
                  >
                    <SocialIcon size={22} />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// --- MAIN APPLICATION ENTRY ---
const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1800)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence mode="wait">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)] selection:text-white overflow-x-hidden">
        <LenisScroll />
        <CustomCursor />
        <ScrollProgress />
        
        <AnimatePresence mode="wait">
          {loading && <LoadingScreen key="loading" />}
        </AnimatePresence>

        <Navbar />
        
        <main className="pt-16 md:pt-20">
          <Hero startReveal={!loading} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </AnimatePresence>
  )
}

export default App
