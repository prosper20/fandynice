// import React from 'react';
// import { IoShieldCheckmark, IoSettings, IoFlash, IoHardwareChip } from 'react-icons/io5';

// const WhyChooseUs = () => {
//   return (
//     <div className="py-16 md:py-24 bg-gray-50">
//       <div className="container mx-auto px-4 2xl:px-0">
//         <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl overflow-hidden">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
//             <div className="p-8 md:p-12 lg:p-16 self-center">
//               <span className="block uppercase font-semibold text-sm md:text-base text-blue-100 mb-2">
//                 Why Choose Fandynice
//               </span>
//               <h2 className="text-white font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 lg:mb-8 max-w-lg">
//                 Smart Solutions, Expert Execution
//               </h2>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
//                 {[
//                   {
//                     icon: <IoShieldCheckmark className="text-white text-xl" />,
//                     title: 'End-to-End Security',
//                     description: 'From smart locks to enterprise networks, we implement robust protection at every layer.',
//                   },
//                   {
//                     icon: <IoSettings className="text-white text-xl" />,
//                     title: 'Seamless Automation',
//                     description: 'Custom smart home ecosystems that work together flawlessly.',
//                   },
//                   {
//                     icon: <IoFlash className="text-white text-xl" />,
//                     title: 'Certified Experts',
//                     description: 'Licensed electrical/ICT professionals with 10+ years average experience.',
//                   },
//                   {
//                     icon: <IoHardwareChip className="text-white text-xl" />,
//                     title: 'Future-Proof Tech',
//                     description: 'Scalable solutions that grow with your needs.',
//                   },
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-start gap-4">
//                     <div className="mt-1 flex-shrink-0">
//                       <div className="w-10 h-10 rounded-full bg-blue-400/30 flex items-center justify-center">
//                         {item.icon}
//                       </div>
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
//                       <p className="text-blue-100 text-sm md:text-base leading-relaxed">
//                         {item.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <a
//                 href="/about"
//                 className="mt-8 inline-block px-8 py-3 bg-white text-blue-600 font-medium rounded-full hover:bg-blue-50 transition-colors"
//               >
//                 Explore Our Expertise
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;

import React from 'react';
import { IoShieldCheckmark, IoSettings, IoFlash, IoHardwareChip } from 'react-icons/io5';

const WhyChooseUs = () => {
  return (
    <div className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 2xl:px-0">
        <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl shadow-xl overflow-hidden">
          <div className="flex items-center justify-center min-h-[600px]">
            <div className="p-8 md:p-12 lg:p-16 text-center">
              <span className="block uppercase font-semibold text-sm md:text-base text-blue-100 mb-2">
                Why Choose Fandynice
              </span>
              <h2 className="text-white font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 lg:mb-8 mx-auto max-w-lg">
                Smart Solutions, Expert Execution
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
                {[
                  {
                    icon: <IoShieldCheckmark className="text-white text-xl" />,
                    title: 'End-to-End Security',
                    description: 'From smart locks to enterprise networks, we implement robust protection at every layer.',
                  },
                  {
                    icon: <IoSettings className="text-white text-xl" />,
                    title: 'Seamless Automation',
                    description: 'Custom smart home ecosystems that work together flawlessly.',
                  },
                  {
                    icon: <IoFlash className="text-white text-xl" />,
                    title: 'Certified Experts',
                    description: 'Licensed electrical/ICT professionals with 10+ years average experience.',
                  },
                  {
                    icon: <IoHardwareChip className="text-white text-xl" />,
                    title: 'Future-Proof Tech',
                    description: 'Scalable solutions that grow with your needs.',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex flex-col items-center text-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-blue-400/30 flex items-center justify-center">
                        {item.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
                      <p className="text-blue-100 text-sm md:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="/#"
                className="mt-8 inline-block px-8 py-3 bg-white text-blue-600 font-medium rounded-full hover:bg-blue-50 transition-colors"
              >
                Explore Our Expertise
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
