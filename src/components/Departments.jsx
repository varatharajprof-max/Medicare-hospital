import { motion } from 'framer-motion'
import {
  Heart, Brain, Baby, Bone, Zap, Scan,
  Eye, Wind, Pill, Stethoscope, FlaskConical, Microscope
} from 'lucide-react'

const departments = [
  {
    icon: Heart,
    name: 'Cardiology',
    description: 'Advanced heart care with cutting-edge diagnostics, interventional procedures, and cardiac rehabilitation.',
    color: '#f87171',
    count: '12 Specialists',
  },
  {
    icon: Brain,
    name: 'Neurology',
    description: 'Comprehensive brain and nervous system care, from stroke management to complex neurodegenerative disorders.',
    color: '#a78bfa',
    count: '8 Specialists',
  },
  {
    icon: Baby,
    name: 'Pediatrics',
    description: 'Compassionate healthcare for children from birth through adolescence, preventive care and development.',
    color: '#f472b6',
    count: '15 Specialists',
  },
  {
    icon: Bone,
    name: 'Orthopedics',
    description: 'Complete musculoskeletal care including joint replacement, sports medicine, and spine surgery.',
    color: '#34d399',
    count: '10 Specialists',
  },
  {
    icon: Zap,
    name: 'Emergency',
    description: '24/7 emergency care with rapid response teams, trauma bays, and life-saving interventions.',
    color: '#fbbf24',
    count: '20+ Staff',
  },
  {
    icon: Scan,
    name: 'Radiology',
    description: 'State-of-the-art imaging including MRI, CT, PET scans, and AI-powered diagnostic analysis.',
    color: '#22d3ee',
    count: '6 Specialists',
  },
  {
    icon: Eye,
    name: 'Ophthalmology',
    description: 'Comprehensive eye care from routine exams to advanced retinal surgery and vision correction.',
    color: '#60a5fa',
    count: '7 Specialists',
  },
  {
    icon: Wind,
    name: 'Pulmonology',
    description: 'Expert respiratory care for asthma, COPD, sleep disorders, and lung disease management.',
    color: '#2dd4bf',
    count: '5 Specialists',
  },
  {
    icon: Pill,
    name: 'Oncology',
    description: 'Multidisciplinary cancer care including chemotherapy, immunotherapy, and precision medicine.',
    color: '#818cf8',
    count: '9 Specialists',
  },
  {
    icon: Stethoscope,
    name: 'Internal Medicine',
    description: 'Holistic adult healthcare, chronic disease management, and preventive wellness programs.',
    color: '#fb923c',
    count: '18 Specialists',
  },
  {
    icon: FlaskConical,
    name: 'Laboratory',
    description: 'Advanced diagnostics lab with rapid turnaround for blood work, biopsies, and genetic testing.',
    color: '#e879f9',
    count: '24/7 Service',
  },
  {
    icon: Microscope,
    name: 'Pathology',
    description: 'Precision disease diagnosis through tissue analysis and molecular pathology services.',
    color: '#f9a8d4',
    count: '4 Specialists',
  },
]

function DeptCard({ dept, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl p-6 card-hover group cursor-pointer relative overflow-hidden"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Hover bg glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 20% 20%, ${dept.color}08, transparent 70%)` }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
        style={{
          background: `${dept.color}18`,
          border: `1px solid ${dept.color}33`,
        }}
      >
        <dept.icon className="w-6 h-6 transition-all duration-300 group-hover:drop-shadow-lg" style={{ color: dept.color }} />
      </div>

      <h3 className="font-bold text-white text-base mb-2 group-hover:text-opacity-90">{dept.name}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-3">{dept.description}</p>

      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: dept.color }} />
        <span className="text-xs font-medium" style={{ color: dept.color }}>{dept.count}</span>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(to right, ${dept.color}, transparent)` }}
      />
    </motion.div>
  )
}

export default function Departments() {
  return (
    <section id="departments" className="relative py-24 section-gradient">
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
            Comprehensive Services
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Our{' '}
            <span className="gradient-text">Departments</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            World-class medical departments equipped with the latest technology and staffed by leading specialists.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {departments.map((dept, index) => (
            <DeptCard key={dept.name} dept={dept} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
