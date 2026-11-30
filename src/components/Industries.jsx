import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Building2, Factory, Heart, GraduationCap, UtensilsCrossed, ShoppingBag, Dumbbell, Home } from 'lucide-react'

const industries = [
  { icon: Building2, label: 'Corporate Offices',         count: '20+ Clients',     color: '#19B8A6' },
  { icon: Factory,   label: 'Industrial & Manufacturing', count: '10+ Facilities',  color: '#0E8577' },
  { icon: Heart,     label: 'Healthcare & Medical',       count: '8+ Sites',        color: '#FFC53D' },
  { icon: GraduationCap, label: 'Education',             count: '6+ Institutions', color: '#19B8A6' },
  { icon: UtensilsCrossed, label: 'Hospitality',         count: '12+ Venues',      color: '#0E8577' },
  { icon: ShoppingBag, label: 'Retail & Finance',        count: '10+ Locations',   color: '#FFC53D' },
  { icon: Dumbbell,  label: 'Leisure & Recreation',      count: '5+ Centres',      color: '#19B8A6' },
  { icon: Home,      label: 'Strata & Residential',      count: '8+ Buildings',    color: '#0E8577' },
]

export default function Industries() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="section-mist py-24 px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-4">
            Industries We Serve
          </span>
          <h2 className="font-display text-3xl lg:text-5xl font-extrabold text-deep-ink mb-4">
            Trusted Across <span className="text-gradient">Every Sector</span>
          </h2>
          <p className="text-slate-body text-lg max-w-2xl mx-auto">
            Our expertise spans across Victoria's most demanding industries, with specialised cleaning protocols for each.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((industry, i) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="card rounded-2xl p-6 text-center group cursor-pointer"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${industry.color}18` }}
                >
                  <Icon size={26} style={{ color: industry.color }} />
                </div>
                <div className="font-display font-bold text-deep-ink text-sm mb-1 group-hover:text-fresh-teal transition-colors">
                  {industry.label}
                </div>
                <div className="text-xs text-slate-body">{industry.count}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
