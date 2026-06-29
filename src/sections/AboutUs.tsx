
import { motion } from 'framer-motion'
import { Rocket, Users, Zap, Award } from 'lucide-react'
import { SectionLabel } from '@/components/SectionLabel'
import { GradientText } from '@/components/GradientText'
import { GradientButton } from '@/components/GradientButton'
import { useInquiryModal } from '@/context/InquiryModalContext'

const features = [
  {
    icon: Rocket,
    title: 'Innovation First',
    description: 'We leverage cutting-edge technology and AI to build solutions that drive real business growth.',
  },
  {
    icon: Users,
    title: 'Client-Centric',
    description: 'Your success is our priority. We work closely with you to understand and exceed your expectations.',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable',
    description: 'We deliver high-quality solutions on time, every time, without compromising on performance.',
  },
  {
    icon: Award,
    title: 'Proven Expertise',
    description: 'Years of experience in building digital solutions for businesses across various industries.',
  },
]

export function AboutUs() {
  const { openModal } = useInquiryModal()

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel text="ABOUT US" />
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-rv-text-primary">
            We Are <GradientText>RuVees IT Solutions</GradientText>
          </h2>
          <p className="mt-4 text-rv-text-secondary text-lg leading-relaxed">
            RuVees helps businesses grow through AI advertising, custom software,
            mobile apps, websites and industry specific digital solutions. We combine
            creativity, technology and AI to build digital solutions that drive real results.
          </p>

          {/* Features Grid */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-gray-50 rounded-xl p-5 border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <feature.icon className="w-8 h-8 text-rv-blue mb-3" />
                <h3 className="font-semibold text-rv-text-primary mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-rv-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <GradientButton onClick={() => openModal('About Us')}>
              Learn More About Us
            </GradientButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
