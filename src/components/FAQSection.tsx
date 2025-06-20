// "use client"
// import { FC, useState, useRef, useEffect } from 'react';

// interface FAQ {
//   question: string;
//   answer: string;
// }

// const faqs: FAQ[] = [
//   {
//     question: "How do I locate the nearest branch or ATM?",
//     answer: "You can locate the nearest branch or ATM by using our online locator tool or our mobile app. Simply enter your location, and we'll show you the closest options."
//   },
//   {
//     question: "What do I do if I lose my card or it gets stolen?",
//     answer: "If your card is missing, let us know immediately. We’ll block your card right away and send over a new one on the same day. To report a lost or stolen card, call us at (406) 555-0120."
//   },
//   {
//     question: "What is your customer service number?",
//     answer: "Our customer service number is (406) 555-0120. We are available 24/7 to assist you with your needs."
//   },
//   {
//     question: "How do I reset my PIN?",
//     answer: "To reset your PIN, you can log in to your online account, navigate to the security settings, and follow the instructions for resetting your PIN."
//   },
//   {
//     question: "What is required to use Digital Banking?",
//     answer: "To use Digital Banking, you need a stable internet connection, a device that can access the internet, and your login credentials."
//   },
//   {
//     question: "Is digital banking secure?",
//     answer: "Yes, our digital banking platform is highly secure. We use advanced encryption and multi-factor authentication to protect your data."
//   }
// ];

// const FAQSection: FC = () => {
//     const [openIndex, setOpenIndex] = useState<number | null>(null);
//     const contentRefs = useRef<Array<HTMLDivElement | null>>([]);
  
//     const toggleAccordion = (index: number) => {
//       setOpenIndex(openIndex === index ? null : index);
//     };
  
//     useEffect(() => {
//       if (openIndex !== null) {
//         const content = contentRefs.current[openIndex];
//         if (content) {
//           content.style.maxHeight = `${content.scrollHeight}px`;
//         }
//       }
//       // Collapse the other sections
//       contentRefs.current.forEach((content, i) => {
//         if (i !== openIndex && content) {
//           content.style.maxHeight = '0px';
//         }
//       });
//     }, [openIndex]);
  
//     return (
//       <section className="faqs-section account bg-gray-100 py-12">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-8">
//             <h5 className="subTitle">If you have a question, we have an answer</h5>
//             <h2 className="title">Frequently Asked Questions</h2>
//           </div>
//           <div className="max-w-3xl mx-auto">
//             <div className="space-y-4">
//               {faqs.map((faq, index) => (
//                 <div key={index} className="border border-gray-200 rounded-md">
//                   <h5>
//                     <button
//                       className="w-full font-semibold text-[#055c2d] text-lg lg:text-xl text-left px-4 py-3 flex justify-between items-center focus:outline-none"
//                       onClick={() => toggleAccordion(index)}
//                     >
//                       <span>{faq.question}</span>
//                       <svg
//                         className={`w-6 h-6 transition-transform ${openIndex === index ? 'transform rotate-180' : ''}`}
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                         xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
//                       </svg>
//                     </button>
//                   </h5>
//                   <div
//                     // @ts-ignore 
//                     ref={(el) => (contentRefs.current[index] = el)}
//                     className={`overflow-hidden transition-max-height duration-500 ease-in-out`}
//                     style={{ maxHeight: openIndex === index ? '0px' : '0px' }}
//                   >
//                     <div className="px-4 py-3 text-gray-600">
//                       <p>{faq.answer}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//     );
//   };
  
//   export default FAQSection;

"use client"
import { FC, useState, useRef, useEffect } from 'react';
import { IoIosArrowDown } from 'react-icons/io';

interface FAQ {
  question: string;
  answer: string | JSX.Element;
}

const faqs: FAQ[] = [
  {
    question: "What smart home systems do you support?",
    answer: "We integrate with all major platforms including Google Home, Amazon Alexa, Apple HomeKit, and custom solutions. Our team can recommend the best system for your needs."
  },
  {
    question: "How long does a typical smart home installation take?",
    answer: "Most projects take 1-3 days depending on complexity. A basic setup (lighting + security) can often be completed in a single day."
  },
  {
    question: "Can you upgrade existing home wiring for smart devices?",
    answer: "Absolutely. We specialize in retrofitting older homes with:<br/><ul class='list-disc pl-5 mt-2 space-y-1'><li>Neutral wire solutions</li><li>Network backbone installation</li><li>Electrical load balancing</li></ul>"
  },
  {
    question: "How secure are your IoT installations?",
    answer: "We implement enterprise-grade security measures including:<br/><br/>• VLAN network segmentation<br/>• End-to-end encryption<br/>• Regular firmware updates<br/>• Physical security hardening"
  }
];

const FAQSection: FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default
  const contentRefs = useRef<Array<HTMLDivElement | null>>([]);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    contentRefs.current.forEach((content, i) => {
      if (content) {
        content.style.maxHeight = openIndex === i ? `${content.scrollHeight}px` : '0px';
      }
    });
  }, [openIndex]);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
            Expert Answers
          </span>
          {/* <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Smart Solutions FAQ
          </h2> */}
          <h2 className="title">Frequently Asked Questions</h2>
          <p className="text-gray-600">
            Common questions about our technology services and installations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  className={`w-full flex justify-between items-center p-6 text-left focus:outline-none ${openIndex === index ? 'bg-blue-50' : 'bg-white'}`}
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={openIndex === index}
                >
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                  <IoIosArrowDown 
                    className={`text-blue-600 text-xl transition-transform duration-300 ${openIndex === index ? 'transform rotate-180' : ''}`} 
                  />
                </button>

                {/* <div
                  ref={(el) => (contentRefs.current[index] = el)}
                  className="transition-all duration-500 ease-in-out overflow-hidden"
                  style={{ maxHeight: openIndex === index ? '1000px' : '0px' }}
                > */}
                <div
  ref={(el) => { contentRefs.current[index] = el; }}
  className="transition-all duration-500 ease-in-out overflow-hidden"
  style={{ maxHeight: openIndex === index ? '1000px' : '0px' }}
>

                  <div 
                    className="px-6 pb-6 text-gray-600 prose prose-ul:list-disc prose-li:my-0"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;