import Image from 'next/image';

export default function Discover() {
  return (
    <section className="py-12 md:py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-[10px]">
          <div className="w-full md:w-[676px] md:h-[496px] flex flex-col justify-center text-center md:text-left">
            <h2 className="font-livvic font-semibold text-[32px] md:text-[40px] leading-snug text-[#4A321A]">
              Discover the Heart of
              <br/>
              Coffee Morning
            </h2>
            <p className="mt-6 text-2xl font-livvic italic text-gray-800 leading-relaxed hidden md:block">
              Step into our cozy coffee haven and experience the ambiance, aroma, and community that make Coffee Morning
              special. Located in the heart of London, our coffee shop is more than just a place to grab a cup of coffee -
              it's a gathering spot for coffee lovers, friends, and neighbors.
            </p>
          </div>

          <div className="w-full md:w-[676px] h-[320px] md:h-[496px] overflow-hidden rounded-[40px]">
            <Image
              src="/image/coffee-bean-fresh.png"
              alt="Inviting coffee shop interior"
              width={676}
              height={496}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          <p className="mt-[10px] text-2xl font-livvic italic text-gray-800 leading-relaxed text-center md:hidden">
            Step into our cozy coffee haven and experience the ambiance, aroma, and community that make Coffee Morning
            special. Located in the heart of London, our coffee shop is more than just a place to grab a cup of coffee -
            it's a gathering spot for coffee lovers, friends, and neighbors.
          </p>
        </div>
      </div>
    </section>
  );
}



