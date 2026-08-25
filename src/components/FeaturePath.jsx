import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaceGrinning, Heart, ChartBar, ShieldCheck, Star,
  ChevronLeft, ChevronRight
} from 'lucide-react'

const steps = [
  {
    icon: FaceGrinning,
    title: 'Better Patient Experiences',
    description: 'Personalized care journeys with AI-driven insights that anticipate needs before they arise.',
    color: '#22d3ee',
  },
  {
    icon: Heart,
    title: 'Stronger Caregiver Satisfaction',
    description: 'Intuitive tools that reduce administrative burden so clinicians can focus on what matters — healing.',
    color: '#f472b6',
  },
  {
    icon: ChartBar,
    title: 'More Scalable Operations',
    description: 'From single clinics to multi-campus systems — our platform grows with your organization seamlessly.',
    color: '#a78bfa',
  },
  {
    icon: ShieldCheck,
    title: 'Improved Compliance Readiness',
    description: 'Built-in HIPAA compliance, audit trails, and automated reporting keep you audit-ready always.',
    color: '#34d399',
  },
  {
    icon: Star,
    title: 'Higher Quality Care Outcomes',
    description: 'Data-driven protocols and outcome tracking help deliver measurably better patient results.',
    color: '#fbbf24',
  },
]

function StepCard({ step, index, isActive }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-20% 0px -20% 0px' })

  return (
    <motion.div
      ref={ref}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="scroll-snap-start flex-shrink-0 w-72 sm:w-80 flex flex-col items-center"
    >
      {/* Connector line (except last) */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute top-1/2 left-full w-16 h-px"
          style={{ background: `linear-gradient(to right, ${step.color}88, transparent)` }}
        />
      )}

      {/* Icon circle */}
      <motion.div
        animate={inView
          ? { boxShadow: `0 0 30px ${step.color}55, 0 0 60px ${step.color}22`, scale: 1 }
          : { boxShadow: 'none', scale: 0.85 }
        }
        transition={{ duration: 0.5 }}
        className="relative w-20 h-20 rounded-full flex items-center justify-center mb-6"
        style={{
          background: `radial-gradient(circle, ${step.color}22, ${step.color}08)`,
          border: `2px solid ${step.color}44`,
        }}
      >
        <step.icon className="w-9 h-9" style={{ color: step.color }} />
        {/* Pulse ring */}
        <motion.div
          animate={inView ? { scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: step.color }}
        />
        {/* Step number */}
        <div
          className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}88)` }}
        >
          {index + 1}
        </div>
      </motion.div>

      {/* Card */}
      <motion.div
        animate={inView
          ? { borderColor: `${step.color}33` }
          : { borderColor: 'rgba(255,255,255,0.05)' }
        }
        className="glass rounded-2xl p-6 text-center card-hover"
        style={{ border: '1px solid rgba(255,255,255,0.05)' }}
      >
        <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
      </motion.div>
    </motion.div>
  )
}

export default function FeaturePath() {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.addEventListener('scroll', checkScroll)
    return () => el?.removeEventListener('scroll', checkScroll)
  }, [])

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' })
  }

  // Mouse wheel horizontal scroll
  useEffect(() => {
    const el = scrollRef.current
    const handleWheel = (e) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
        e.preventDefault()
        el.scrollBy({ left: e.deltaY * 1.5, behavior: 'auto' })
      }
    }
    el?.addEventListener('wheel', handleWheel, { passive: false })
    return () => el?.removeEventListener('wheel', handleWheel)
  }, [])

  return (
    <section className="relative py-24 section-gradient overflow-hidden">
      {/* Background path SVG */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            d="M 0 350 Q 200 200 400 250 Q 600 300 800 150 Q 1000 50 1200 100"
            stroke="url(#pathGradient)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="8 4"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold text-cyan-400 tracking-widest uppercase mb-3">
            The MediCare Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Transforming Healthcare,{' '}
            <span className="gradient-text">Step by Step</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base">
            A seamless path from patient engagement to clinical excellence — powered by intelligence and compassion.
          </p>
        </motion.div>

        {/* Scroll Controls */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
            className="w-10 h-10 rounded-full glass neon-border flex items-center justify-center text-cyan-400 disabled:opacity-30 hover:bg-cyan-400/10 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
            className="w-10 h-10 rounded-full glass neon-border flex items-center justify-center text-cyan-400 disabled:opacity-30 hover:bg-cyan-400/10 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Horizontal scroll track */}
        <div
          ref={scrollRef}
          className="horizontal-scroll-container flex gap-6 pb-6 pt-4 px-2"
        >
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center">
              <StepCard step={step} index={index} />
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-6 h-px z-10 ml-0"
                  style={{
                    background: `linear-gradient(to right, ${step.color}66, ${steps[index + 1].color}66)`,
                    width: '24px',
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full transition-all"
              style={{ background: step.color, opacity: 0.5 }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
