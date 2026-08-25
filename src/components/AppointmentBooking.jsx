import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, User, ChevronDown, CircleCheck, Stethoscope } from 'lucide-react'

const departments = [
  'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics',
  'Emergency', 'Radiology', 'Ophthalmology', 'Pulmonology',
  'Oncology', 'Internal Medicine',
]

const doctorsByDept = {
  Cardiology: ['Dr. Sarah Chen', 'Dr. James Mitchell'],
  Neurology: ['Dr. James Mitchell', 'Dr. Leila Nazari'],
  Pediatrics: ['Dr. Priya Sharma'],
  Orthopedics: ['Dr. Robert Park'],
  Emergency: ['Dr. Ethan Brooks'],
  Radiology: ['Dr. Amira Hassan'],
  Ophthalmology: ['Dr. Marcus Webb'],
  Pulmonology: ['Dr. Leila Nazari'],
  Oncology: ['Dr. Leila Nazari', 'Dr. Sarah Chen'],
  'Internal Medicine': ['Dr. Priya Sharma', 'Dr. Marcus Webb'],
}

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
]

function CustomSelect({ label, icon: Icon, value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState({})
  const triggerRef = useRef(null)

  // Recalculate position whenever the dropdown opens
  useEffect(() => {
    if (open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setMenuStyle({
        position: 'fixed',
        top: rect.bottom + 6,
        left: rect.left,
        width: rect.width,
        zIndex: 99999,
      })
    }
  }, [open])

  // Close when clicking outside
  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e) => {
      if (triggerRef.current && !triggerRef.current.closest('[data-select-root]')?.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const menu = open ? (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
        animate={{ opacity: 1, y: 0, scaleY: 1 }}
        exit={{ opacity: 0, y: -6, scaleY: 0.95 }}
        style={{
          ...menuStyle,
          background: '#0f172a',
          border: '1px solid rgba(56,189,248,0.18)',
          borderRadius: '0.75rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
          transformOrigin: 'top',
          overflow: 'hidden',
        }}
      >
        <div className="max-h-52 overflow-y-auto py-1">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault()
                onChange(opt)
                setOpen(false)
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: '0.625rem 1rem',
                textAlign: 'left',
                fontSize: '0.875rem',
                cursor: 'pointer',
                background: value === opt ? 'rgba(56,189,248,0.08)' : 'transparent',
                color: value === opt ? '#38bdf8' : '#cbd5e1',
                border: 'none',
                outline: 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => { if (value !== opt) e.currentTarget.style.background = 'rgba(56,189,248,0.06)' }}
              onMouseLeave={(e) => { if (value !== opt) e.currentTarget.style.background = 'transparent' }}
            >
              {opt}
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  ) : null

  return (
    <div data-select-root="true" style={{ position: 'relative' }}>
      <label className="block text-sm font-medium text-slate-300 mb-2">
        <span className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-cyan-400" />
          {label}
        </span>
      </label>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full glass neon-border rounded-xl px-4 py-3 text-left flex items-center justify-between text-sm transition-all hover:border-cyan-400/40"
      >
        <span className={value ? 'text-white' : 'text-slate-500'}>{value || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {typeof document !== 'undefined' && createPortal(menu, document.body)}
    </div>
  )
}

export default function AppointmentBooking() {
  const [form, setForm] = useState({
    department: '',
    doctor: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const availableDoctors = form.department ? (doctorsByDept[form.department] || []) : []

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setForm({ department: '', doctor: '', date: '', time: '', name: '', phone: '', notes: '' })
  }

  return (
    <section id="appointments" className="relative py-24 section-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold text-cyan-400 tracking-widest uppercase mb-3 block">
            Scheduling Made Simple
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Book an{' '}
            <span className="gradient-text">Appointment</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Schedule your visit with our specialists in minutes. Quick, easy, and confirmation sent instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-strong rounded-3xl overflow-hidden"
          style={{ border: '1px solid rgba(34,211,238,0.12)' }}
        >
          {/* Form header strip */}
          <div
            className="px-8 py-5 flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg, rgba(34,211,238,0.08), rgba(96,165,250,0.06))' }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">New Appointment Request</h3>
              <p className="text-xs text-slate-400">All fields marked are required</p>
            </div>
          </div>

          <div className="p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center text-center py-12 gap-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center"
                    style={{ boxShadow: '0 0 40px rgba(52,211,153,0.4)' }}
                  >
                    <CircleCheck className="w-10 h-10 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Appointment Confirmed!</h3>
                    <p className="text-slate-400 mb-2">
                      Your appointment with <strong className="text-cyan-400">{form.doctor}</strong> for{' '}
                      <strong className="text-cyan-400">{form.department}</strong> has been scheduled.
                    </p>
                    <p className="text-slate-400">
                      📅 {form.date} at {form.time}
                    </p>
                  </div>
                  <p className="text-sm text-slate-500">A confirmation has been sent to your registered contact.</p>
                  <button onClick={handleReset} className="btn-outline">
                    Book Another Appointment
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {/* Department */}
                  <CustomSelect
                    label="Department"
                    icon={Stethoscope}
                    value={form.department}
                    onChange={(v) => setForm({ ...form, department: v, doctor: '' })}
                    options={departments}
                    placeholder="Select department"
                  />

                  {/* Doctor */}
                  <CustomSelect
                    label="Doctor"
                    icon={User}
                    value={form.doctor}
                    onChange={(v) => setForm({ ...form, doctor: v })}
                    options={availableDoctors.length ? availableDoctors : ['Select department first']}
                    placeholder="Select doctor"
                  />

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-cyan-400" />
                        Preferred Date
                      </span>
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full glass neon-border rounded-xl px-4 py-3 text-sm text-white bg-transparent outline-none focus:border-cyan-400/60 transition-all"
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>

                  {/* Time */}
                  <CustomSelect
                    label="Time Slot"
                    icon={Clock}
                    value={form.time}
                    onChange={(v) => setForm({ ...form, time: v })}
                    options={timeSlots}
                    placeholder="Select time slot"
                  />

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4 text-cyan-400" />
                        Full Name
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full glass neon-border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 bg-transparent outline-none focus:border-cyan-400/60 transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 text-cyan-400 text-xs font-bold flex items-center justify-center">📱</span>
                        Phone Number
                      </span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full glass neon-border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 bg-transparent outline-none focus:border-cyan-400/60 transition-all"
                    />
                  </div>

                  {/* Notes */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Additional Notes <span className="text-slate-500">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe your symptoms or any special requirements..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full glass neon-border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 bg-transparent outline-none focus:border-cyan-400/60 transition-all resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="md:col-span-2">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={loading}
                      className="w-full btn-primary py-4 text-base relative overflow-hidden"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-3">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full block"
                          />
                          Scheduling your appointment...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <Calendar className="w-5 h-5" />
                          Confirm Appointment
                        </span>
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
