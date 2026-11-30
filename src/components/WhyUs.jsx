import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, Clock, Leaf, Users, Award, Headphones, Zap, BarChart } from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Fully Insured & Certified',
    description: 'All staff are police checked, fully insured and hold a current Public Liability Insurance certificate.',
    color: '#19B8A6',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'We work around your hours, before, during or after business, Mon to Sat.',
    color: '#0E8577',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Products',
    description: 'We use environmentally responsible, biodegradable cleaning products safe for your team.',
    color: '#19B8A6',
  },
  {
    icon: Users,
    title: 'Trained Professionals',
    description: 'Our team of 25+ undergoes rigorous training and ongoing development to meet industry standards.',
    color: '#FFC53D',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    description: 'Not satisfied? We return within 24 hours at no additional cost. That\'s our promise.',
    color: '#0E8577',
  },
  {
    icon: Headphones,
    title: 'Dedicated Account Manager',
    description: 'Every client gets a dedicated account manager as your single point of contact.',
    color: '#19B8A6',
  },
  {
    icon: Zap,
    title: 'Fast Response',
    description: 'Quick mobilisation for urgent cleaning situations across Victoria during business hours.',
    color: '#FFC53D',
  },
  {
    icon: BarChart,
    title: 'Transparent Reporting',
    description: 'Detailed digital service reports and quality audits delivered to your inbox after every clean.',
    color: '#0E8577',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="py-24 px-6 lg:px-8 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-mist border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-4">
            Why Alphagrit
          </span>
          <h2 className="font-display text-3xl lg:text-5xl font-extrabold text-deep-ink mb-4">
            The Alphagrit <span className="text-gradient">Difference</span>
          </h2>
          <p className="text-slate-body text-lg max-w-2xl mx-auto">
            We don't just clean. We deliver a standard of excellence that protects your brand, your people and your premises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="card rounded-2xl p-6 group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${feature.color}18` }}
                >
                  <Icon size={20} style={{ color: feature.color }} />
                </div>
                <h3 className="font-display font-bold text-deep-ink text-sm mb-2 group-hover:text-fresh-teal transition-colors leading-snug">
                  {feature.title}
                </h3>
                <p className="text-slate-body text-xs leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
