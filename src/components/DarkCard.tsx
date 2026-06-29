import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface DarkCardProps {
  phase: string
  title: string
  items: string[]
  delay?: number
}

export function DarkCard({ phase, title, items, delay = 0 }: DarkCardProps) {
  return (
    <motion.div
      className="bg-white/5 border border-white/10 rounded-xl p-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full gradient-bg text-white mb-3">
        {phase}
      </span>
      <h4 className="text-white font-semibold mb-4">{title}</h4>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-rv-text-light">
            <Check className="w-4 h-4 text-rv-success flex-shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
