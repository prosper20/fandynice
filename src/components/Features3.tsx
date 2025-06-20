import Image from "next/image";
import React from "react";
import { IoShieldCheckmark, IoFlashOutline, IoBulbOutline, IoHomeOutline, IoPeopleOutline } from "react-icons/io5";

const FeaturesSection3 = () => {
  return (
    <section className="py-16 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 animate-fadeInUp">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-14 h-14 rounded-full bg-black flex justify-center items-center">
                <IoFlashOutline className="text-white text-2xl" />
              </span>
              <h5 className="text-gray-800 font-semibold uppercase tracking-wider">
                Electrical & Automation
              </h5>
            </div>

            <h2 className="title">
            Electrical Systems & Smart Automation
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Fandynice designs and installs advanced electrical and automation 
              systems that enhance safety, energy efficiency, and user experience 
              in both residential and commercial spaces.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoShieldCheckmark className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Power distribution</strong> & electrical panel installations.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoBulbOutline className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Smart lighting</strong> & energy management systems.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoPeopleOutline className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Home & building automation</strong> solutions.
                </span>
              </li>
            </ul>
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                alt="Electrical automation system"
                src="https://images.unsplash.com/photo-1664457225218-b2ac27fa73df?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM4fHx8ZW58MHx8fHx8"
                width={600}
                height={500}
                className="object-cover h-[400px] w-full lg:h-[450px]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection3;

