import './index.css'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturePath from './components/FeaturePath'
import DoctorsDirectory from './components/DoctorsDirectory'
import Departments from './components/Departments'
import AppointmentBooking from './components/AppointmentBooking'
import PatientDashboard from './components/PatientDashboard'
import TrustSection from './components/TrustSection'
import ContactSection from './components/ContactSection'

export default function App() {
  return (
    <div className="relative min-h-screen" style={{ background: '#020817' }}>
      {/* Fixed particle background */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <FeaturePath />
        <DoctorsDirectory />
        <Departments />
        <AppointmentBooking />
        <PatientDashboard />
        <TrustSection />
        <ContactSection />
      </main>
    </div>
  )
}
