import { motion } from 'framer-motion'
import { Briefcase, Users, User, Check } from 'lucide-react'
import { SectionLabel } from '@/components/SectionLabel'
import { GradientText } from '@/components/GradientText'
import { GradientButton } from '@/components/GradientButton'
import { useInquiryModal } from '@/context/InquiryModalContext'

const featureCards = [
  {
    icon: Briefcase,
    title: 'For Businesses',
    description: 'Advertise your business, reach targeted audiences and increase sales.',
  },
  {
    icon: Users,
    title: 'For Influencers',
    description: 'Promote products, earn commissions and build strong partnerships.',
  },
  {
    icon: User,
    title: 'For Users',
    description: 'Watch ads, discover products and earn exciting rewards.',
  },
]

const featureList = [
  'Social Feed',
  'Product Marketplace',
  'AI Recommendations',
  'Rewards System',
  'Affiliate Marketing',
  'Influencer Marketplace',
  'Digital Wallet',
  'Analytics Dashboard',
]

export function BSmartPlatform() {
  const { openModal } = useInquiryModal()
  return (
    <section id="platform" className="py-20 bg-[#f2f0fe]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Phone Mockups */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/assets/bsmart-phones.jpeg"
                alt="BSmart Platform mobile app"
                className="mx-auto w-full max-w-xl lg:mx-0"
              />
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel text="OUR PLATFORM" />
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-rv-text-primary">
              <GradientText>BSmart</GradientText> Platform
            </h2>
            <p className="mt-4 text-rv-text-secondary">
              The advanced Social Commerce, Advertising & Rewards platform where
              businesses, influencers and users grow together.
            </p>

            {/* Feature Cards */}
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {featureCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                >
                  <card.icon className="w-6 h-6 text-rv-blue mb-2" />
                  <h4 className="font-semibold text-sm text-rv-text-primary">
                    {card.title}
                  </h4>
                  <p className="mt-1 text-xs text-rv-text-secondary">
                    {card.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Feature List */}
            <div className="mt-6 rounded-xl border border-gray-200 bg-white px-4 py-5 shadow-sm">
              <div className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {featureList.map((item, index) => (
                  <motion.div
                    key={item}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border border-[#cfd3ff] bg-[#f6f5ff]">
                      <Check className="h-2.5 w-2.5 text-[#6b63ff]" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-rv-text-secondary">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <GradientButton onClick={() => openModal('Explore BSmart')}>Explore BSmart</GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
