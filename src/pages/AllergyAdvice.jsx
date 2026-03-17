import React from "react";
import Navbar from "../components/Navbar";

const AllergyAdvice = () => {
  return (
    <>
      <Navbar />
      <section className="mt-[100px] px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Side - Text */}
        <div className="flex-1">
          <p className="text-[56px] text-[#0C6967] font-allura">
            Allergy Advice
          </p>

          <p className="text-[24px] text-[#6B788E] font-proxima mt-2">
            AT OUR RESTAURANT
          </p>

          <p className="text-[24px] text-[#101828] font-proxima font-bold mt-6 leading-relaxed">
            We use only the freshest and highest <br />
            quality ingredients in all our dishes, <br />
            <span className="text-[#D95103]">
              and offer transparency in our ingredient labeling.
            </span>
          </p>
        </div>

        <div className="flex-1 flex justify-center relative">
          {/* Big Circle Background */}
          <div className="absolute w-[370px] h-[318px] bg-[#0C6967] rounded-full mt-[120px] ml-[130px]  justify-center"></div>

          {/* Image */}
          <img
            src="/servicepg1.png"
            alt="allergy advice"
            className="relative z-10 w-[540px] h-[420px] ml-[50px]"
          />
        </div>
      </section>
      <section>
        <p className="text-[40px] ">
          <span className="text-[#D95103] text-[40px] items-center m-auto">
            Ingredient's{" "}
          </span>
          Used
        </p>
        <div className="border border-[#0C6967] rounded-[5px] items-end justify-center w-[280px]">
          <h5 className="font-bold text-black">For The Dough</h5>
          <ul className="list-disc marker:text-[#D95103] pl-5 space-y-1">
            <li>120 gms refined flour</li>
            <li>1/4 tsp baking powder</li>
            <li>1/4 tsp salt water</li>
          </ul>
        </div>

        <div className="border border-[#0C6967] rounded-[5px] items-center justify-center w-[280px]">
          <h5 className="font-bold text-black">For The Chicken Filling:</h5>
          <ul className="list-disc marker:text-[#D95103] pl-5 space-y-1">
            <li>1 cup chicken (minced)</li>
            <li>1/2 cup onions, finely chopped</li>
            <li>1/4 tsp black pepper powder</li>
            <li>1/4 tsp oil</li>
            <li>1/4 tsp garlic paste</li>
            <li>1/4 tsp soya sauce</li>
            <li>Salt</li>
            <li>1/4 tsp vinegar</li>
          </ul>
        </div>

        <div className="border border-[#0C6967] rounded-[5px] items-center justify-center w-[280px]">
          <h5 className="font-bold text-black">For The Vegetarian Filling:</h5>
          <ul className="list-disc marker:text-[#D95103] pl-5 space-y-1">
            <li>1 cup chicken (minced)</li>
            <li>1/2 cup onions, finely chopped</li>
            <li>1/4 tsp black pepper powder</li>
            <li>1/4 tsp oil</li>
            <li>1/4 tsp garlic paste</li>
            <li>1/4 tsp soya sauce</li>
            <li>Salt</li>
            <li>1/4 tsp vinegar</li>
          </ul>
        </div>
        <div className="border border-[#0C6967] rounded-[5px] items-center justify-center w-[280px]">
          <h5 className="font-bold text-black">For Chilly Sauce:</h5>
          <ul className="list-disc marker:text-[#D95103] pl-5 space-y-1">
            <li>1 cup chicken (minced)</li>
            <li>1/2 cup onions, finely chopped</li>
            <li>1/4 tsp black pepper powder</li>
            <li>1/4 tsp oil</li>
            <li>1/4 tsp garlic paste</li>
            <li>1/4 tsp soya sauce</li>
            <li>Salt</li>
            <li>1/4 tsp vinegar</li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default AllergyAdvice;
