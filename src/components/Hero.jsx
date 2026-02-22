import React from "react";
import Navbar from "./Navbar";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <>
      <Navbar></Navbar>
      <section className="h-screen flesx gap-30 justify-center relative">
        <div className="flex justify-center items-center">
          <div className="flex flex-col gap-12  items-start">
            <div>
              <p className=" text-gray-400">Restaurant</p>

              <h1 className="font-bold text-[61px] text-[#101828]">
                The {""}
                <span className="text-white bg-[url(/text-bg.png)]   bg-cover  w-40  ">
                  # One
                </span>
              </h1>
              <h1 className="font-bold text-[61px]">
                Momo{" "}
                <span className="text-[#D95103] text-[61px]">Restaurant</span>
              </h1>
              <p>
                More than{" "}
                <span className="text-[#D95103] font-bold">20+ Varieties</span>{" "}
                of momo available for you
              </p>
            </div>

            <button className="bg-[#0C6967] text-white px-5 py-2 rounded-full font-semibold  flex items-center gap-2">
              Explore Food Menu
              <FaArrowRight />
            </button>
          </div>
          <div>
            <img
              src="/hero-image.png"
              alt="Hero Image"
              className="w-100 h-80 z-2 relative"
            />
            {/* <img
              src="/half-circle.png"
              alt="Half Circle"
              className="w-100 h-auto absolute top-0 right-0 z-1"
            /> */}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <img
                src="/man-bg.png"
                alt="Background"
                className="absolute w-[456px] z-7 h-[600px]"
              />

              <img
                src="/man.png"
                alt="Man"
                className="relative z-10 w-[400px] h-[598px] object-contain"
              />
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-[#101828]">
              Why Customers <span className="text-[#D95103]">Choose Us?</span>
            </h2>

            <p className="text-gray-500 mt-6 leading-relaxed">
              We are committed to providing you with the best dining experience
              possible. Here are some reasons why you should choose us:
            </p>

            <button className="mt-8 bg-[#0C6967]   text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2">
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
