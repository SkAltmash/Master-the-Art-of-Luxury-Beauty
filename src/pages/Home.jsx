import Hero from "../components/Hero"
import GallerySection from "../components/GallerySection"
import WhyChooseUs from "../components/WhyChooseUs"
import CTABanner from "../components/CTA"

function Home() {
  return (
  <div>
  <Hero />
  <GallerySection compact />
  <WhyChooseUs />
  <CTABanner />
  </div>
  )
}

export default Home
