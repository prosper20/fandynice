import Image from "next/image";
import React from "react";
import { IoShieldCheckmark, IoSettings, IoHome, IoWifi } from "react-icons/io5";

const FeaturesSection = () => {
  return (
    <section className="py-16 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 animate-fadeInUp">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-14 h-14 rounded-full bg-black flex justify-center items-center">
                <IoSettings className="text-white text-2xl" />
              </span>
              <h5 className="text-gray-800 font-semibold uppercase tracking-wider">
                Smart Solutions
              </h5>
            </div>
            {/* <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Seamless Smart Home Automation
            </h2> */}
            <h2 className="title">
            Seamless Smart Home Automation
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Fandynice transforms your living space with cutting-edge automation. 
              Control lighting, security, and appliances from one intuitive system, all 
              designed for reliability and ease of use.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoShieldCheckmark className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Integrated Security:</strong> Cameras, alarms, and smart locks for 24/7 protection.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoHome className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Energy Efficiency:</strong> Smart thermostats and lighting to reduce costs.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoWifi className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Network Optimization:</strong> High-speed Wi-Fi and IoT device integration.
                </span>
              </li>
            </ul>
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                alt="Smart home dashboard"
                src="https://plus.unsplash.com/premium_photo-1729580056441-6ab34fe19d3d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNtYXJ0JTIwaG9tZSUyMGlvdCUyMGhvbWV8ZW58MHx8MHx8fDA%3D"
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

export default FeaturesSection;

