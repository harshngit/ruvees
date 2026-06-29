import { motion } from 'framer-motion'
import { useCountUp } from '@/hooks/useCountUp'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import type { LucideIcon } from 'lucide-react'

interface StatCounterProps {
  icon: LucideIcon
  end: number
  suffix?: string
  prefix?: string
  label: string
  delay?: number
}

export function StatCounter({
  icon: Icon,
  end,
  suffix = '',
  prefix = '',
  label,
  delay = 0,
}: StatCounterProps) {
  const [ref, isInView] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.3 })
  const count = useCountUp({
    end,
    suffix,
    prefix,
    enabled: isInView,
    duration: 2000,
    delay: delay + 200,
  })

  return (
    <motion.div
      ref={ref}
      className="flex min-h-[164px] flex-col items-center justify-center rounded-2xl border border-[#efedf8] bg-[#fbfbff] px-6 py-8 text-center shadow-[0_14px_40px_rgba(116,104,255,0.06)]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#e5e2fb] bg-white">
        <Icon className="h-6 w-6 text-[#6b63ff]" />
      </div>
      <div className="text-4xl font-bold tracking-tight text-[#4f6af7]">{count}</div>
      <div className="mt-2 text-sm font-medium text-[#2a3145]">{label}</div>
    </motion.div>
  )
}
