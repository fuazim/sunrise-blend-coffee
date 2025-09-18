import Navbar from '../components/Navbar';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Selection from '../components/sections/Selection';
import Products from '../components/sections/Products';
import Promotion from '@/components/sections/Promotion';
import Discover from '@/components/sections/Discover';
import Subscribe from '@/components/sections/Subscribe';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background Blur - Hero */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[900px] lg:h-[900px] bg-[#8BC5D6] rounded-full blur-[80px] md:blur-[100px] lg:blur-[120px] opacity-60 -translate-x-1/2 -translate-y-1/2 z-0"></div>
      
      {/* Background Blur - About */}
      <div className="absolute top-[60%] right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] bg-gradient-to-br from-[#F2BC7D] via-[#B07319] to-[#4E340C] rounded-full blur-[80px] md:blur-[100px] lg:blur-[120px] opacity-40 translate-x-1/4 -translate-y-1/2 z-0"></div>
      
      <Navbar />
      <Hero />
      <About />
      <Selection />
      <Products />

      {/* Local blur wrapper to highlight Promotion + Discover without affecting Subscribe */}
      <div className="relative">
        <div className="pointer-events-none absolute -top-24 left-[-120px] w-[380px] h-[380px] md:w-[520px] md:h-[520px] bg-[#8BC5D6] rounded-full blur-[100px] md:blur-[140px] opacity-40"></div>
        <div className="pointer-events-none absolute bottom-[-160px] left-[-80px] w-[320px] h-[320px] md:w-[460px] md:h-[460px] bg-[#8BC5D6] rounded-full blur-[90px] md:blur-[130px] opacity-35"></div>
        <Promotion />
        <Discover />
      </div>

      <Subscribe />
      <Footer />
    </div>
  );
}


