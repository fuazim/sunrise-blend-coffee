import Image from 'next/image';

export default function About() {
  return (
    <section className="py-8 md:py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images - Second on mobile, first on desktop */}
          <div className="flex flex-col lg:flex-row gap-5 justify-center items-center order-2 lg:order-1">
            <div className="relative">
              <Image
                src="/image/coffee-bean-fresh.png"
                alt="Fresh coffee beans"
                width={338}
                height={264}
                className="w-[338px] h-[264px] object-cover rounded-[62px]"
              />
            </div>
            <div className="relative">
              <Image
                src="/image/coffee-bean-roast.png"
                alt="Roasted coffee beans"
                width={338}
                height={264}
                className="w-[338px] h-[264px] object-cover rounded-[62px]"
              />
            </div>
          </div>

          {/* Text - First on mobile, second on desktop */}
          <div className="text-center lg:text-left order-1 lg:order-2">
            <p className="text-2xl font-livvic italic text-gray-800 leading-relaxed">
              Coffee Morning, we believe that great coffee starts with the finest beans and a passion for perfection. Founded with a love for the rich, aromatic experience that only expertly crafted coffee can provide, we are dedicated to bringing you the highest quality beans and ground coffee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
