import React from "react";
import Navbar from "../components/Navbar";

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="py-16 px-6 bg-gray-50 mt-[3px]">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[48px] font-[Allura] text-[#0C6967]">
            Our Contact
          </p>

          <p className="text-[#6B788E] text-[16px] mt-2 uppercase">
            Get In Touch
          </p>

          <h4 className="text-2xl font-semibold mt-3 text-gray-800">
            <span className="text-[#0C6967]">Our Friendly Team</span> would love
            to hear from you
          </h4>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Location */}
          <div className="bg-white p-6 rounded-lg shadow-sm flex items-start gap-4 flex-1">
            <img src="/location.png" alt="Location" className="w-10" />
            <div>
              <p className="font-semibold text-[16px] text-[#101828]">
                LOCATION
              </p>
              <p className="italic text-[15px] text-gray-600 mt-1">
                New Baneshwor-41201, Kathmandu, BAGMATI, Nepal
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="bg-white p-6 rounded-lg shadow-sm flex items-start gap-4 flex-1">
            <img src="/phone.png" alt="Phone" className="w-10" />
            <div>
              <p className="font-semibold text-[16px] text-[#101828]">PHONE</p>
              <p className="italic text-[15px] text-gray-600 mt-1">
                <span className="text-[#0C6967] font-semibold">Mobile:</span>{" "}
                (+977) 9862410722 <br />
                (+977) 98624104355
              </p>
              <p className="italic text-[15px] text-gray-600 mt-1">
                <span className="text-[#0C6967] font-semibold">Tel:</span>{" "}
                01-4783972
              </p>
            </div>
          </div>

          {/* Service Time */}
          <div className="bg-white p-6 rounded-lg shadow-sm flex items-start gap-4 flex-1">
            <img src="/servicetime.png" alt="Service" className="w-10" />
            <div>
              <p className="font-semibold text-[16px] text-[#101828]">
                SERVICE TIME
              </p>
              <p className="italic text-[15px] text-gray-600 mt-1">
                <span className="text-[#0C6967] font-semibold">MON-FRI:</span> 8
                AM - 8 PM
              </p>
              <p className="italic text-[15px] text-gray-600 mt-1">
                <span className="text-[#0C6967] font-semibold">SAT-SUN:</span>{" "}
                Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Left Side (Direction) */}
          <div className="flex-1  h-[500px]">
            <img
              src="/direction.png"
              alt="Direction"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Right Side (Form) */}
          <div className="flex-1 h-[550px]">
            <h4 className="text-2xl font-semibold mb-3">
              Contact <span className="text-[#0C6967]">Us</span>
            </h4>

            <p className="text-[#6B788E] mb-6">
              If you have any queries, send us a message. Our friendly team
              would love to hear from you.
            </p>

            <form className="flex flex-col gap-4">
              <div className="flex gap-4">
                <label>
                  First Name
                  <input
                    type="text"
                    placeholder=""
                    className="border p-3 rounded w-full"
                  />
                </label>
                <label>
                  Last Name
                  <input
                    type="text"
                    placeholder=""
                    className="border p-3 rounded w-full"
                  />
                </label>
              </div>
              <label>
                What can we do for you?
                <br></br>
                <select className="border p-3 rounded placeholder:Choose w-full">
                  <option>Deliver Momo</option>
                  <option>Catering Service</option>
                  <option>Bulk Order</option>
                </select>
              </label>
              <label>
                Email
                <br></br>
                <input
                  type="email"
                  placeholder=""
                  className="border p-3 rounded w-full"
                />
              </label>
              <label>
                Phone Number
                <input
                  type="number"
                  placeholder=""
                  className="border p-3 rounded"
                />
              </label>
              <label>
                Message
                <textarea
                  placeholder=""
                  rows="4"
                  className="border p-3 rounded w-full"
                ></textarea>
              </label>

              <button className="bg-[#0C6967] text-white py-3 rounded-full px-5 w-[150px] ">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
