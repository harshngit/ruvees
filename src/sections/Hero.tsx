import { motion } from 'framer-motion'
import {
  Monitor,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import { GradientButton } from '@/components/GradientButton'
import { GradientText } from '@/components/GradientText'
import { useInquiryModal } from '@/context/InquiryModalContext'

const featureBadges = [
  { icon: Sparkles, label: 'AI Driven Solutions' },
  { icon: Monitor, label: 'Modern Technology' },
  { icon: TrendingUp, label: 'Scalable Growth' },
  { icon: Target, label: 'Results Focused' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export function Hero() {
  const { openModal } = useInquiryModal()
  return (
    <section className="relative overflow-hidden bg-[#010520]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(29,80,230,0.12),transparent_24%),radial-gradient(circle_at_70%_30%,rgba(137,62,255,0.12),transparent_24%),linear-gradient(180deg,rgba(2,9,46,0.3),rgba(0,6,38,1))]" />
      <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(rgba(82,121,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(82,121,255,0.05)_1px,transparent_1px)] [background-size:88px_88px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-12 pt-24 sm:px-6 lg:px-10 lg:pb-10 lg:pt-24">
        <div className="grid items-center gap-10 lg:min-h-[680px] lg:grid-cols-[0.78fr_1.22fr]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[31rem] lg:pl-2"
          >
            <motion.h1
              variants={itemVariants}
              className="text-[2.2rem] font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-[2.9rem] lg:text-[3.25rem]"
            >
              AI-Powered Digital
              <br />
              Solutions for
              <br />
              <GradientText className="inline-block">Modern Businesses</GradientText>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-[28rem] text-[1.08rem] leading-8 text-[#d6dcfa]"
            >
              RuVees helps businesses grow through AI advertising, custom software,
              mobile apps, websites and industry specific digital solutions.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-4">
              <GradientButton className="rounded-2xl px-8 py-3.5 text-sm shadow-[0_16px_32px_rgba(108,94,255,0.28)]" onClick={() => openModal('Explore Solutions')}>
                Explore Solutions
              </GradientButton>
              <button className="inline-flex items-center rounded-2xl border border-[#2c3d8f] bg-[rgba(8,15,56,0.86)] px-7 py-3.5 font-semibold text-sm text-white shadow-[inset_0_0_0_1px_rgba(97,120,255,0.12)] transition-all duration-200 hover:border-[#6c5eff] hover:bg-[#101856]" onClick={() => openModal('Contact Us')}>
                Contact Us
              </button>
            </motion.div>

            <motion.div
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4"
              variants={containerVariants}
            >
              {featureBadges.map((badge) => (
                <motion.div
                  key={badge.label}
                  variants={itemVariants}
                  className="flex items-center gap-3 text-[#eef2ff]"
                >
                  <badge.icon className="h-5 w-5 shrink-0 text-[#8c73ff]" />
                  <span className="text-sm font-medium leading-5 text-[#d5daf8]">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="relative w-full max-w-[760px] lg:mr-[-2.25rem]">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 pt-2 lg:pt-0"
              >
                <img
                  src="/assets/hero-infinity.jpeg"
                  alt="AI-powered services infinity loop"
                  className="w-full object-contain"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
