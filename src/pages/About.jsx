import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="bg-gray-50 mt-[80px] px-6 md:px-20">
        <div className="grid md:grid-cols-2 items-center gap-10">
          {/* Left Content */}
          <div>
            <p className="text-[#0C6967] text-5xl font-[cursive] mb-4">
              About Us
            </p>

            <p className="text-gray-500 tracking-widest text-sm mb-2">
              WE PRIDE OURSELF ON
            </p>

            <h2 className="text-3xl font-bold text-gray-900 leading-snug">
              <span className="text-[#D95103]">Our authentic momo recipes</span>
              <br />
              passed down through generations
            </h2>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">
            <div className="absolute w-72 h-72 bg-[#0C6967] rounded-full -z-10"></div>
            <img
              src="/woman.png"
              alt="Chef"
              className="w-72 h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* ===== PROCESS SECTION ===== */}
      <section className="relative">
        <div className="relative h-[400px]">
          <img
            src="/black bg.png"
            alt="Kitchen Process"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60 flex flex-col justify-center px-10 md:px-32 text-white">
            <h2 className="text-3xl font-bold mb-3">
              Process behind the making
            </h2>
            <p className="mb-6 max-w-lg">
              See how we make momos that you love from only the best ingredients
              and traditional cooking techniques.
            </p>

            <button className="bg-[#0C6967] hover:bg-[#095a58] px-6 py-3 rounded-full w-fit transition">
              ▶ Watch the Video
            </button>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20 px-6 md:px-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Our momos are{" "}
              <span className="text-[#D95103]">made with love</span>
            </h3>

            <p className="text-gray-600 mb-6">
              Every momo is handcrafted with care and passion. Our chefs ensure
              that each bite brings authentic flavors and fresh ingredients
              together in perfect harmony.
            </p>
          </div>
          <div className="relative w-fit">
            {/* Tattoo Man Image */}
            <img
              src="/tatoo-man.jpg"
              alt="Cooking"
              className="rounded-lg shadow-lg"
            />

            {/* White Momo Decorative Image */}
            <img
              src="/white-momo.png"
              alt="Momo"
              className="absolute top-1/2 -left-8  w-32 drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/blur-girl.jpg"
              alt="Serving Momos"
              className="rounded-lg shadow-lg w-[552px] h-[448px] "
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Taste the difference with{" "}
              <span className="text-[#D95103]">our handcrafted momos</span>
            </h3>

            <p className="text-gray-600 mb-6">
              Our handcrafted momos are prepared using traditional recipes
              combined with modern culinary techniques to deliver unforgettable
              flavors.
            </p>
          </div>
        </div>
      </section>

      {/* ===== TRADITION SECTION ===== */}
      <section className="bg-gray-50 py-20 px-6 md:px-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Our momos are the perfect{" "}
              <span className="text-[#D95103]">
                blend of tradition and innovation
              </span>
            </h3>

            <p className="text-gray-600">
              We honor our roots while embracing creativity. Our innovative
              flavors and traditional techniques create a truly unique dining
              experience.
            </p>
          </div>

          <div className="relative">
            <img
              src="/smily boy.jpg"
              alt="Innovation"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* team section */}
      <section className="py-20 px-6 md:px-20">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet Our Dedicated Team
          </h2>
          <p className="text-gray-600">
            Our talented team members who deliver only the best results
          </p>
        </div>

        {/* Images Row */}
        <div className="flex flex-col md:flex-row justify-center gap-12">
          <img
            src="/chef1.jpg"
            alt="Head Chef"
            className="rounded-lg w-[360px] h-[450px] object-cover shadow-lg"
          />

          <img
            src="/chef2.jpg"
            alt="Assistant Chef"
            className="rounded-lg w-[360px] h-[450px] object-cover shadow-lg"
          />

          <img
            src="/chef3.jpg"
            alt="Assistant Chef"
            className="rounded-lg w-[360px] h-[450px] object-cover shadow-lg"
          />
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
