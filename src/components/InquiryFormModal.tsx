
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react'
import { useInquiryModal } from '@/context/InquiryModalContext'
import { GradientButton } from '@/components/GradientButton'

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  category: 'account' | 'payment' | 'technical' | 'general' | 'other'
}

const categoryOptions = [
  { value: 'account', label: 'Account' },
  { value: 'payment', label: 'Payment' },
  { value: 'technical', label: 'Technical' },
  { value: 'general', label: 'General' },
  { value: 'other', label: 'Other' },
] as const

const successMessages: Record<string, string> = {
  'Get In Touch': 'Thank you for reaching out! We will get back to you soon.',
  'Explore Solutions': 'Great choice! Our team will contact you shortly to discuss your needs.',
  'Contact Us': 'Thanks for your inquiry! We will respond soon.',
  'View All Services': 'We appreciate your interest! Our team will reach out shortly.',
  'Explore BSmart': 'Awesome choice! We will contact you soon about the BSmart Platform.',
  'Explore Future Tech': 'Thanks for your interest in our future tech! We will be in touch.',
  'Get In Touch Today': 'Thanks for your message! We will contact you very soon.',
  'View All Industries': 'We appreciate your interest in our industry solutions! Our team will reach out shortly.',
  'Let\'s Work Together': 'Excited to work with you! Our team will contact you soon to discuss your project.',
  'About Us': 'Thank you for your interest in learning more about us! We will be in touch soon.',
  default: 'Thank you for your message! We will get back to you shortly.',
}

export function InquiryFormModal() {
  const { isOpen, closeModal, ctaType } = useInquiryModal()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (error) setError(null)
  }

  const handleCategoryChange = (value: FormData['category']) => {
    setFormData(prev => ({ ...prev, category: value }))
    setIsDropdownOpen(false)
    if (error) setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('https://api.bebsmart.in/api/support-queries/website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          category: formData.category,
          app_source: 'ruvees',
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit query')
      }

      setIsSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setIsSuccess(false)
    setError(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      category: 'general',
    })
    closeModal()
  }

  const successMessage = successMessages[ctaType] || successMessages.default
  const selectedCategory = categoryOptions.find(opt => opt.value === formData.category)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-y-scroll h-[80vh] scrollbar-hide"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div>
                  <h3 className="text-xl font-bold text-rv-text-primary">
                    {isSuccess ? 'Thank You!' : 'Get In Touch'}
                  </h3>
                  {!isSuccess && (
                    <p className="text-sm text-rv-text-secondary mt-1">
                      {ctaType ? `Regarding: ${ctaType}` : 'Send us a message'}
                    </p>
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-rv-text-secondary" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8"
                  >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <p className="text-lg text-rv-text-primary font-medium">
                      {successMessage}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-rv-text-primary mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rv-blue/50 focus:border-rv-blue"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-rv-text-primary mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rv-blue/50 focus:border-rv-blue"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-rv-text-primary mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rv-blue/50 focus:border-rv-blue"
                        placeholder="+919876543210"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-rv-text-primary mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        maxLength={200}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rv-blue/50 focus:border-rv-blue"
                        placeholder="Brief subject"
                      />
                    </div>

                    <div className="relative" ref={dropdownRef}>
                      <label className="block text-sm font-medium text-rv-text-primary mb-2">
                        Category
                      </label>
                      <div
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white cursor-pointer hover:border-rv-blue/50 transition-colors flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-rv-blue/50"
                      >
                        <span className={formData.category ? 'text-rv-text-primary' : 'text-gray-400'}>
                          {selectedCategory?.label || 'Select a category'}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-rv-text-secondary transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                        />
                      </div>

                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden"
                          >
                            {categoryOptions.map((option) => (
                              <div
                                key={option.value}
                                onClick={() => handleCategoryChange(option.value)}
                                className={`px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50 ${
                                  formData.category === option.value ? 'bg-rv-blue/10 text-rv-blue' : ''
                                }`}
                              >
                                {option.label}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-rv-text-primary mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        maxLength={2000}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rv-blue/50 focus:border-rv-blue resize-none"
                        placeholder="Tell us about your needs..."
                      />
                    </div>

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg"
                      >
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <p className="text-sm text-red-600">{error}</p>
                      </motion.div>
                    )}

                    <GradientButton
                      type="submit"
                      className="w-full justify-center mt-6"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </GradientButton>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

