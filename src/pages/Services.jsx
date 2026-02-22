import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <>
      <Navbar />
      <section className="pt-6 pb-12 px-6 md:px-20 bg-white">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Text Content */}
          <div className="flex-1 space-y-4">
            <p className="font-allura text-2xl md:text-3xl text-[#0C6967]">
              Our Services
            </p>

            <p className="text-gray-500 text-sm md:text-base uppercase tracking-widest">
              KNOWING OUR CUSTOMERS NEEDS
            </p>

            <h4 className="text-lg md:text-2xl font-semibold leading-snug">
              <span className="text-[#D95103]">
                We're more than just momos.
              </span>{" "}
              We're a full-service dining experience.
            </h4>
          </div>

          {/* Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="/servicepg1.png"
              alt="Chef"
              className="rounded-lg shadow-lg w-full max-w-md object-cover"
            />
          </div>
        </div>
      </section>
      <section className="relative">
        <div className="relative h-[400px]">
          <img
            src="/black bg.png"
            alt="Kitchen Process"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60 flex flex-col justify-center px-10 md:px-32 text-white">
            <h2 className="text-3xl font-bold mb-3">Dine With Us</h2>
            <p className="mb-6 max-w-lg">
              Enjoy our momos in the comfort of your own home with our delivery
              services
            </p>

            <button className="bg-[#0C6967] hover:bg-[#095a58] px-6 py-3 rounded-full w-fit transition">
              ▶ Watch the Video
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10 bg-white">
        <div className="flex-1 space-y-6">
          <img
            src="/partylogo.png"
            alt="Party Logo"
            className="w-16 h-16 object-contain"
          />
          <h4 className="text-2xl font-semibold text-gray-900">
            Private Party
          </h4>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed">
            Create unforgettable memories with our exclusive private party
            experience. Authentic flavors, elegant setup, and dedicated service
            — perfectly crafted for your celebration.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg shadow-md mt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* QR Text */}
              <div className="space-y-2">
                <h5 className="text-[#0C6967] font-medium text-lg">
                  Scan the QR code
                </h5>
                <p className="text-gray-400 text-sm">
                  You can also check about the service
                </p>
              </div>

              {/* QR Image */}
              <img
                src="/qr.png"
                alt="QR code"
                className="w-32 h-32 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Party Image */}
        <div className="flex-1 flex justify-center md:justify-end h-[400px]">
          <img
            src="/party image.png"
            alt="Party"
            className="w-full max-w-md rounded-lg shadow-lg object-cover"
          />
        </div>
      </section>
      <section className="py-12 px-6 md:px-20 bg-white">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Column: Party Image */}
          <div className="flex-1 flex justify-center md:justify-start h-[400px]">
            <img
              src="/party image2.png"
              alt="Party"
              className="w-full max-w-md h-full rounded-lg shadow-lg object-cover"
            />
          </div>

          {/* Right Column: Catering Content */}
          <div className="flex-1 space-y-6">
            <img
              src="/cheflogo.png"
              alt="Chef Logo"
              className="w-16 h-16 object-contain"
            />

            <h4 className="text-2xl font-semibold text-gray-900">Catering</h4>

            <p className="text-gray-500 text-base md:text-lg leading-relaxed">
              Make your special moments unforgettable with our delicious momo
              catering! Whether it’s a birthday party, corporate event, wedding,
              or family gathering, we bring freshly prepared momos straight to
              your venue.
            </p>

            {/* QR Section */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md mt-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                {/* QR Text */}
                <div className="space-y-2">
                  <h5 className="text-[#0C6967] font-medium text-lg">
                    Scan the QR code
                  </h5>
                  <p className="text-gray-400 text-sm">
                    You can also check about the service
                  </p>
                </div>

                {/* QR Image */}
                <img
                  src="/qr.png"
                  alt="QR code"
                  className="w-32 h-32 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </>
  );
};

export default Services;
