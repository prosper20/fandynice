import Image from "next/image";
import React from "react";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { IoGitBranchOutline, IoWifi, IoCloudOutline, IoHardwareChipOutline } from "react-icons/io5";

const FeaturesSection2 = () => {
  return (
    <section className="py-16 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 animate-fadeInUp">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                alt="ICT infrastructure and networking"
                src="https://plus.unsplash.com/premium_photo-1675024775153-5720ec149542?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D"
                width={600}
                height={500}
                className="object-cover h-[400px] w-full lg:h-[450px]"
                priority
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-14 h-14 rounded-full bg-black flex justify-center items-center">
                <IoHardwareChipOutline className="text-white text-2xl" />
              </span>
              <h5 className="text-gray-800 font-semibold uppercase tracking-wider">
                ICT & Networking
              </h5>
            </div>

            <h2 className="title">
              ICT Infrastructure & Networking
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Fandynice delivers tailored ICT infrastructure, networking, and cloud 
              solutions for modern businesses. We build scalable, secure networks that 
              support your operations and drive growth.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoGitBranchOutline className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Structured cabling</strong> & network design.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoWifi className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>High-performance Wi-Fi</strong> & LAN/WAN solutions.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-1 min-w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <IoCloudOutline className="text-white text-sm" />
                </span>
                <span className="text-lg font-medium text-gray-800">
                  <strong>Cloud integration</strong> & cybersecurity services.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection2;

