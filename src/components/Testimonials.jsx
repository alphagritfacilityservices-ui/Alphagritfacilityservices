import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Thompson',
    role: 'Facilities Manager',
    company: 'Meridian Capital Group',
    content: 'Alphagrit has transformed how we manage our office cleaning. The team is always punctual, professional and the results are consistently outstanding. We\'ve never looked back.',
    rating: 5,
    initials: 'ST',
    color: '#00D4FF',
  },
  {
    name: 'James Kovacs',
    role: 'Operations Director',
    company: 'Apex Manufacturing Pty Ltd',
    content: 'For our industrial warehouse, we needed a team that understood the complexity of our environment. Alphagrit delivered beyond expectations — safe, thorough and always on time.',
    rating: 5,
    initials: 'JK',
    color: '#A3E635',
  },
  {
    name: 'Dr. Michelle Phan',
    role: 'Practice Manager',
    company: 'South Melbourne Medical Centre',
    content: 'Infection control is critical in our practice. Alphagrit\'s healthcare cleaning protocols give us complete peace of mind. Highly trained staff who understand our needs.',
    rating: 5,
    initials: 'MP',
    color: '#FF6B9D',
  },
  {
    name: 'Luke Hartley',
    role: 'Principal',
    company: 'Riverview College',
    content: 'Keeping 800 students in a clean and safe environment is no small feat. Alphagrit manages it effortlessly. Parents and staff have noticed the difference immediately.',
    rating: 5,
    initials: 'LH',
    color: '#F59E0B',
  },
  {
    name: 'Priya Sharma',
    role: 'Hotel Manager',
    company: 'The Grand Melbourne Hotel',
    content: 'Our guests\' experience starts with cleanliness. Alphagrit understands hospitality standards better than any provider we\'ve used before. Exceptional quality, every single time.',
    rating: 5,
    initials: 'PS',
    color: '#8B5CF6',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section className="py-24 px-6 lg:px-8 bg-[#0D1220] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00D4FF] opacity-[0.03] rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00D4FF22] bg-[#00D4FF08] mb-4">
            <span className="text-[#00D4FF] text-sm font-semibold">Client Testimonials</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-black text-white mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-8 lg:p-12 border border-[#1E2A3D] relative"
          >
            {/* Quote icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote size={60} className="text-[#00D4FF]" />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={18} className="text-[#F59E0B] fill-[#F59E0B]" />
              ))}
            </div>

            {/* Content */}
            <p className="text-[#EFF6FF] text-lg lg:text-xl leading-relaxed mb-8 italic">
              "{t.content}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-black text-sm text-[#07090F]"
                style={{ backgroundColor: t.color }}
              >
                {t.initials}
              </div>
              <div>
                <div className="font-bold text-white">{t.name}</div>
                <div className="text-sm text-[#4B5563]">{t.role} · {t.company}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-[#1E2A3D] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#00D4FF44] hover:bg-[#00D4FF0A] transition-all duration-300"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-[#00D4FF]' : 'w-1.5 bg-[#1E2A3D]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-[#1E2A3D] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#00D4FF44] hover:bg-[#00D4FF0A] transition-all duration-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
