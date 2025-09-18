import Image from 'next/image';

export default function Promotion() {
  return (
    <section className="py-12 md:py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-stretch gap-[10px]">
          <div className="w-full md:w-[676px]">
            <Image
              src="/image/coffee-bean-roast.png"
              alt="Freshly roasted coffee beans"
              width={676}
              height={496}
              className="w-full md:w-[676px] h-[320px] md:h-[496px] object-cover rounded-[40px]"
              priority
            />
          </div>

          <div className="w-full md:w-[676px] md:h-[496px] bg-[#CBE9F5] rounded-[40px] px-8 md:px-12 py-10 md:py-14 flex">
            <div className="flex flex-col justify-center gap-6 text-left text-[#4A321A] font-literata w-full">
              <h3 className="text-[48px] md:text-[64px] leading-tight">
                Limited
                <br />
                Time
                <br />
                Offer!
              </h3>

              <div className="flex items-baseline gap-3">
                <p className="text-[72px] md:text-[96px] lg:text-[120px] font-bold leading-none">50%</p>
                <span className="text-[20px] md:text-[28px] tracking-[0.4em] uppercase">Off</span>
              </div>

              <p className="text-[22px] md:text-[32px] leading-snug">
                Use Code: <span className="font-semibold">COFFEE20</span> at Checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

