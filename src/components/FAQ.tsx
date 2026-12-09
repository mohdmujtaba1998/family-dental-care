
"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const questions = [
  {
    question: "How can I request a dental appointment?",
    answer:
      "You can request an appointment through the website form or contact Family Dental Care directly by phone. The clinic will confirm availability.",
  },
  {
    question: "What dental treatments can I enquire about?",
    answer:
      "You can enquire about general dental checkups, fillings, teeth cleaning, braces and other dental treatment options. Please confirm the availability of each treatment with the clinic.",
  },
  {
    question: "Should I visit a dentist for regular checkups?",
    answer:
      "Regular dental checkups can help identify oral health concerns early. Your dentist can recommend an appropriate checkup schedule based on your needs.",
  },
  {
    question: "What should I do if I have a toothache?",
    answer:
      "Contact a dental professional for an assessment. If you have severe swelling, fever or difficulty breathing or swallowing, seek urgent medical care.",
  },
  {
    question: "Where is Family Dental Care located?",
    answer:
      "Family Dental Care is listed in Herbertpur, Uttarakhand. Please use the contact section to check the clinic's location and directions before visiting.",
  },
  {
    question: "Does submitting the website form confirm my appointment?",
    answer:
      "No. Submitting the form sends an appointment request. Your appointment is confirmed only after the clinic responds and agrees on a suitable time.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-[#f5fafb]">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">
            <HelpCircle size={15} />
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="section-title mt-5">
            Got Questions?
            <span className="block text-teal-700">
              We Can Help.
            </span>
          </h2>

          <p className="section-description mt-4">
            Find answers to common questions about dental care
            and contacting our clinic.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-slate-100 bg-white px-6 shadow-sm sm:px-8">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span className="font-bold text-[#173047]">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? "rotate-180 bg-teal-700 text-white"
                        : "bg-teal-50 text-teal-700"
                    }`}
                  >
                    <ChevronDown size={19} />
                  </span>
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

