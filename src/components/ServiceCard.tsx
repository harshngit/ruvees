import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  delay?: number
}

export function ServiceCard({ icon: Icon, title, description, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-rv-text-primary">{title}</h3>
      <p className="mt-2 text-sm text-rv-text-secondary leading-relaxed flex-grow">{description}</p>
      <a
        href="#"
        className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-rv-blue hover:underline"
      >
        Learn More <span aria-hidden="true">&rarr;</span>
      </a>
    </motion.div>
  )
}
