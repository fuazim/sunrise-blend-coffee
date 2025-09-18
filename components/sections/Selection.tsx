import Image from 'next/image';

export default function Selection() {
  return (
    <section className="py-8 md:py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-12 md:space-y-20">
          {/* Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-livvic text-gray-800 text-center">
            Our Selection of Premium Coffee
          </h2>

          {/* Coffee Types */}
          <div className="flex flex-row gap-4 md:gap-10 items-center justify-center px-4 sm:px-6">
            {/* Whole Beans */}
            <div className="w-[140px] h-[140px] md:w-[254px] md:h-[254px] border border-[#B07319] rounded-[40px] flex flex-col items-center justify-center space-y-4 hover:shadow-lg hover:shadow-[#B07319] transition-shadow duration-200">
              <Image
                src="/image/whole-beans.svg"
                alt="Whole Beans"
                width={105}
                height={130}
                className="w-12 h-16 md:w-20 md:h-24"
              />
              <span className="text-sm md:text-lg font-livvic text-gray-800">Whole Beans</span>
            </div>

            {/* Ground Coffee */}
            <div className="w-[140px] h-[140px] md:w-[254px] md:h-[254px] border border-[#B07319] rounded-[40px] flex flex-col items-center justify-center space-y-4 hover:shadow-lg hover:shadow-[#B07319] transition-shadow duration-200">
              <Image
                src="/image/ground-coffee.svg"
                alt="Ground Coffee"
                width={118}
                height={118}
                className="w-12 h-12 md:w-20 md:h-20"
              />
              <span className="text-sm md:text-lg font-livvic text-gray-800">Ground Coffee</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xl md:text-2xl font-livvic text-gray-800 text-center max-w-4xl leading-relaxed">
            Our whole beans are then expertly roasted in small batches to preserve their unique flavor profiles and aromas, giving you a truly exceptional coffee experience.
          </p>
        </div>
      </div>
    </section>
  );
}
