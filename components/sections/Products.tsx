'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Products() {
  const products = [
    {
      id: 1,
      name: 'SIBARISTICA',
      description: 'Rich Espresso Blend, Velvety Smooth, Premium Arabica Beans',
      image: '/products/sibaristica.png'
    },
    {
      id: 2,
      name: 'LOVE POWDER',
      description: 'Sweet Vanilla, Creamy Texture, Romantic Aroma Experience',
      image: '/products/love-powder.png'
    },
    {
      id: 3,
      name: 'SPECIALTY',
      description: 'Single Origin, Artisan Roasted, Complex Flavor Profile',
      image: '/products/specialty.png'
    },
    {
      id: 4,
      name: 'MANSON BREW',
      description: 'Bold & Intense, Dark Roast, Full Body Experience',
      image: '/products/manson-brew.png'
    },
    {
      id: 5,
      name: 'NEVER SETTLE',
      description: 'Premium Quality, Exceptional Taste, No Compromise Blend',
      image: '/products/never-settle.png'
    },
    {
      id: 6,
      name: 'LAW BREAKERS',
      description: 'Rebel Blend, Unconventional, Bold & Daring Flavor',
      image: '/products/law-breakers.png'
    },
    {
      id: 7,
      name: 'BUNA',
      description: 'Ethiopian Heritage, Fruity Notes, Traditional Craft',
      image: '/products/buna.png'
    },
    {
      id: 8,
      name: 'MAZEVO',
      description: 'Morning Energy, Bright Acidity, Perfect Start Blend',
      image: '/products/mazevo.png'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const productsPerPage = 4;
  const totalSlides = Math.ceil(products.length / productsPerPage);
  const totalMobileSlides = products.length; // Untuk mobile, 1 produk per slide

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % totalMobileSlides);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + totalMobileSlides) % totalMobileSlides);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  return (
    <section className="py-8 md:py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-12 md:space-y-20">
          {/* Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-livvic text-gray-800 text-center">
            Best Seller Coffees
          </h2>

          {/* Products Carousel */}
          <div className="relative w-full">
            {/* Navigation Arrows - Mobile Only */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/3 -translate-y-1/2 z-10 bg-[#A1D8E9] hover:bg-[#8BC5D6] rounded-full p-2 transition-all duration-200 md:hidden"
              aria-label="Previous products"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/3 -translate-y-1/2 z-10 bg-[#A1D8E9] hover:bg-[#8BC5D6] rounded-full p-2 transition-all duration-200 md:hidden"
              aria-label="Next products"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Desktop: All 8 products */}
            <div className="hidden md:block">
              <div className="grid grid-cols-4 w-full gap-y-4">
                {products.map((product, index) => (
                  <div key={product.id} className={`overflow-hidden flex flex-col min-h-[500px] ${index % 4 < 3 ? 'border-r border-[#B9B9B9]/50 pr-4 pl-4' : 'pl-4'}`}>
                    {/* Product Image */}
                    <div className="relative w-full h-[250px] flex justify-center text-center">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={250}
                        height={250}
                        className="w-[250px] h-[250px] object-cover rounded-[40px]"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="p-6 flex flex-col h-full">
                      {/* Product Name */}
                      <h3 className="text-2xl font-literata font-bold text-gray-800 uppercase mb-4">
                        {product.name}
                      </h3>

                      {/* Product Description */}
                      <p className="text-[20px] font-literata italic text-gray-600 leading-relaxed flex-grow">
                        {product.description}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex space-x-2 mt-4">
                        {/* Buy Now Button */}
                        <button className="bg-[#A1D8E9] text-gray-800 font-semibold text-[20px] px-8 py-4 rounded-lg hover:bg-[#5A5A5A] hover:text-white transition-colors duration-200 flex-1 h-[54px] flex items-center justify-center text-center">
                          Buy Now
                        </button>

                        {/* Add To Cart Button */}
                        <button className="w-[54px] h-[54px] border border-[#B07319] rounded-lg flex items-center justify-center hover:bg-[#B07319] hover:text-white transition-colors duration-200 group">
                          <Image
                            src="/image/add-shopping-cart.png"
                            alt="Add to cart"
                            width={24}
                            height={24}
                            className="w-6 h-6 group-hover:brightness-0 group-hover:invert transition-all duration-200"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile: 1 product per slide with animation */}
            <div className="block md:hidden">
              <div className="w-full max-w-sm mx-auto overflow-hidden">
                <div 
                  className="flex transition-transform duration-300 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {products.map((product) => (
                    <div key={product.id} className="overflow-hidden w-full flex-shrink-0 flex flex-col min-h-[500px]">
                      {/* Product Image */}
                      <div className="relative w-full h-[250px] flex justify-center text-center">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={250}
                          height={250}
                          className="w-[250px] h-[250px] object-cover rounded-[40px]"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="p-6 flex flex-col h-full">
                        {/* Product Name */}
                        <h3 className="text-2xl font-literata font-bold text-gray-800 uppercase mb-4">
                          {product.name}
                        </h3>

                        {/* Product Description */}
                        <p className="text-[20px] font-literata italic text-gray-600 leading-relaxed flex-grow">
                          {product.description}
                        </p>

                        {/* Action Buttons */}
                        <div className="flex space-x-2 mt-4">
                          {/* Buy Now Button */}
                          <button className="bg-[#A1D8E9] text-gray-800 font-semibold text-[20px] px-8 py-4 rounded-lg hover:bg-[#5A5A5A] hover:text-white transition-colors duration-200 flex-1 h-[54px] flex items-center justify-center text-center">
                            Buy Now
                          </button>

                          {/* Add To Cart Button */}
                          <button className="w-[54px] h-[54px] border border-[#B07319] rounded-lg flex items-center justify-center hover:bg-[#B07319] hover:text-white transition-colors duration-200 group">
                            <Image
                              src="/image/add-shopping-cart.png"
                              alt="Add to cart"
                              width={24}
                              height={24}
                              className="w-6 h-6 group-hover:brightness-0 group-hover:invert transition-all duration-200"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Dot Indicators - Mobile Only */}
            <div className="flex justify-center mt-6 space-x-1.5 md:hidden">
              {Array.from({ length: products.length }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentSlide 
                      ? 'bg-[#B07319]' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to product ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

