"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How do I know which internet provider is best for me?",
    answer: "The best provider depends on your specific needs: your location, budget, and how you use the internet. Enter your ZIP code to see options in your area, then compare speeds and prices. Fiber internet is generally the fastest and most reliable if available."
  },
  {
    question: "What is the best internet provider in my area?",
    answer: "The best provider varies heavily depending on where you live. Top national providers like Xfinity, AT&T, Spectrum, and Verizon offer different technologies (fiber, cable, 5G, DSL) to different regions. Always search by your ZIP code first to see the precise mix of providers available."
  },
  {
    question: "Do I need to buy my own modem and router?",
    answer: "Many providers include a gateway (modem/router combo) with your monthly plan, while others charge a rental fee (usually $10-$15/month). You can often save money long-term by purchasing your own compatible equipment, but you'll be responsible for troubleshooting it."
  },
  {
    question: "What is a good internet speed?",
    answer: "For a single user browsing and streaming HD video, 100 Mbps is usually sufficient. For a family of 4 with multiple devices streaming 4K and gaming online simultaneously, we recommend 400 Mbps or higher. Power users and smart homes benefit from Gigabit (1000 Mbps) connections."
  },
  {
    question: "Is there a difference between Wi-Fi and Internet?",
    answer: "Yes. The 'Internet' is the actual connection coming into your home from your provider. 'Wi-Fi' is the wireless network inside your home created by your router that broadcasts that internet connection to your devices without cables."
  },
  {
    question: "How do I switch internet service providers?",
    answer: "First, sign up for your new service and schedule an installation date before cancelling your current plan. This ensures you won't have a gap in coverage. Once the new service is installed and working, call your old provider to cancel and return any rented equipment to avoid fees."
  },
  {
    question: "How often do you update the pricing?",
    answer: "We work directly with providers and update our databases daily to ensure you have access to the latest promotional pricing, speeds, and terms."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-24 pb-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[48px] sm:text-[60px] font-bold tracking-tight text-slate-900"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-slate-500 leading-relaxed"
          >
            Everything you need to know about choosing the right internet plan.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
        >
          <div className="w-full">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-slate-100 last:border-0">
                <button
                  onClick={() => toggleOpen(i)}
                  className="flex w-full items-center justify-between py-5 text-left font-bold text-lg text-slate-900 hover:text-blue-600 transition-colors focus:outline-none"
                >
                  {faq.question}
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-slate-600 text-base leading-relaxed pb-6 pt-1">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
