import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { GradientButton } from '@/components/GradientButton'
import { useInquiryModal } from '@/context/InquiryModalContext'
import mainLogo from '@/assets/main-logo.png'
import colorLogo from '@/assets/color-logo.png'

const navLinks = [
  { label: 'Home', href: '#' },
  // { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'BSmart Platform', href: '#platform' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const { isScrolled } = useScrollPosition()
  const { openModal } = useInquiryModal()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img src={isScrolled ? colorLogo : mainLogo} alt="RuVees Logo" className="w-12 h-auto transition-opacity duration-300" />
            <div className="hidden sm:block">
              <span
                className={`font-bold text-lg leading-tight transition-colors duration-300 ${
                  isScrolled ? 'text-rv-text-primary' : 'text-white'
                }`}
              >
                RuVees
              </span>
              <span
                className={`block text-xs leading-tight transition-colors duration-300 ${
                  isScrolled ? 'text-rv-text-secondary' : 'text-white/70'
                }`}
              >
                IT Solutions
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative pb-1 text-sm font-medium transition-colors duration-200 hover:opacity-80 ${
                  isScrolled ? 'text-rv-text-primary' : 'text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-current transition-all duration-300 ease-out hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <GradientButton className="!px-4 !py-2 !text-xs" rounded="full" onClick={() => openModal('Get In Touch')}>
              <Phone className="w-4 h-4" />
              Get In Touch
            </GradientButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? 'text-rv-text-primary' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden bg-white border-t shadow-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col p-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium text-rv-text-primary py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <GradientButton className="mt-2 justify-center" rounded="full" onClick={() => openModal('Get In Touch')}>
                <Phone className="w-4 h-4" />
                Get In Touch
              </GradientButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
