import { motion } from 'framer-motion'
import { Briefcase, Users, Globe, Star } from 'lucide-react'
import { SectionLabel } from '@/components/SectionLabel'
import { GradientText } from '@/components/GradientText'
import { GradientButton } from '@/components/GradientButton'
import { StatCounter } from '@/components/StatCounter'
import { useInquiryModal } from '@/context/InquiryModalContext'

const stats = [
  { icon: Briefcase, end: 100, suffix: '+', label: 'Projects Delivered' },
  { icon: Users, end: 50, suffix: '+', label: 'Happy Clients' },
  { icon: Globe, end: 20, suffix: '+', label: 'Industries Served' },
  { icon: Star, end: 98, suffix: '%', label: 'Client Satisfaction' },
]

export function MissionStats() {
  const { openModal } = useInquiryModal()
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 xl:grid-cols-[0.9fr_1.6fr]">
          {/* Left Column - Mission Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel text="WHY CHOOSE RUVEES?" />
            <h2 className="mt-3 max-w-sm text-4xl font-bold leading-[1.1] text-rv-text-primary sm:text-5xl">
              Your Growth is
              <br />
              Our <GradientText>Mission</GradientText>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-rv-text-secondary">
              We combine creativity, technology and AI to build digital solutions
              that drive real results for your business.
            </p>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <GradientButton className="px-10 py-2.5 shadow-[0_10px_30px_rgba(108,94,255,0.24)]" onClick={() => openModal('Let\'s Work Together')}>
                Let&apos;s Work Together
              </GradientButton>
            </motion.div>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <StatCounter
                key={stat.label}
                icon={stat.icon}
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
