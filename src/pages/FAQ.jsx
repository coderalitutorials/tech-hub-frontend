import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Who should take our Course?",
    answer: "Whether you’re a high school student looking to get a head start in your technical education, a university student seeking to supplement your degree, or a postgraduate student aiming to specialize further, our courses provide the knowledge and skills to strengthen your educational and professional dreams. Working professionals who desire to enhance their skills, transfer career paths, or stay up to date with the latest industry trends will find our courses especially valuable."
  },
  {
    question: "Can I take more than one course at a time?",
    answer: "No, you can not take more than one direction at a time. To ensure that each student can completely have interaction with the material and acquire the most advantage from our packages, we limit enrollment to 1 path at a time. This technique lets in you to recognition your interest and strength on gaining knowledge of the content material of every route, ensuring a deeper understanding and a higher level of skill acquisition.."
  },
  {
    question: "Whcih course is beneficial for me?",
    answer: "Choosing the right direction relies upon on your desires, pursuits, and contemporary skill degree. Whether you're seeking to strengthen on your career, switch fields, or virtually research something new for private amusement, selecting a course that aligns with your goals is critical. Ultimately, the pleasant direction for you'll stability your aspirations with the competencies you want to accumulate."
  },
  {
    question: "What kind of support do you offer to students?",
    answer: "We provide enormous assist which includes get entry to to instructors, coaching assistants, and peer boards. We additionally offer profession counseling, resume critiques, and process placement help to help you reach your career."
  },
  {
    question: "How can I contact you for more information?",
    answer: "You can touch us thru our internet site's contact shape, email us at info@techhubinstitute.com, or name us at +92 300 6622815. Our support crew is to be had to help you with any questions you could have."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Main Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">Sabse zyada pooche jaane wale sawal</p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200
                         transition-all duration-500 hover:shadow-2xl hover:border-blue-300
                         ${openIndex === index ? 'ring-4 ring-blue-200 ring-opacity-50' : ''}`}
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between group
                           hover:bg-linear-to-r hover:from-blue-50 hover:to-cyan-50 transition-all duration-300"
              >
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                  {faq.question}
                </h3>
                <div className="ml-4 transform transition-transform duration-500 
                                group-hover:scale-110 group-hover:text-blue-600">
                  {openIndex === index ? 
                    <ChevronUp className="w-8 h-8 text-blue-600" /> : 
                    <ChevronDown className="w-8 h-8 text-gray-600" />
                  }
                </div>
              </button>

              {/* Answer - Smooth Slide Animation */}
              <div className={`overflow-hidden transition-all duration-700 ease-in-out
                              ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-8 pb-8 pt-2">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-xl text-gray-600 mb-6">
            Any Question?
          </p>
          <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-3 bg-green-600 text-white font-bold px-10 py-5 rounded-full
                        hover:bg-green-700 hover:scale-105 transform transition-all duration-300 shadow-xl">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.088"/>
            </svg>
            Ask it on whatsapp
          </a>
        </div>
      </div>
    </section>
  );
}