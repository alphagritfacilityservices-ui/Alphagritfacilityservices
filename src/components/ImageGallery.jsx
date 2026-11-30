import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const photos = [
  {
    src: '/img-team.jpg',
    alt: 'Alphagrit team cleaning a modern office reception',
    label: 'Office & Commercial',
  },
  {
    src: '/img-office.jpg',
    alt: 'Alphagrit cleaner mopping a high-rise office floor',
    label: 'High-Rise Buildings',
  },
  {
    src: '/img-window.jpg',
    alt: 'Alphagrit cleaner cleaning glass windows',
    label: 'Window Cleaning',
  },
  {
    src: '/img-table.jpg',
    alt: 'Alphagrit cleaner sanitising tables in a hospitality venue',
    label: 'Hospitality & Retail',
  },
]

export default function ImageGallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="bg-[#D4EFE9] py-20 px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-fresh-teal/30 text-deep-teal text-sm font-semibold mb-4">
            Our Team in Action
          </span>
          <h2 className="font-display text-3xl lg:text-4xl font-extrabold text-deep-ink">
            See the <span className="text-gradient">Alphagrit Standard</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-56 lg:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              {/* Label overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B2A3A]/75 to-transparent px-4 py-4">
                <span className="text-white font-display font-bold text-sm">{photo.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
