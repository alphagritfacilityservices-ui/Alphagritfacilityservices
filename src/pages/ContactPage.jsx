import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2 } from 'lucide-react'

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+61 431 415 175', href: 'tel:+61431415175', color: '#19B8A6' },
  { icon: Mail, label: 'Email', value: 'Info@alphagritfacilityservices.com.au', href: 'mailto:Info@alphagritfacilityservices.com.au', color: '#0E8577' },
  { icon: MapPin, label: 'Address', value: '25 Parkwood Avenue, Narre Warren South VIC', href: null, color: '#FFC53D' },
  { icon: Clock, label: 'Hours', value: 'Mon – Sat: 8:00 AM – 6:00 PM', href: null, color: '#19B8A6' },
]

const services = [
  'Commercial & Office Cleaning',
  'Industrial & Warehouse Cleaning',
  'Healthcare Facility Cleaning',
  'Educational Institution Cleaning',
  'Hospitality Cleaning',
  'Retail & Financial Cleaning',
  'Sanitising Services',
  'Window Cleaning',
  'Carpet Steam Cleaning',
  'Flood & Water Damage',
  'High-Pressure Cleaning',
  'Floor Maintenance & Restoration',
  'Other',
]

export default function ContactPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '34059d13-2eb4-48bc-9bf9-92ec9d8aeed2',
          subject: `New Facility Quote Request from ${form.name}`,
          from_name: 'Alphagrit Facility Services Website',
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          service: form.service,
          message: form.message,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSubmitted(true)
        setForm({ name: '', email: '', phone: '', company: '', service: '', message: '' })
      } else {
        setErrorMessage(data.message || 'Something went wrong. Please try again or call us directly.')
      }
    } catch (err) {
      setErrorMessage('Failed to send message. Please call us directly at +61 431 415 175.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-mist py-24 px-6 lg:px-8 overflow-hidden">
        <div className="max-w-3xl mx-auto text-center" ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-4 py-1.5 rounded-full bg-white border border-fresh-teal/20 text-deep-teal text-sm font-semibold mb-6"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl lg:text-6xl font-extrabold text-deep-ink mb-6"
          >
            Let's Talk About<br />
            <span className="text-gradient">Your Facility</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-body text-lg max-w-xl mx-auto"
          >
            Get a free, tailored quote with no lock-in contracts. Serving all of Victoria.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Info */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-display text-2xl font-extrabold text-deep-ink mb-6">Contact Information</h2>
              {contactInfo.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="card rounded-2xl p-5 flex items-start gap-4 group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${item.color}18` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-light font-semibold uppercase tracking-wider mb-1">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-deep-ink text-sm font-medium hover:text-fresh-teal transition-colors break-all">
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-deep-ink text-sm font-medium">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                )
              })}

              {/* Service Area */}
              <div className="card rounded-2xl p-6 mt-4">
                <h3 className="font-display font-bold text-deep-ink mb-3">Service Area</h3>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-fresh-teal shrink-0" />
                  <p className="text-slate-body text-sm leading-relaxed">
                    Proudly servicing businesses across all of <strong className="text-deep-ink">Victoria</strong>, from Melbourne CBD to regional Victoria.
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="card rounded-3xl p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-mist flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-fresh-teal" />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-deep-ink mb-3">Message Sent!</h3>
                    <p className="text-slate-body">We'll get back to you shortly during business hours (Mon–Sat).</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 btn-outline text-sm px-6 py-2.5"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-extrabold text-deep-ink mb-2">Request a Free Quote</h2>
                    <p className="text-slate-body text-sm mb-8">Fill in the form and we'll be in touch promptly.</p>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[
                          { name: 'name',    label: 'Full Name',      placeholder: 'John Smith',            type: 'text'  },
                          { name: 'email',   label: 'Email Address',  placeholder: 'john@company.com',      type: 'email' },
                          { name: 'phone',   label: 'Phone Number',   placeholder: '+61 400 000 000',        type: 'tel'   },
                          { name: 'company', label: 'Company Name',   placeholder: 'Your Company Pty Ltd',  type: 'text'  },
                        ].map((field) => (
                          <div key={field.name}>
                            <label className="block text-xs font-semibold text-slate-body uppercase tracking-wider mb-2">
                              {field.label}
                            </label>
                            <input
                              type={field.type}
                              name={field.name}
                              value={form[field.name]}
                              onChange={handleChange}
                              placeholder={field.placeholder}
                              required
                              className="w-full bg-gray-50 border border-border-col rounded-xl px-4 py-3 text-deep-ink text-sm placeholder-slate-light focus:outline-none focus:border-fresh-teal focus:ring-2 focus:ring-fresh-teal/10 transition-all"
                            />
                          </div>
                        ))}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-body uppercase tracking-wider mb-2">
                          Service Required
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          required
                          className="w-full bg-gray-50 border border-border-col rounded-xl px-4 py-3 text-deep-ink text-sm focus:outline-none focus:border-fresh-teal focus:ring-2 focus:ring-fresh-teal/10 transition-all"
                        >
                          <option value="" disabled>Select a service...</option>
                          {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-body uppercase tracking-wider mb-2">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us about your facility, size, frequency requirements..."
                          rows={5}
                          className="w-full bg-gray-50 border border-border-col rounded-xl px-4 py-3 text-deep-ink text-sm placeholder-slate-light focus:outline-none focus:border-fresh-teal focus:ring-2 focus:ring-fresh-teal/10 transition-all resize-none"
                        />
                      </div>

                      {errorMessage && (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
                          {errorMessage}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
