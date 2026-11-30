import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, MapPin } from 'lucide-react'

const badges = [
  'Fully Insured',
  'Public Liability Certified',
  'Eco-Friendly Products',
  'Victoria-Wide Service',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#EAF6F4] pt-20">
      {/* Subtle teal blob */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#19B8A6] opacity-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#19B8A6] opacity-5" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-fresh-teal/30 mb-8"
            >
              <MapPin size={13} className="text-fresh-teal" />
              <span className="text-deep-teal text-sm font-semibold">Serving All of Victoria</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight text-deep-ink mb-6"
            >
              Precision
              <br />
              <span className="text-gradient">Cleaning.</span>
              <br />
              Flawless
              <br />
              Results.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-body text-lg leading-relaxed max-w-lg mb-10"
            >
              Alphagrit Facility Services PTY Ltd delivers professional commercial and facility cleaning across Victoria, built on precision, trust and relentless attention to detail.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link to="/contact" className="btn-primary gap-2 group">
                Get Free Quote
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="btn-outline">
                View Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {badges.map((badge, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm text-slate-body">
                  <CheckCircle size={14} className="text-fresh-teal shrink-0" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — hero image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="hidden lg:block relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(11,42,58,0.18)]">
              <img
                src="/img-team.jpg"
                alt="Alphagrit team cleaning a commercial lobby"
                className="w-full h-[500px] object-cover object-center"
              />
              {/* Teal overlay strip at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B2A3A]/70 to-transparent p-6">
                <p className="text-white font-display font-bold text-sm">Professional facility services across Victoria</p>
              </div>
            </div>

            {/* Floating satisfaction badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -left-5 bg-white rounded-2xl px-5 py-3 border border-[#C8E8E3] shadow-card"
            >
              <div className="text-xs text-slate-light font-medium">Satisfaction Rate</div>
              <div className="font-display text-xl font-extrabold text-gradient">99.8%</div>
            </motion.div>

            {/* Floating clients badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-3 border border-[#C8E8E3] shadow-card"
            >
              <div className="text-xs text-slate-light font-medium">Happy Clients</div>
              <div className="font-display text-xl font-extrabold text-gradient">50+</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
