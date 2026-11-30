import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Building2, Factory, Heart, GraduationCap, UtensilsCrossed,
  ShoppingBag, Dumbbell, Shield, Wind, Layers, Droplets,
  Gauge, Waves, ArrowRight
} from 'lucide-react'

export const allServices = [
  {
    icon: Building2,
    title: 'Commercial & Office Cleaning',
    description: 'Daily and periodic cleaning for small offices to large corporate buildings. We keep your workspace pristine and professional.',
    tags: ['Daily Clean', 'After Hours', 'Periodic'],
    color: '#19B8A6',
  },
  {
    icon: Factory,
    title: 'Industrial & Warehouse Cleaning',
    description: 'Floor maintenance, high-pressure cleaning, de-greasing, duct and cladding cleaning for industrial environments.',
    tags: ['High Pressure', 'De-greasing', 'Floor Care'],
    color: '#0E8577',
  },
  {
    icon: Heart,
    title: 'Healthcare Facility Cleaning',
    description: 'Specialized infection-control cleaning for medical centres, clinics, dental and rehabilitation facilities.',
    tags: ['Medical Grade', 'Infection Control', 'Certified'],
    color: '#FFC53D',
  },
  {
    icon: GraduationCap,
    title: 'Educational Institution Cleaning',
    description: 'Safe, non-toxic cleaning solutions for kindergartens, primary schools, high schools and universities.',
    tags: ['Safe Products', 'Flexible Hours', 'All Ages'],
    color: '#19B8A6',
  },
  {
    icon: UtensilsCrossed,
    title: 'Hospitality Cleaning',
    description: 'Tailored cleaning services for hotels, restaurants, bars, cafés and all hospitality venues.',
    tags: ['Hotels', 'Restaurants', 'Cafes'],
    color: '#0E8577',
  },
  {
    icon: ShoppingBag,
    title: 'Retail & Financial Cleaning',
    description: 'Professional cleaning for retail chains, wholesalers, banks and insurance offices maintaining a polished environment.',
    tags: ['Retail', 'Banks', 'Showrooms'],
    color: '#19B8A6',
  },
  {
    icon: Dumbbell,
    title: 'Leisure & Recreation Cleaning',
    description: 'Hygienic cleaning for gyms, community leisure centres and indoor activity venues.',
    tags: ['Gyms', 'Sports Centers', 'Community'],
    color: '#FFC53D',
  },
  {
    icon: Shield,
    title: 'Sanitising Services',
    description: 'Comprehensive sanitisation for food prep areas, industrial settings and on-site facilities.',
    tags: ['Food Safe', 'Industrial', 'On-Site'],
    color: '#0E8577',
  },
  {
    icon: Wind,
    title: 'Window Cleaning',
    description: 'Streak-free professional window cleaning for residential and commercial properties of all heights.',
    tags: ['High Rise', 'Residential', 'Commercial'],
    color: '#19B8A6',
  },
  {
    icon: Layers,
    title: 'Carpet Steam Cleaning',
    description: 'Deep steam cleaning for carpets and upholstery, removing stains, allergens and bacteria.',
    tags: ['Steam Clean', 'Stain Removal', 'Allergen Free'],
    color: '#FFC53D',
  },
  {
    icon: Droplets,
    title: 'Flood & Water Damage Restoration',
    description: 'Flood damage restoration, water extraction and drying services for urgent situations.',
    tags: ['Restoration', 'Water Extract', 'Drying'],
    color: '#0E8577',
  },
  {
    icon: Gauge,
    title: 'High-Pressure Cleaning',
    description: 'Powerful high-pressure washing for car parks, driveways, building facades and external areas.',
    tags: ['Car Parks', 'Facades', 'Driveways'],
    color: '#19B8A6',
  },
  {
    icon: Waves,
    title: 'Floor Maintenance & Restoration',
    description: 'Stripping, sealing, polishing and restoring hard floors to their original shine and finish.',
    tags: ['Polishing', 'Sealing', 'Restoration'],
    color: '#0E8577',
  },
]

function ServiceCard({ service, index }) {
  const Icon = service.icon
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
      className="card rounded-2xl p-6 group cursor-pointer"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${service.color}18` }}
      >
        <Icon size={21} style={{ color: service.color }} />
      </div>
      <h3 className="font-display font-bold text-deep-ink text-sm mb-2 group-hover:text-fresh-teal transition-colors leading-snug">
        {service.title}
      </h3>
      <p className="text-slate-body text-xs leading-relaxed mb-4">{service.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {service.tags.map((tag, i) => (
          <span
            key={i}
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-mist text-deep-teal"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="py-24 px-6 lg:px-8 bg-white" id="services">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-4 py-1.5 rounded-full bg-mist border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl lg:text-5xl font-extrabold text-deep-ink mb-4"
          >
            Complete Facility <span className="text-gradient">Service Solutions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-body text-lg max-w-2xl mx-auto"
          >
            From daily office cleans to specialised industrial services, we cover every corner of your facility across Victoria.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {allServices.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Link to="/services" className="btn-primary gap-2 group">
            View All Services
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
