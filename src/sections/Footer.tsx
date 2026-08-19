import { motion } from 'framer-motion'
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react'
import mainLogo from '@/assets/main-logo.png'

const quickLinks = [
  'Home',
  'Services',
  'Industries',
  'BSmart Platform',
  'Contact',
]

const services = [
  'AI Advertising',
  'Mobile App Development',
  'Website Development',
  'Web Applications',
  'Industry Solutions',
  'BSmart Platform',
]

const industries = [
  'Education',
  'Healthcare',
  'Restaurants',
  'Retail & E-Commerce',
  'Logistics',
  'Real Estate',
]

const contactInfo = [
  { icon: Mail, text: 'info@ruvees.in' },
  { icon: Phone, text: '+91 9160792057' },
  { icon: MapPin, text: 'Hyderabad, Telangana, 500097, INDIA' },
  { icon: Clock, text: '24/7 Online Support' },
]

const socialLinks = [
  { icon: Facebook, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Instagram, href: '#' },
  { icon: Youtube, href: '#' },
]

export function Footer() {
  return (
    <footer id="contact" className="py-16 dark-section">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <img src={mainLogo} alt="RuVees Logo" className="w-12 h-auto" />
              <div>
                <span className="font-bold text-lg leading-tight text-white">
                  RuVees
                </span>
                <span className="block text-xs leading-tight text-white/60">
                  IT Solutions
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm text-rv-text-light leading-relaxed">
              Building AI-powered digital solutions that help businesses grow
              today and prepare for tomorrow.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-rv-text-light hover:text-white transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-rv-text-light hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-sm text-rv-text-light hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold text-white mb-4">Industries</h4>
            <ul className="space-y-2">
              {industries.map((industry) => (
                <li key={industry}>
                  <a
                    href="#"
                    className="text-sm text-rv-text-light hover:text-white transition-colors"
                  >
                    {industry}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-center gap-2">
                  <info.icon className="w-4 h-4 text-rv-text-light flex-shrink-0" />
                  <span className="text-sm text-rv-text-light">{info.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-xs text-rv-text-light/60">
            &copy; 2026 RuVees IT Solutions. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-rv-text-light/60">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">
              Terms & Conditions
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
