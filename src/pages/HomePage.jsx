import HeroSection from '../components/home/HeroSection'
import PopularCategories from '../components/home/PopularCategories'
import ServicesGrid from '../components/home/ServicesGrid'
import HowItWorks from '../components/home/HowItWorks'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Testimonials from '../components/home/Testimonials'

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <PopularCategories />
      <ServicesGrid limit={6} />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
    </div>
  )
}

export default HomePage