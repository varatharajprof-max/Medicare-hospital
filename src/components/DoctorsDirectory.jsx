import { motion } from 'framer-motion'
import { Calendar, Star, Award } from 'lucide-react'

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    specialization: 'Cardiologist',
    experience: '15 yrs',
    rating: 4.9,
    patients: '3.2K',
    availability: 'Mon-Fri',
    color: '#38bdf8',
    initials: 'SC',
    photo: 'https://i.pravatar.cc/300?img=5',
    bg: 'from-sky-500/20 to-blue-500/20',
  },
  {
    id: 2,
    name: 'Dr. James Mitchell',
    specialization: 'Neurologist',
    experience: '12 yrs',
    rating: 4.8,
    patients: '2.8K',
    availability: 'Tue-Sat',
    color: '#a78bfa',
    initials: 'JM',
    photo: 'https://i.pravatar.cc/300?img=12',
    bg: 'from-purple-500/20 to-violet-500/20',
  },
  {
    id: 3,
    name: 'Dr. Priya Sharma',
    specialization: 'Pediatrician',
    experience: '10 yrs',
    rating: 4.9,
    patients: '4.1K',
    availability: 'Mon-Sat',
    color: '#f472b6',
    initials: 'PS',
    photo: 'https://i.pravatar.cc/300?img=23',
    bg: 'from-pink-500/20 to-rose-500/20',
  },
  {
    id: 4,
    name: 'Dr. Robert Park',
    specialization: 'Orthopedic Surgeon',
    experience: '18 yrs',
    rating: 4.7,
    patients: '2.5K',
    availability: 'Mon-Thu',
    color: '#34d399',
    initials: 'RP',
    photo: 'https://i.pravatar.cc/300?img=33',
    bg: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 5,
    name: 'Dr. Amira Hassan',
    specialization: 'Radiologist',
    experience: '11 yrs',
    rating: 4.8,
    patients: '1.9K',
    availability: 'Mon-Fri',
    color: '#fbbf24',
    initials: 'AH',
    photo: 'https://i.pravatar.cc/300?img=44',
    bg: 'from-amber-500/20 to-orange-500/20',
  },
  {
    id: 6,
    name: 'Dr. Ethan Brooks',
    specialization: 'Emergency Medicine',
    experience: '9 yrs',
    rating: 4.9,
    patients: '5.0K',
    availability: '24/7',
    color: '#f87171',
    initials: 'EB',
    photo: 'https://i.pravatar.cc/300?img=57',
    bg: 'from-red-500/20 to-rose-500/20',
  },
  {
    id: 7,
    name: 'Dr. Leila Nazari',
    specialization: 'Oncologist',
    experience: '14 yrs',
    rating: 4.8,
    patients: '1.7K',
    availability: 'Mon-Fri',
    color: '#818cf8',
    initials: 'LN',
    photo: 'https://i.pravatar.cc/300?img=47',
    bg: 'from-indigo-500/20 to-purple-500/20',
  },
  {
    id: 8,
    name: 'Dr. Marcus Webb',
    specialization: 'Gastroenterologist',
    experience: '13 yrs',
    rating: 4.7,
    patients: '2.2K',
    availability: 'Tue-Sat',
    color: '#2dd4bf',
    initials: 'MW',
    photo: 'https://i.pravatar.cc/300?img=68',
    bg: 'from-teal-500/20 to-cyan-500/20',
  },
]

function DoctorCard({ doctor, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="glass rounded-2xl overflow-hidden card-hover group"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Card header with avatar */}
      <div className={`relative h-32 bg-gradient-to-br ${doctor.bg} flex items-center justify-center`}>
        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-full overflow-hidden relative"
          style={{
            border: `2px solid ${doctor.color}55`,
            boxShadow: `0 0 10px ${doctor.color}22`,
          }}
        >
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        {/* Available badge */}
        <div className="absolute top-3 right-3 glass rounded-full px-2 py-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">Available</span>
        </div>
        {/* Rating */}
        <div
          className="absolute bottom-3 left-3 glass rounded-full px-2 py-1 flex items-center gap-1"
          style={{ borderColor: `${doctor.color}33` }}
        >
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-white">{doctor.rating}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        <h3 className="font-bold text-white text-base mb-1">{doctor.name}</h3>
        <p className="text-sm font-medium mb-3" style={{ color: doctor.color }}>
          {doctor.specialization}
        </p>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: 'Experience', value: doctor.experience },
            { label: 'Patients', value: doctor.patients },
            { label: 'Availability', value: doctor.availability },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-sm font-bold text-white">{item.value}</div>
              <div className="text-xs text-slate-500">{item.label}</div>
            </div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => document.querySelector('#appointments')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all group-hover:shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${doctor.color}33, ${doctor.color}18)`,
            border: `1px solid ${doctor.color}33`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `linear-gradient(135deg, ${doctor.color}55, ${doctor.color}33)`
            e.currentTarget.style.boxShadow = `0 0 20px ${doctor.color}33`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `linear-gradient(135deg, ${doctor.color}33, ${doctor.color}18)`
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <Calendar className="w-4 h-4" />
          Book Appointment
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function DoctorsDirectory() {
  return (
    <section id="doctors" className="relative py-24 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-widest uppercase mb-3">
            <Award className="w-4 h-4" />
            Our Specialists
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Meet Our{' '}
            <span className="gradient-text">Expert Doctors</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Board-certified specialists with decades of combined experience, ready to provide you with the highest standard of care.
          </p>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {doctors.map((doctor, index) => (
            <DoctorCard key={doctor.id} doctor={doctor} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
