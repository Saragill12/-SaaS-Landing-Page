import Navbar from "@/app/sections/Navbar";
import Hero from '@/app/sections/Hero'
import LogoTricker from '@/app/sections/LogoTicker'
import Introduction from '@/app/sections/Introduction'
import Features from '@/app/sections/Features'
import Integrations from '@/app/sections/Integrations'
import Faqs from '@/app/sections/Faqs'
import CallToAction from "@/app/sections/CallToAction";
import Footer from "@/app/sections/Footer";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <LogoTricker/>
      <Introduction/>
      <Features/>
      <Integrations/>
      <Faqs/>
      <CallToAction/>
      <Footer/>
    </main>
  );
}
