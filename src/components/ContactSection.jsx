import { motion } from 'framer-motion'
import {
  MapPin, Phone, Clock, CircleAlert, ArrowRight,
  Heart, Mail, Globe, Share2, Rss, Users
} from 'lucide-react'

export default function ContactSection() {
  const handleSchedule = () => {
    document.querySelector('#appointments')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Hospital Hero Background */}
      <div className="relative min-h-screen flex flex-col">
        {/* Background layers */}
        <div className="absolute inset-0">
          {/* Deep gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #020817 0%, #051229 30%, #0a1628 60%, #020817 100%)',
            }}
          />
          {/* Cyan radial glow */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, rgba(34,211,238,0.15) 0%, transparent 60%)',
            }}
          />
          {/* Blue accent */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1/2"
            style={{
              background: 'linear-gradient(to top, rgba(96,165,250,0.08), transparent)',
            }}
          />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(34,211,238,0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34,211,238,0.15) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Top border glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #22d3ee, #60a5fa, transparent)' }}
        />

        <div className="relative z-10 flex-1 flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24">
          {/* Hero heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass-strong rounded-full px-5 py-2 mb-6"
              style={{ border: '1px solid rgba(34,211,238,0.2)' }}
            >
              <Heart className="w-4 h-4 text-cyan-400" fill="#22d3ee" />
              <span className="text-sm font-semibold text-cyan-400">MediCare Hospital</span>
              <Heart className="w-4 h-4 text-cyan-400" fill="#22d3ee" />
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Compassionate Care.
              <br />
              <span className="gradient-text text-glow">Advanced Treatment.</span>
              <br />
              Better Outcomes.
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Where cutting-edge medical technology meets the human touch — because every patient deserves nothing less than excellence.
            </p>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSchedule}
              className="btn-primary mt-8 text-base px-8 py-4 inline-flex items-center gap-2 text-lg"
              style={{ boxShadow: '0 0 40px rgba(34,211,238,0.25)' }}
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Info cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {[
              {
                icon: MapPin,
                title: 'Our Location',
                lines: ['1247 Medical Center Drive', 'Suite 100, Downtown', 'New York, NY 10001'],
                color: '#22d3ee',
              },
              {
                icon: Phone,
                title: 'Contact Us',
                lines: ['Main: +1 (800) 555-0199', 'Fax: +1 (800) 555-0200', 'Email: care@medicare.com'],
                color: '#60a5fa',
              },
              {
                icon: CircleAlert,
                title: 'Emergency Line',
                lines: ['24/7 Emergency: 911', 'Hotline: +1 (800) 555-0911', 'Trauma Center: Available'],
                color: '#f87171',
                urgent: true,
              },
              {
                icon: Clock,
                title: 'Working Hours',
                lines: ['Mon–Fri: 8:00 AM – 8:00 PM', 'Saturday: 9:00 AM – 5:00 PM', 'Emergency: 24 / 7 / 365'],
                color: '#34d399',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass-strong rounded-2xl p-6 card-hover"
                style={{
                  border: `1px solid ${card.color}22`,
                  boxShadow: card.urgent ? `0 0 30px ${card.color}15` : 'none',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${card.color}18`, border: `1px solid ${card.color}33` }}
                >
                  <card.icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
                <h3 className="font-bold text-white mb-3">{card.title}</h3>
                <div className="space-y-1">
                  {card.lines.map((line, j) => (
                    <p key={j} className={`text-sm ${j === 0 && card.urgent ? 'font-bold' : ''}`}
                      style={{ color: j === 0 && card.urgent ? card.color : 'rgba(148,163,184,0.8)' }}>
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* App Download + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 mb-16"
            style={{ border: '1px solid rgba(34,211,238,0.12)' }}
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Take MediCare Everywhere</h3>
              <p className="text-slate-400 max-w-md">
                Manage appointments, view health records, and connect with doctors from your smartphone. Available on iOS and Android.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              {/* App Store button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(34,211,238,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 glass rounded-2xl px-5 py-3.5"
                style={{ border: '1px solid rgba(34,211,238,0.25)' }}
              >
                <div className="text-2xl">🍎</div>
                <div className="text-left">
                  <p className="text-xs text-slate-400">Download on the</p>
                  <p className="text-sm font-bold text-white">App Store</p>
                </div>
              </motion.button>
              {/* Google Play button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(96,165,250,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 glass rounded-2xl px-5 py-3.5"
                style={{ border: '1px solid rgba(96,165,250,0.25)' }}
              >
                <div className="text-2xl">▶️</div>
                <div className="text-left">
                  <p className="text-xs text-slate-400">Get it on</p>
                  <p className="text-sm font-bold text-white">Google Play</p>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/5 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" fill="white" />
                </div>
                <span className="font-bold gradient-text">MediCare</span>
              </div>

              <p className="text-xs text-slate-600 text-center">
                © 2024 MediCare Hospital Management System. All rights reserved. |{' '}
                <span className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</span> |{' '}
                <span className="hover:text-cyan-400 cursor-pointer transition-colors">Terms of Service</span>
              </p>

              <div className="flex items-center gap-3">
                {[
                  { icon: Globe, label: 'Web' },
                  { icon: Share2, label: 'Share' },
                  { icon: Rss, label: 'RSS' },
                  { icon: Users, label: 'Community' },
                ].map(({ icon: Icon, label }) => (
                  <motion.button
                    key={label}
                    whileHover={{ scale: 1.2, color: '#22d3ee' }}
                    className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-cyan-400 transition-colors border border-white/5 hover:border-cyan-400/20"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
