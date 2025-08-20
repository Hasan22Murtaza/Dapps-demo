import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-what-supported",
    question: "What tokens are supported?",
    answer:
      "Any Keeta-based token created via HyperVent Token Factory and other platforms.",
  },
  {
    id: "faq-fees",
    question: "What are swap fees used for?",
    answer:
      "Swap fees are used to reward liquidity providers and support protocol operations and development.",
  }
];

export default function FAQSection() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl  font-bold leading-[1.05] text-black sm:text-5xl lg:text-6xl">
              Frequently
              <br className="hidden sm:block" /> Asked
              <br className="hidden sm:block" /> Questions
            </h2>
            <p className="mt-6 text-sm lg:text-base text-gray-600 sm:text-lg">
              Discover quick and comprehensive answers to common questions about
              our platform, services, and features.
            </p>
          </div>
          <div>
            <Accordion
              type="single"
              collapsible
              defaultValue={FAQ_ITEMS[0]?.id}
              className="space-y-4"
            >
              {FAQ_ITEMS.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="rounded-2xl border data-[state=open]:bg-gray-100 last:mb-0"
                >
                  <AccordionTrigger className="rounded-2xl pr-2 lg:pr-6 pl-10 lg:pl-10 py-4 lg:py-6 text-left text-base lg:text-lg font-semibold text-gray-900 no-underline hover:no-underline focus:no-underline w-full data-[state=open]:text-orange-600">
                    {item.question}
                  </AccordionTrigger>
                    <AccordionContent className="lg:px-6 px-2 lg:pb-6 pb-4">
                    <div className="rounded-2xl pl-6 lg:pl-10 lg:p-6 px-2 text-gray-700">
                      {item.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}


