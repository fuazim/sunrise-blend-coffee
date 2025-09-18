import Image from 'next/image';

export default function Hero() {
  return (
    <section className="flex items-center bg-transparent pb-8 md:pb-12 pt-[80px] md:pt-[120px] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image - First on mobile, second on desktop */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              <Image
                src="/image/sunrise-blend-2.png"
                alt="Freshly roasted coffee beans"
                width={703}
                height={731}
                className="w-[350px] h-[365px] md:w-[500px] md:h-[520px] lg:w-[703px] lg:h-[731px] object-cover"
                priority
              />
            </div>
          </div>

          {/* Text Content - Second on mobile, first on desktop */}
          <div className="space-y-8 order-2 lg:order-1">
            <h1 className="text-7xl lg:text-8xl text-gray-800 leading-tight font-livvic">
              <span className="font-normal">Freshly Roasted,</span><br />
              <span className="font-light italic">Perfectly</span> <span className="font-normal">Ground</span>
            </h1>
            
            <button className="bg-[#A1D8E9] text-gray-800 font-semibold text-lg px-8 py-4 rounded-lg hover:bg-[#5A5A5A] hover:text-white transition-colors duration-200 w-full max-w-[850px] h-[68px]">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
