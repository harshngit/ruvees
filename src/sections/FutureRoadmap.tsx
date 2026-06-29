import { motion } from 'framer-motion'
import {
  Bot,
  Check,
  CircleUserRound,
  Cog,
  Crown,
  Drone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionLabel } from '@/components/SectionLabel'
import { GradientText } from '@/components/GradientText'
import { GradientButton } from '@/components/GradientButton'
import { useInquiryModal } from '@/context/InquiryModalContext'

const phases: {
  phase: string
  shortTitle: string
  title: string
  items: string[]
  icon: LucideIcon
  accent: string
}[] = [
  {
    phase: 'PHASE 1',
    shortTitle: 'Current',
    title: 'Current',
    items: [
      'AI Advertising Solutions',
      'Mobile Apps',
      'Websites',
      'Web Applications',
      'Industry Software',
      'BSmart Platform',
    ],
    icon: Bot,
    accent: 'text-[#74a9ff] border-[#2d6cff]',
  },
  {
    phase: 'PHASE 2',
    shortTitle: 'Next',
    title: 'AI-Powered Advertising Network',
    items: [
      'Context-aware advertising',
      'Personalized recommendations',
      'Intelligent brand targeting',
      'AI content generation',
    ],
    icon: CircleUserRound,
    accent: 'text-[#38d8d8] border-[#19d5cb]',
  },
  {
    phase: 'PHASE 3',
    shortTitle: 'Future',
    title: 'Smart Commerce Ecosystem',
    items: [
      'Creator commerce',
      'Social selling',
      'AI-driven product discovery',
      'Automated marketing',
    ],
    icon: Cog,
    accent: 'text-[#6eb0ff] border-[#4198ff]',
  },
  {
    phase: 'PHASE 4',
    shortTitle: 'Long-Term Vision',
    title: 'Autonomous AI Logistics',
    items: [
      'Drone delivery systems',
      'AI route optimization',
      'Computer vision navigation',
      'Automated fulfillment',
      'Smart logistics networks',
    ],
    icon: Crown,
    accent: 'text-[#d279ff] border-[#b452ff]',
  },
]

export function FutureRoadmap() {
  const { openModal } = useInquiryModal()
  return (
    <section className="relative overflow-hidden bg-[#020927] py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(46,97,255,0.14),transparent_26%),radial-gradient(circle_at_76%_32%,rgba(176,78,255,0.12),transparent_24%)]" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="OUR FUTURE ROADMAP" light />
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Building the Future with <GradientText>AI & Innovation</GradientText>
          </h2>
        </motion.div>

        <div className="relative mt-12">
          <div className="absolute left-[12.5%] right-[12.5%] top-[50%] hidden h-px -translate-y-1/2 bg-[linear-gradient(90deg,rgba(74,130,255,0.2),rgba(145,181,255,0.55),rgba(74,130,255,0.2))] lg:block" />

          <div className="grid gap-6 lg:grid-cols-4">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.phase}
                className="relative rounded-2xl border border-[#23356a] bg-[linear-gradient(180deg,rgba(15,24,59,0.92),rgba(8,14,39,0.94))] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.28)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                {index < phases.length - 1 ? (
                  <div className="absolute -right-[19px] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#355dac] bg-[#0f1f53] lg:flex">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8ed3ff]" />
                  </div>
                ) : null}

                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border bg-[rgba(255,255,255,0.03)] ${phase.accent}`}
                  >
                    <phase.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9aa9df]">
                      {phase.phase}
                    </div>
                    <div className="mt-1 text-xl font-semibold text-white">
                      {phase.shortTitle}
                    </div>
                  </div>
                </div>

                <h3 className="mt-5 text-[1.55rem] font-semibold leading-tight text-white">
                  {phase.title}
                </h3>

                <ul className="mt-5 space-y-2.5">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#d4dbff]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#78e0c2]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-8 grid items-center gap-6 rounded-2xl border border-[#223464] bg-[linear-gradient(180deg,rgba(12,18,48,0.95),rgba(9,14,38,0.95))] px-6 py-6 shadow-[0_18px_48px_rgba(0,0,0,0.25)] lg:grid-cols-[1.2fr_auto]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#334a97] bg-[rgba(111,93,255,0.06)]">
              <Drone className="h-9 w-9 text-[#8b7bff]" />
            </span>
            <p className="max-w-3xl text-base leading-8 text-[#d5dcff]">
              Our long-term vision is to build autonomous delivery networks using
              drones, generative AI and advanced robotics to connect businesses and
              customers faster than ever.
            </p>
          </div>

          <div className="lg:justify-self-end">
            <GradientButton className="min-w-[240px] justify-center rounded-2xl px-8 py-4 shadow-[0_18px_36px_rgba(108,94,255,0.28)]" onClick={() => openModal('Explore Future Tech')}>
              Explore Future Tech
            </GradientButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
