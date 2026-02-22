import React from "react";
import Navbar from "./Navbar";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 md:px-20 relative">
        {/* Text Content */}
        <div className="flex flex-col gap-6 md:gap-12 items-start text-center md:text-left md:flex-1">
          <h3 className="text-gray-400 text-lg md:text-xl">Restaurant</h3>

          <h1 className="font-bold text-4xl md:text-[61px] text-[#101828]">
            The{" "}
            <span className="text-white bg-[url(/text-bg.png)] bg-cover inline-block px-2">
              # One
            </span>
          </h1>

          <h1 className="font-bold text-4xl md:text-[61px]">
            Momo{" "}
            <span className="text-[#D95103] text-4xl md:text-[61px]">
              Restaurant
            </span>
          </h1>

          <p className="text-base md:text-lg">
            More than{" "}
            <span className="text-[#D95103] font-bold">20+ Varieties</span> of
            momo available for you
          </p>

          <button className="bg-[#0C6967] text-white px-5 py-2 rounded-full font-semibold flex items-center gap-2 mt-4 md:mt-6">
            Explore Food Menu
            <FaArrowRight />
          </button>
        </div>

        {/* Image */}
        <div className="md:flex-1 flex justify-center items-center">
          <img
            src="/hero-image.png"
            alt="Hero Image"
            className="w-full max-w-md md:max-w-lg h-auto object-contain z-2 relative"
          />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
          {/* Image */}
          <div className="flex-1 flex justify-center mb-8 md:mb-0">
            {/* Image */}
            <div className="flex-1 flex justify-center mb-8 md:mb-0">
              <div className="relative">
                {/* Background Image - 75% height of man */}
                <img
                  src="/man-bg.png"
                  alt="Background"
                  className="absolute w-64 md:w-[456px] h-[400px] md:h-[400px] object-cover z-0"
                  // 448px is 75% of 598px (original man height)
                />
                {/* Man Image */}
                <img
                  src="/man.png"
                  alt="Man"
                  className="relative z-10 w-56 md:w-[400px] h-[445px] md:h-[445px] object-contain"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-[#101828]">
              Why Customers <span className="text-[#D95103]">Choose Us?</span>
            </h2>

            <p className="text-gray-500 mt-4 md:mt-6 leading-relaxed text-base md:text-lg">
              We are committed to providing you with the best dining experience
              possible. Here are some reasons why you should choose us:
            </p>

            <button className="mt-6 md:mt-8 bg-[#0C6967] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2">
              Explore Our Story
              <FaArrowRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
