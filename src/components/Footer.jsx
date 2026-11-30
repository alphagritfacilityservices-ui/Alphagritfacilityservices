import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from 'lucide-react'

const services = [
  'Commercial & Office Cleaning',
  'Industrial & Warehouse',
  'Healthcare Facility Cleaning',
  'Educational Institutions',
  'Hospitality Cleaning',
  'Sanitising Services',
  'Window Cleaning',
  'Floor Maintenance',
]

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0B2A3A' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <img src="/logo.png" alt="Alphagrit Logo" className="h-10 w-auto object-contain brightness-200" />
              <div>
                <div className="font-display font-extrabold text-lg text-white leading-none">ALPHAGRIT</div>
                <div className="text-[10px] text-fresh-teal font-semibold tracking-[0.18em] uppercase mt-0.5">Facility Services</div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Alphagrit Facility Services PTY Ltd, Victoria's trusted cleaning partner. Delivering professional facility services across Victoria since 2022.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-fresh-teal hover:border-fresh-teal/40 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((s, i) => (
                <li key={i}>
                  <Link to="/services" className="text-white/50 text-sm hover:text-fresh-teal transition-colors flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-fresh-teal/50" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Certifications */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 mb-8">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-white/50 text-sm hover:text-fresh-teal transition-colors flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-fresh-teal/50" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Certifications</h4>
            <div className="space-y-2">
              {[
                'Public Liability Insured',
                'WorkSafe Compliant',
                'Green Cleaning Certified',
              ].map((cert, i) => (
                <div key={i} className="text-xs text-white/50 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-fresh-teal" />
                  {cert}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-fresh-teal mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm">
                  25 Parkwood Avenue<br />Narre Warren South VIC
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-fresh-teal shrink-0" />
                <a href="tel:+61431415175" className="text-white/50 text-sm hover:text-fresh-teal transition-colors">
                  +61 431 415 175
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-fresh-teal shrink-0" />
                <a href="mailto:Info@alphagritfacilityservices.com.au" className="text-white/50 text-sm hover:text-fresh-teal transition-colors break-all">
                  Info@alphagritfacilityservices.com.au
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="text-fresh-teal mt-0.5 shrink-0" />
                <div className="text-white/50 text-sm">
                  Mon – Sat: 8:00 AM – 6:00 PM<br />
                  <span className="text-fresh-teal/70">Serving all of Victoria</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} Alphagrit Facility Services PTY Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((item, i) => (
              <a key={i} href="#" className="text-white/30 text-xs hover:text-fresh-teal transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
