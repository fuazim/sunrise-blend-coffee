import Image from "next/image";

export default function Subscribe() {
  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-[#D8F1FB] rounded-[60px] px-6 py-10 md:px-12 md:py-16">
          <div className="w-full md:w-[380px] lg:w-[420px] overflow-hidden rounded-[40px]">
            <Image
              src="/image/coffee-bean-roast.png"
              alt="Curated coffee subscription"
              width={420}
              height={420}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          <div className="w-full md:flex-1 text-left space-y-6">
            <div className="space-y-3">
              <h3 className="font-literata text-[30px] md:text-[40px] leading-tight text-[#2F2F2F]">
                Never Run Out of Your
                <br className="hidden md:block" />
                Favorite Coffee
              </h3>
              <p className="font-livvic text-[22px] md:text-[26px] font-semibold text-[#2A2A2A]">
                Subscribe to Coffee Morning
              </p>
              <p className="font-livvic text-[18px] md:text-[20px] leading-relaxed text-[#3F3F3F]">
                Enjoy fresh, delicious coffee delivered right to your doorstep with our convenient subscription service
              </p>
            </div>

            <div className="space-y-4 text-left">
              {[
                {
                  title: "Always Fresh",
                  description: "Freshly roasted coffee delivered to you on a schedule that fits your needs."
                },
                {
                  title: "Customizable",
                  description: "Choose your preferred coffee type, grind size, and delivery frequency."
                },
                {
                  title: "Exclusive Perks",
                  description: "Enjoy special discounts and early access to new blends and limited editions."
                },
                {
                  title: "Convenience",
                  description: "No need to reorder, your coffee arrives automatically."
                }
              ].map((item) => (
                <div key={item.title} className="font-livvic text-[18px] md:text-[20px] text-[#2E2E2E]">
                  <p className="font-semibold">{item.title}</p>
                  <p className="leading-relaxed text-[#4A4A4A]">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button className="bg-[#4e96ac] text-white font-semibold text-lg px-8 py-4 rounded-lg hover:bg-[#5A5A5A] hover:text-white transition-colors duration-200 w-full md:w-auto h-[68px]">
                Subscribe our coffee
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


