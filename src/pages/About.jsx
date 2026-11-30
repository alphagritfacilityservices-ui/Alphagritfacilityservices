import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Target, Eye, Heart } from 'lucide-react'
import CTABanner from '../components/CTABanner'

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'We approach every clean with meticulous attention to detail. No corner missed, no surface overlooked.',
    color: '#19B8A6',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Detailed service reports, open communication and no hidden fees. You always know exactly what we do.',
    color: '#0E8577',
  },
  {
    icon: Heart,
    title: 'Care',
    description: 'We genuinely care about the wellbeing of your team, your clients and the environment we work in.',
    color: '#FFC53D',
  },
]

export default function About() {
  const heroRef = useRef(null)
  const heroInView = useInView(heroRef, { once: true })
  const valuesRef = useRef(null)
  const valuesInView = useInView(valuesRef, { once: true })

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-mist py-24 px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto" ref={heroRef}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                className="inline-block px-4 py-1.5 rounded-full bg-white border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-6"
              >
                About Alphagrit
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl lg:text-6xl font-extrabold text-deep-ink mb-6"
              >
                Built on Grit.<br />
                <span className="text-gradient">Driven by Excellence.</span>
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="space-y-4 text-slate-body text-base leading-relaxed mb-8"
              >
                <p>
                  Alphagrit Facility Services PTY Ltd was founded in 2022 with a clear mission: to raise the standard of commercial and facility cleaning across Victoria. What began as a passionate local venture has grown into a trusted name serving businesses of all sizes, from small offices to large industrial facilities.
                </p>
                <p>
                  We believe that a clean environment is the foundation of a productive, safe and professional workplace. That's why we invest heavily in our team, our processes and our equipment, so every client receives a consistent, high-quality result every single time.
                </p>
                <p>
                  Based in Narre Warren South, we proudly service businesses right across Victoria, bringing reliability, transparency and genuine care to every job we take on.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="space-y-3"
              >
                {[
                  'Founded in 2022, proudly Victorian',
                  'Over 50 satisfied clients across Victoria',
                  'Public Liability Insured',
                  'WorkSafe and eco-friendly compliant',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-body">
                    <CheckCircle size={16} className="text-fresh-teal shrink-0" />
                    {item}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — image + stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_16px_48px_rgba(11,42,58,0.15)]">
                <img
                  src="/img-office.jpg"
                  alt="Alphagrit professional cleaning team in a high-rise office"
                  className="w-full h-72 object-cover object-center"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B2A3A]/70 to-transparent px-5 py-4">
                  <p className="text-white font-display font-bold text-sm">Victoria-wide professional cleaning</p>
                </div>
              </div>

              {/* Stats row below image */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '5+',    label: 'Years Experience',   sub: 'Since 2022' },
                  { value: '50+',   label: 'Active Clients',     sub: 'Victoria-wide' },
                  { value: '25+',   label: 'Team Members',       sub: 'Trained professionals' },
                  { value: '99.8%', label: 'Satisfaction Rate',  sub: 'Verified reviews' },
                ].map((stat, i) => (
                <div key={i} className="card rounded-2xl p-6 text-center">
                  <div className="font-display text-3xl font-extrabold text-gradient mb-1">{stat.value}</div>
                  <div className="font-display font-bold text-deep-ink text-sm mb-0.5">{stat.label}</div>
                  <div className="text-slate-body text-xs">{stat.sub}</div>
                </div>
              ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 lg:px-8 bg-white" ref={valuesRef}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-mist border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-4">
              What Drives Us
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-extrabold text-deep-ink">
              Our Core <span className="text-gradient">Values</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15 }}
                  className="card rounded-2xl p-8 text-center group"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${v.color}18` }}
                  >
                    <Icon size={28} style={{ color: v.color }} />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-deep-ink mb-3">{v.title}</h3>
                  <p className="text-slate-body text-sm leading-relaxed">{v.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
