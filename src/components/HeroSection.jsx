import { motion } from 'framer-motion'
import { Activity, Droplets, TrendingUp, ArrowRight, Play } from 'lucide-react'
import HeroModel from './HeroModel'

const stats = [
  { icon: Activity, label: 'Heart Rate', value: '72 bpm', color: '#22d3ee', status: 'Normal' },
  { icon: Droplets, label: 'SpO₂', value: '98%', color: '#60a5fa', status: 'Excellent' },
  { icon: TrendingUp, label: 'Recovery', value: '94%', color: '#a78bfa', status: 'On Track' },
]

export default function HeroSection() {
  const handleBookAppointment = () => {
    document.querySelector('#appointments')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden hero-gradient pt-20">
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #22d3ee, transparent)' }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #60a5fa, transparent)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass neon-border rounded-full px-4 py-2 w-fit"
            >
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-cyan-400 tracking-widest uppercase">
                AI-Powered Healthcare
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white"
            >
              Your Health,
              <br />
              <span className="gradient-text text-glow">Our Priority.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-400 max-w-xl leading-relaxed"
            >
              Experience next-generation healthcare with AI-assisted diagnosis, seamless appointment booking, and compassionate care — all in one intelligent platform.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBookAppointment}
                className="btn-primary flex items-center gap-2 text-base px-7 py-3.5"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline flex items-center gap-2 text-base"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              {[
                { value: '50K+', label: 'Patients Served' },
                { value: '200+', label: 'Specialists' },
                { value: '98%', label: 'Satisfaction Rate' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-bold gradient-text">{stat.value}</span>
                  <span className="text-xs text-slate-500">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D Model + Floating Cards */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* 3D Canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="w-full h-[520px]"
            >
              <HeroModel />
            </motion.div>

            {/* Floating Stat Cards */}
            {stats.map((stat, i) => {
              const positions = [
                'top-8 right-0',
                'top-1/2 -right-6 -translate-y-1/2',
                'bottom-8 right-8',
              ]
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
                  className={`absolute ${positions[i]} glass-strong neon-border rounded-2xl px-4 py-3 min-w-[140px] animate-float card-hover`}
                  style={{
                    animationDelay: `${i * 0.8}s`,
                    borderColor: `${stat.color}33`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                    <span className="text-xs text-slate-400">{stat.label}</span>
                  </div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: stat.color }} />
                    <span className="text-xs" style={{ color: stat.color }}>{stat.status}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-cyan-400/50 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  )
}
