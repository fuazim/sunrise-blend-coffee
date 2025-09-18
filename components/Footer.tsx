import Link from 'next/link';

const footerLinks = [
  {
    title: 'COMPANY',
    items: [
      { label: 'Location', href: '#' },
      { label: 'Career', href: '#' }
    ]
  },
  {
    title: 'ABOUT US',
    items: [
      { label: 'Our Brand', href: '#' },
      { label: 'Our Coffee', href: '#' },
      { label: 'Our Farms', href: '#' },
      { label: 'Brew Guides', href: '#' }
    ]
  },
  {
    title: 'SOCIALS',
    items: [
      { label: 'Instagram', href: '#' },
      { label: 'YouTube', href: '#' },
      { label: 'Twitter', href: '#' },
      { label: 'LinkedIn', href: '#' }
    ]
  }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col xl:flex-row gap-12 xl:gap-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 flex-1">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-4">
                <h4 className="text-sm font-semibold tracking-[0.25em] text-gray-700">
                  {section.title}
                </h4>
                <ul className="space-y-3 text-gray-800">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-base font-livvic hover:text-[#A1D8E9] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="w-full xl:w-[360px] space-y-6">
            <p className="text-base font-livvic leading-relaxed text-gray-700">
              Join our community of coffee lovers and never miss out on the latest updates, exclusive offers, and special promotions.
            </p>
            <form className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-lg border border-[#D4D4D4] bg-white px-4 py-3 text-base text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#A1D8E9]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#A1D8E9] px-6 py-3 text-base font-semibold text-gray-800 hover:bg-[#5A5A5A] hover:text-white transition-colors duration-200"
              >
                Submit
              </button>
            </form>
            <p className="text-sm text-gray-500">© {currentYear} Sunrise Blend</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
