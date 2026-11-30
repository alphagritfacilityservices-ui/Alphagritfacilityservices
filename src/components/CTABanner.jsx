import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'

export default function CTABanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden text-center"
          style={{ background: 'linear-gradient(135deg, #0B2A3A 0%, #1E3E50 100%)' }}
        >
          {/* Teal accent circle */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-fresh-teal opacity-10" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-fresh-teal opacity-10" />

          <div className="relative z-10 px-8 py-16 lg:px-20 lg:py-20">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-fresh-teal text-sm font-semibold mb-6">
              <div className="w-2 h-2 rounded-full bg-fresh-teal animate-pulse" />
              Free Consultation Available
            </span>

            <h2 className="font-display text-3xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready for a Cleaner,<br />
              <span className="text-fresh-teal">Healthier Workplace?</span>
            </h2>

            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
              Get a free, no-obligation quote tailored to your facility's needs. Servicing all of Victoria.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary gap-2 group">
                Get Free Quote
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+61431415175"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border-2 border-white/30 text-white font-semibold hover:border-fresh-teal hover:text-fresh-teal transition-all font-display"
              >
                <Phone size={17} />
                +61 431 415 175
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-white/50">
              {['No lock-in contracts', 'Mon–Sat availability', '100% satisfaction guarantee'].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-fresh-teal" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
