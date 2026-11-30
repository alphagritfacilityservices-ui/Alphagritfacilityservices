import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '5+',      label: 'Years of Excellence',      description: 'Trusted by Victorian businesses since 2022' },
  { value: '50+',     label: 'Clients Served',            description: 'From small offices to large facilities' },
  { value: '10,000+', label: 'Sq/m Cleaned Monthly',     description: 'Across Melbourne and greater Victoria' },
  { value: '99.8%',   label: 'Satisfaction Rate',         description: 'Verified client feedback scores' },
]

function StatCard({ stat, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-6 text-center group shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 border border-[#D0EDE9]"
    >
      <div className="font-display text-4xl lg:text-5xl font-extrabold text-gradient mb-2">
        {stat.value}
      </div>
      <div className="font-display font-bold text-deep-ink text-base mb-1 group-hover:text-fresh-teal transition-colors">
        {stat.label}
      </div>
      <div className="text-slate-body text-sm">{stat.description}</div>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="bg-[#EAF6F4] py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-fresh-teal/30 text-deep-teal text-sm font-semibold mb-4">
            By The Numbers
          </span>
          <h2 className="font-display text-3xl lg:text-4xl font-extrabold text-deep-ink">
            Results That <span className="text-gradient">Speak Volumes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
