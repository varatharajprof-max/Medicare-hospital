import { motion } from 'framer-motion'
import { Shield, Lock, Users, Award, CheckCircle, Handshake } from 'lucide-react'

const badges = [
  {
    icon: Shield,
    label: 'HIPAA Compliant',
    description: 'Fully compliant with healthcare privacy regulations',
    color: '#22d3ee',
  },
  {
    icon: Lock,
    label: 'Bank-Grade Secure',
    description: 'AES-256 encryption for all patient data',
    color: '#60a5fa',
  },
  {
    icon: Users,
    label: 'Patient-Centric',
    description: 'Designed with patient outcomes as the priority',
    color: '#f472b6',
  },
  {
    icon: Handshake,
    label: 'Trusted Partner',
    description: 'Partnered with 500+ hospitals worldwide',
    color: '#34d399',
  },
  {
    icon: Award,
    label: 'Proven Expertise',
    description: 'Recognized by leading healthcare associations',
    color: '#fbbf24',
  },
  {
    icon: CheckCircle,
    label: 'Certified Quality',
    description: 'ISO 27001 & SOC 2 Type II certified',
    color: '#a78bfa',
  },
]

const stats = [
  { value: '500+', label: 'Hospital Partners' },
  { value: '2M+', label: 'Patients Served' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '50+', label: 'Countries' },
]

export default function TrustSection() {
  return (
    <section className="relative py-24 section-gradient overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #22d3ee, transparent)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-cyan-400 tracking-widest uppercase mb-3 block">
            Why Trust MediCare
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Built on{' '}
            <span className="gradient-text">Trust & Technology</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Every layer of MediCare is engineered for security, compliance, and exceptional patient outcomes.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-strong rounded-2xl p-6 mb-12 grid grid-cols-2 md:grid-cols-4 gap-6"
          style={{ border: '1px solid rgba(34,211,238,0.12)' }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <div className="text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Badge Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-5 text-center card-hover group flex flex-col items-center"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-300"
                style={{
                  background: `${badge.color}18`,
                  border: `1px solid ${badge.color}33`,
                }}
              >
                <badge.icon className="w-6 h-6" style={{ color: badge.color }} />
              </motion.div>
              <h3 className="text-xs font-bold text-white mb-1.5 leading-tight">{badge.label}</h3>
              <p className="text-xs text-slate-500 leading-relaxed hidden sm:block">{badge.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Scrolling trust logos bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-slate-600 uppercase tracking-widest mb-6">Trusted by Leading Institutions</p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              'Johns Hopkins', 'Mayo Clinic', 'Cleveland Clinic',
              'Mass General', 'UCSF Medical', 'NYU Langone',
            ].map((name) => (
              <span
                key={name}
                className="glass rounded-lg px-4 py-2 text-xs text-slate-500 border border-white/5 hover:border-cyan-400/20 hover:text-slate-300 transition-all cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
