"use client";

import { motion } from "motion/react";
import { Check, Star, ArrowRight, Zap, ArrowLeftRight, CheckCircle2 } from "lucide-react";
import { PROVIDERS } from "@/lib/providers";
import Link from "next/link";

export default function ComparePage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200 pt-20 pb-16 overflow-hidden relative">
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-br from-indigo-50/50 via-purple-50/20 to-white -z-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6 border border-indigo-100"
            >
              <ArrowLeftRight className="h-4 w-4" />
              Side-by-Side Comparison
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[40px] sm:text-[56px] font-bold tracking-tight text-slate-900 leading-[1.1]"
            >
              Compare All Providers
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-xl text-slate-500 leading-relaxed"
            >
              We&apos;ve collected the essential data to help you see how the top internet service providers stack up against each other. Find your best fit.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xl max-w-7xl mx-auto relative"
        >
          {/* Scroll instruction for mobile */}
          <div className="bg-slate-50 text-xs text-center p-2 text-slate-500 border-b border-slate-200 xl:hidden">
            Swipe to see all providers ➔
          </div>
          
          <div className="overflow-x-auto pb-4">
            <table className="w-full text-left border-separate border-spacing-0 min-w-[1000px] bg-white">
              <thead>
                <tr className="shadow-sm relative z-30 sticky top-0 bg-white">
                  <th className="py-8 px-6 font-bold text-slate-800 uppercase tracking-widest text-[11px] sticky left-0 z-[45] bg-white w-[180px] align-top shadow-[1px_0_0_0_#e2e8f0] border-b border-r border-slate-200/60">
                    <span className="inline-block mt-4">Feature</span>
                  </th>
                  {PROVIDERS.map((provider) => (
                    <th key={provider.slug} className="py-8 px-4 align-top w-[200px] bg-white relative z-[25] border-b border-r border-slate-200/60 last:border-r-0">
                      <div className="flex flex-col h-full items-center text-center">
                        <div className="h-16 w-24 mb-4 bg-white rounded-xl border border-slate-100 flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-2">
                          {provider.logoUrl ? (
                              <img 
                               src={provider.logoUrl} 
                               alt={provider.name} 
                               className={`object-contain w-full h-full mix-blend-multiply contrast-[1.05] brightness-[1.05] ${provider.logoScale || ''}`} 
                             />
                          ) : (
                            <span className="text-xl text-slate-400 font-bold">{provider.name.charAt(0)}</span>
                          )}
                        </div>
                        <h3 className="font-bold text-[15px] mb-2 text-slate-900 leading-snug min-h-[44px] flex items-center justify-center px-2">{provider.name}</h3>
                        <div className="flex items-center gap-1.5 mb-5 text-amber-500 bg-amber-50 px-2.5 py-1 rounded border border-amber-100 text-xs font-bold w-fit">
                          <Star className="h-3.5 w-3.5 fill-current" />
                          <span>{provider.rating}</span>
                        </div>
                        <Link 
                          href={`/providers/${provider.slug}`}
                          className="inline-flex items-center justify-center w-[120px] rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 h-9 px-4 text-xs font-bold transition-all mt-auto shadow-sm"
                        >
                          View Deals
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="leading-relaxed text-sm">
                <tr className="group transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-800 sticky left-0 z-40 w-[180px] shadow-[1px_0_0_0_#e2e8f0] bg-white group-hover:bg-slate-50 border-b border-r border-slate-200/60">
                    Max Download<br/>Speed
                  </td>
                  {PROVIDERS.map((provider) => (
                    <td key={`speed-${provider.slug}`} className="py-8 px-4 text-center text-slate-600 bg-white group-hover:bg-slate-50 border-b border-slate-200/60 border-r border-r-slate-200/60 last:border-r-0">
                      <span className="text-[15px] max-w-[140px] inline-block font-medium">{provider.speed}</span>
                    </td>
                  ))}
                </tr>
                <tr className="group transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-800 sticky left-0 z-40 shadow-[1px_0_0_0_#e2e8f0] bg-white group-hover:bg-slate-50 border-b border-slate-200/60 border-r border-r-slate-200/60">
                    Starting<br/>Price
                  </td>
                  {PROVIDERS.map((provider) => (
                    <td key={`price-${provider.slug}`} className="py-8 px-4 text-center bg-white group-hover:bg-slate-50 border-b border-slate-200/60 border-r border-r-slate-200/60 last:border-r-0">
                      <span className="font-bold text-[17px] text-slate-900">{provider.price}</span>
                    </td>
                  ))}
                </tr>
                <tr className="group transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-800 sticky left-0 z-40 align-top shadow-[1px_0_0_0_#e2e8f0] bg-white group-hover:bg-slate-50 border-b border-slate-200/60 border-r border-r-slate-200/60">
                    Key Features
                  </td>
                  {PROVIDERS.map((provider) => (
                    <td key={`features-${provider.slug}`} className="py-8 px-5 bg-white group-hover:bg-slate-50 align-top border-b border-slate-200/60 border-r border-r-slate-200/60 last:border-r-0">
                      <ul className="space-y-4">
                        {provider.features.map((feature, idx) => (
                          <li key={idx} className="flex gap-2.5 text-[13px] text-slate-600 leading-tight">
                            <CheckCircle2 className="h-[18px] w-[18px] shrink-0 fill-indigo-50 text-indigo-500" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr className="group transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-800 sticky left-0 z-40 shadow-[1px_0_0_0_#e2e8f0] bg-white group-hover:bg-slate-50 border-b border-slate-200/60 border-r border-r-slate-200/60">
                    Number<br/>of Plans
                  </td>
                  {PROVIDERS.map((provider) => (
                    <td key={`plans-count-${provider.slug}`} className="py-8 px-4 text-center font-medium text-[15px] text-slate-600 bg-white group-hover:bg-slate-50 border-b border-slate-200/60 border-r border-r-slate-200/60 last:border-r-0">
                      {provider.plans.length} available
                    </td>
                  ))}
                </tr>
                <tr className="group transition-colors">
                  <td className="py-6 px-6 font-bold text-slate-800 sticky left-0 z-40 shadow-[1px_0_0_0_#e2e8f0] bg-white group-hover:bg-slate-50 border-r border-r-slate-200/60">
                    Action
                  </td>
                  {PROVIDERS.map((provider) => (
                    <td key={`action-${provider.slug}`} className="py-8 px-6 text-center bg-white group-hover:bg-slate-50 border-r border-r-slate-200/60 last:border-r-0">
                      <a 
                        href={`tel:${provider.plans[0]?.phone?.replace("tel:", "") || "+18662541870"}`}
                        className="inline-flex w-[140px] items-center justify-center rounded-full bg-[#4f46e5] hover:bg-indigo-700 text-white h-[42px] px-4 text-[13px] font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 whitespace-nowrap"
                      >Call to order</a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

       {/* FAQ / Info Section */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900 rounded-3xl p-10 md:p-16 text-center transition-all"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need help deciding?</h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Choosing an internet provider isn&apos;t just about speed—it&apos;s about reliability, data caps, and finding the right bundle for your household. Don&apos;t hesitate to give our experts a call to find out what deals are currently running in your zip code.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="tel:+18662541870" className="inline-flex items-center justify-center rounded-full bg-white hover:bg-slate-100 text-slate-900 h-14 px-8 text-base font-bold transition-all w-full sm:w-auto">Call to order</a>
              <Link href="/providers" className="inline-flex items-center justify-center rounded-full border border-slate-600 hover:bg-slate-800 text-white h-14 px-8 text-base font-bold transition-all w-full sm:w-auto">
                Browse All Providers
              </Link>
            </div>
          </motion.div>
       </div>

    </div>
  );
}
