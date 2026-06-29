import { motion } from 'framer-motion'
import { Megaphone, Smartphone, Monitor, Code2, Building2 } from 'lucide-react'
import { SectionLabel } from '@/components/SectionLabel'
import { GradientText } from '@/components/GradientText'
import { ServiceCard } from '@/components/ServiceCard'
import { GradientButton } from '@/components/GradientButton'
import { useInquiryModal } from '@/context/InquiryModalContext'

const services = [
  {
    icon: Megaphone,
    title: 'AI Advertising Solutions',
    description:
      'AI-generated ad creatives, smart targeting, social campaigns and brand promotion.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'We build high-performance Android & iOS apps for startups and enterprises.',
  },
  {
    icon: Monitor,
    title: 'Website Development',
    description:
      'Modern, fast and SEO friendly websites that build your brand online.',
  },
  {
    icon: Code2,
    title: 'Web Application Development',
    description:
      'Scalable web apps and business systems tailored to your operations.',
  },
  {
    icon: Building2,
    title: 'Industry Solutions',
    description: 'Specialized software solutions for critical industries.',
  },
]

export function CoreServices() {
  const { openModal } = useInquiryModal()
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel text="WHAT WE DO TODAY" />
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-rv-text-primary">
            Our Core <GradientText>Services</GradientText>
          </h2>
          <p className="mt-4 text-rv-text-secondary max-w-2xl mx-auto">
            We build intelligent digital products that help businesses advertise,
            operate and grow.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <GradientButton onClick={() => openModal('View All Services')}>View All Services</GradientButton>
        </motion.div>
      </div>
    </section>
  )
}
