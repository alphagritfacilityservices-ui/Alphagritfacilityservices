import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Services from '../components/Services'
import ImageGallery from '../components/ImageGallery'
import WhyUs from '../components/WhyUs'
import Industries from '../components/Industries'
import CTABanner from '../components/CTABanner'

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Services />
      <ImageGallery />
      <WhyUs />
      <Industries />
      <CTABanner />
    </main>
  )
}
