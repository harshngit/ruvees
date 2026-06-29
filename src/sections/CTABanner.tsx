import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useInquiryModal } from '@/context/InquiryModalContext'

export function CTABanner() {
  const { openModal } = useInquiryModal()
  return (
    <section className="py-10 gradient-bg-horizontal">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Ready to Start Your Project?
            </h3>
            <p className="mt-1 text-white/80">
              Let&apos;s build something amazing together.
            </p>
          </div>

          <motion.button
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-white text-rv-blue hover:shadow-lg transition-all duration-200 cursor-pointer group flex-shrink-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openModal('Get In Touch Today')}
          >
            Get In Touch Today
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
