import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { allServices } from '../components/Services'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CTABanner from '../components/CTABanner'

function ServiceDetailCard({ service, index }) {
  const Icon = service.icon
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 3) * 0.09 }}
      className="card rounded-2xl p-7 group"
    >
      <div className="flex items-start gap-5">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
          style={{ backgroundColor: `${service.color}18` }}
        >
          <Icon size={26} style={{ color: service.color }} />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-deep-ink text-base mb-2 group-hover:text-fresh-teal transition-colors">
            {service.title}
          </h3>
          <p className="text-slate-body text-sm leading-relaxed mb-4">{service.description}</p>
          <div className="flex flex-wrap gap-2">
            {service.tags.map((tag, i) => (
              <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-mist text-deep-teal">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-mist py-24 px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-4 py-1.5 rounded-full bg-white border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-6"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl lg:text-6xl font-extrabold text-deep-ink mb-6"
          >
            Complete Facility <span className="text-gradient">Service Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-body text-lg max-w-2xl mx-auto mb-10"
          >
            Specialised cleaning services tailored to Victoria's most demanding environments. Whatever your facility needs, we've got it covered.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link to="/contact" className="btn-primary gap-2 group">
              Get a Free Quote
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {allServices.map((service, i) => (
              <ServiceDetailCard key={i} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
