import React, { useState } from 'react';
import { RxCross2 } from "react-icons/rx";
import { FiPlus } from "react-icons/fi";

function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleTogle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const questionAns = [
    {
      question: "What is Netflix?",
      answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows...",
    },
    {
      question: "How much does netflix cost?",
      answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device...",
    },
    {
      question: "Where can I watch it?",
      answer: "Watch anywhere, anytime. Sign in with your Netflix account...",
    },
    {
      question: "How do I cancel?",
      answer: "Netflix is flexible. You can easily cancel your account online in two clicks...",
    },
    {
      question: "What I can watch on Netflix?",
      answer: "Netflix has an extensive library of feature films...",
    },
    {
      question: "Is Netflix good for kids?",
      answer: "The Netflix Kids experience is included in your membership...",
    },
  ];

  return (
    <div className="mx-5 sm:mx-10 md:mx-20 py-10">
      <div className="text-xl sm:text-2xl font-bold mb-5">
        Frequently Asked Questions
      </div>

      {questionAns.map((items, index) => (
        <div key={index}>
          {/* Question Bar */}
          <div
            onClick={() => handleTogle(index)}
            className="cursor-pointer text-lg sm:text-xl md:text-2xl font-semibold 
                       bg-gray-900 px-5 sm:px-8 md:px-10 py-4 sm:py-5 
                       flex items-center justify-between mt-5"
          >
            <div>{items.question}</div>
            <div className="font-extrabold text-2xl sm:text-3xl">
              {activeIndex === index ? <RxCross2 /> : <FiPlus />}
            </div>
          </div>

          {/* Answer Section */}
          <div
            className={`text-base sm:text-lg md:text-xl bg-gray-900 
                        mt-0.5 overflow-hidden transition-all 
                        duration-500 ease-in-out 
                        ${activeIndex === index ? "max-h-[500px] py-4" : "max-h-0 py-0"} 
                        px-5 sm:px-8 md:px-10`}
          >
            {items.answer}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Questions;
