import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import MainSection from './components/MainSection'
import Navbar from './components/Navbar'
import SubscribeEmail from './components/SubscribeEmail'

export default function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <div className="flex flex-col relative z-10">
        <MainSection />
        <SubscribeEmail />
        <Footer />
      </div>
    </div>
  )
}
