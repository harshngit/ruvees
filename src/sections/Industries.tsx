import { motion } from 'framer-motion'
import {
  GraduationCap,
  HeartPulse,
  UtensilsCrossed,
  ShoppingCart,
  Building,
  Truck,
  Landmark,
  Factory,
  Sprout,
  MoreHorizontal,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionLabel } from '@/components/SectionLabel'
import { GradientText } from '@/components/GradientText'
import { GradientButton } from '@/components/GradientButton'
import { useInquiryModal } from '@/context/InquiryModalContext'

const industries: { icon: LucideIcon; label: string }[] = [
  { icon: GraduationCap, label: 'Education' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: UtensilsCrossed, label: 'Restaurants' },
  { icon: ShoppingCart, label: 'Retail & E-Commerce' },
  { icon: Building, label: 'Real Estate' },
  { icon: Truck, label: 'Logistics' },
  { icon: Landmark, label: 'Finance & FinTech' },
  { icon: Factory, label: 'Manufacturing' },
  { icon: Sprout, label: 'Agriculture' },
  { icon: MoreHorizontal, label: 'More' },
]

export function Industries() {
  const { openModal } = useInquiryModal()
  return (
    <section id="industries" className="py-16 bg-white">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="INDUSTRIES WE SERVE" />
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-rv-text-primary">
            Solutions for <GradientText>Every Industry</GradientText>
          </h2>
        </motion.div>

        {/* Industry Icons */}
        <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.label}
              className="group flex h-[92px] w-[96px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#eceaf6] bg-white px-3 text-center shadow-[0_8px_24px_rgba(111,93,255,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(111,93,255,0.12)] sm:h-[96px] sm:w-[100px] md:w-[102px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <industry.icon
                className={`h-6 w-6 transition-colors ${
                  index === 0
                    ? 'text-[#5c97ff]'
                    : index === 1
                      ? 'text-[#71c9a3]'
                      : index === 2
                        ? 'text-[#ff8e7a]'
                        : index === 3
                          ? 'text-[#ff8568]'
                          : index === 4
                            ? 'text-[#8a79ff]'
                            : index === 5
                              ? 'text-[#59aef6]'
                              : index === 6
                                ? 'text-[#4f7cff]'
                                : index === 7
                                  ? 'text-[#8d7cff]'
                                  : index === 8
                                    ? 'text-[#7bc67e]'
                                    : 'text-[#7383ff]'
                }`}
              />
              <span className="mt-3 text-[11px] font-semibold leading-[1.3] text-[#20263a] sm:text-xs">
                {industry.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <GradientButton className="px-10 py-2.5 text-sm shadow-[0_10px_30px_rgba(108,94,255,0.24)]" onClick={() => openModal('View All Industries')}>
            View All Industries
          </GradientButton>
        </motion.div>
      </div>
    </section>
  )
}
