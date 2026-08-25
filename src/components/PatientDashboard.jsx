import { motion } from 'framer-motion'
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { Activity, Calendar, Pill, Target, TrendingUp, Heart, Bell } from 'lucide-react'

const heartRateData = [
  { time: '6AM', bpm: 68 },
  { time: '9AM', bpm: 82 },
  { time: '12PM', bpm: 75 },
  { time: '3PM', bpm: 79 },
  { time: '6PM', bpm: 88 },
  { time: '9PM', bpm: 71 },
  { time: '12AM', bpm: 64 },
]

const activityData = [
  { day: 'Mon', steps: 8200 },
  { day: 'Tue', steps: 6800 },
  { day: 'Wed', steps: 10500 },
  { day: 'Thu', steps: 7200 },
  { day: 'Fri', steps: 9800 },
  { day: 'Sat', steps: 11200 },
  { day: 'Sun', steps: 5600 },
]

const medicationData = [
  { month: 'Jan', adherence: 88 },
  { month: 'Feb', adherence: 92 },
  { month: 'Mar', adherence: 85 },
  { month: 'Apr', adherence: 94 },
  { month: 'May', adherence: 91 },
  { month: 'Jun', adherence: 96 },
]

const appointments = [
  { doctor: 'Dr. Sarah Chen', dept: 'Cardiology', time: 'Tomorrow, 10:00 AM', color: '#22d3ee' },
  { doctor: 'Dr. Priya Sharma', dept: 'Pediatrics', time: 'Aug 28, 2:30 PM', color: '#f472b6' },
  { doctor: 'Dr. Robert Park', dept: 'Orthopedics', time: 'Sep 2, 11:00 AM', color: '#34d399' },
]

function MetricCard({ icon: Icon, label, value, subtext, color, progress }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass rounded-2xl p-4 card-hover"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: `${color}18`, border: `1px solid ${color}33` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {progress !== undefined && (
          <span className="text-sm font-bold" style={{ color }}>{progress}%</span>
        )}
      </div>
      <div className="text-xl font-bold text-white mb-0.5">{value}</div>
      <div className="text-xs text-slate-400 mb-3">{label}</div>
      {progress !== undefined && (
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${progress}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(to right, ${color}, ${color}88)` }}
          />
        </div>
      )}
      {subtext && <p className="text-xs text-slate-500 mt-1">{subtext}</p>}
    </motion.div>
  )
}

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-xl px-3 py-2" style={{ border: '1px solid rgba(34,211,238,0.2)' }}>
        <p className="text-xs text-slate-400 mb-1">{label}</p>
        <p className="text-sm font-bold text-cyan-400">{payload[0].value}{unit}</p>
      </div>
    )
  }
  return null
}

export default function PatientDashboard() {
  return (
    <section className="relative py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-cyan-400 tracking-widest uppercase mb-3 block">
            Your Health, Visualized
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Patient{' '}
            <span className="gradient-text">Dashboard</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A real-time health overview — monitor vitals, track medications, and manage appointments in one place.
          </p>
        </motion.div>

        {/* Dashboard Panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-strong rounded-3xl overflow-hidden"
          style={{ border: '1px solid rgba(34,211,238,0.1)' }}
        >
          {/* Dashboard header */}
          <div
            className="px-6 py-4 flex items-center justify-between"
            style={{ background: 'linear-gradient(135deg, rgba(34,211,238,0.06), rgba(96,165,250,0.04))' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" fill="white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Alex Johnson's Health Hub</p>
                <p className="text-xs text-slate-400">Patient ID: MHC-2024-00142</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-emerald-400">Live</span>
              <button className="ml-3 glass rounded-lg p-1.5 text-slate-400 hover:text-white transition-colors">
                <Bell className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <MetricCard icon={Activity} label="Heart Rate" value="72 bpm" color="#22d3ee" />
                <MetricCard icon={TrendingUp} label="Blood Pressure" value="118/76" color="#60a5fa" />
                <MetricCard icon={Pill} label="Medication" value="96%" subtext="Adherence" color="#34d399" progress={96} />
                <MetricCard icon={Target} label="Activity Goal" value="8.2K" subtext="Steps today" color="#a78bfa" progress={82} />
              </div>

              {/* Heart Rate Chart */}
              <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    Heart Rate — Today
                  </h4>
                  <span className="text-xs text-slate-500 glass rounded-full px-2 py-1">BPM</span>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={heartRateData}>
                    <defs>
                      <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[55, 100]} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip unit=" bpm" />} />
                    <Area type="monotone" dataKey="bpm" stroke="#22d3ee" strokeWidth={2} fill="url(#hrGrad)" dot={false} activeDot={{ r: 5, fill: '#22d3ee' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Activity + Medication row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                  <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-400" />
                    Weekly Steps
                  </h4>
                  <ResponsiveContainer width="100%" height={130}>
                    <BarChart data={activityData}>
                      <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip unit=" steps" />} />
                      <Bar dataKey="steps" radius={[4, 4, 0, 0]}>
                        {activityData.map((_, i) => (
                          <rect key={i} fill={`rgba(167,139,250,${0.4 + i * 0.08})`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                  <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <Pill className="w-4 h-4 text-emerald-400" />
                    Med Adherence (6mo)
                  </h4>
                  <ResponsiveContainer width="100%" height={130}>
                    <LineChart data={medicationData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip unit="%" />} />
                      <Line type="monotone" dataKey="adherence" stroke="#34d399" strokeWidth={2} dot={{ r: 3, fill: '#34d399' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Right Column: Upcoming Appointments */}
            <div className="space-y-4">
              <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  Upcoming Appointments
                </h4>
                <div className="space-y-3">
                  {appointments.map((appt, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="glass rounded-xl p-3 relative overflow-hidden"
                      style={{ border: `1px solid ${appt.color}22` }}
                    >
                      <div
                        className="absolute left-0 top-0 bottom-0 w-0.5"
                        style={{ background: appt.color }}
                      />
                      <p className="text-xs font-bold text-white pl-2">{appt.doctor}</p>
                      <p className="text-xs pl-2" style={{ color: appt.color }}>{appt.dept}</p>
                      <p className="text-xs text-slate-500 pl-2 mt-1">{appt.time}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Health score */}
              <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                <h4 className="text-sm font-bold text-white mb-4">Health Score</h4>
                <div className="flex items-center justify-center mb-3">
                  <div className="relative w-24 h-24">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                      <motion.circle
                        cx="50" cy="50" r="40" fill="none"
                        stroke="url(#scoreGrad)" strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="251.2"
                        initial={{ strokeDashoffset: 251.2 }}
                        whileInView={{ strokeDashoffset: 251.2 * (1 - 0.87) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="100%" stopColor="#60a5fa" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-extrabold text-white">87</span>
                      <span className="text-xs text-slate-400">/ 100</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-center text-emerald-400 font-medium">Excellent Health</p>
                <div className="mt-3 space-y-2">
                  {[
                    { label: 'Vitals', v: 92, color: '#22d3ee' },
                    { label: 'Activity', v: 82, color: '#a78bfa' },
                    { label: 'Sleep', v: 78, color: '#60a5fa' },
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 w-14">{item.label}</span>
                      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.v}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ background: item.color }}
                        />
                      </div>
                      <span className="text-xs font-bold" style={{ color: item.color }}>{item.v}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
