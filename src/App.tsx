
import { InquiryModalProvider } from '@/context/InquiryModalContext'
import { InquiryFormModal } from '@/components/InquiryFormModal'
import { Navbar } from '@/sections/Navbar'
import { Hero } from '@/sections/Hero'
// import { AboutUs } from '@/sections/AboutUs'
import { CoreServices } from '@/sections/CoreServices'
import { BSmartPlatform } from '@/sections/BSmartPlatform'
import { Industries } from '@/sections/Industries'
import { FutureRoadmap } from '@/sections/FutureRoadmap'
import { MissionStats } from '@/sections/MissionStats'
import { CTABanner } from '@/sections/CTABanner'
import { Footer } from '@/sections/Footer'

export default function App() {
  return (
    <InquiryModalProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          {/* <AboutUs /> */}
          <CoreServices />
          <BSmartPlatform />
          <Industries />
          <FutureRoadmap />
          <MissionStats />
          <CTABanner />
        </main>
        <Footer />
        <InquiryFormModal />
      </div>
    </InquiryModalProvider>
  )
}
