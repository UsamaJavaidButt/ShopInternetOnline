"use client";

import { motion } from "motion/react";
import { ArrowRight, Zap, Target, Shield, MonitorSmartphone, BadgeCheck } from "lucide-react";
import { PROVIDERS } from "@/lib/providers";
import { useState } from "react";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function PlansPage() {
  const [activeProvider, setActiveProvider] = useState(PROVIDERS[0].slug);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200 pt-20 pb-16 overflow-hidden relative">
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-br from-blue-50/50 via-indigo-50/20 to-white -z-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100"
            >
              <Zap className="h-4 w-4" />
              Explore the Best Speeds
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[40px] sm:text-[56px] font-bold tracking-tight text-slate-900 leading-[1.1]"
            >
              Internet Plans & Pricing
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-xl text-slate-500 leading-relaxed"
            >
              Discover high-speed internet options tailored for your address. Select a provider below to compare their latest plans and unearth the best value for your home.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Tabs value={activeProvider} onValueChange={setActiveProvider} className="w-full">
          {/* Custom Tabs List */}
          <div className="flex justify-start md:justify-center mb-16 overflow-x-auto pb-4 -mb-4 px-1 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <TabsList className="bg-white p-1.5 rounded-full shadow-sm border border-slate-200 h-auto inline-flex shrink-0 w-max gap-1 md:gap-2">
              {PROVIDERS.map((provider) => (
                <TabsTrigger 
                  key={provider.slug} 
                  value={provider.slug}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all whitespace-nowrap"
                >
                  {provider.name.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {PROVIDERS.map((provider) => (
            <TabsContent key={provider.slug} value={provider.slug} className="mt-0 focus-visible:outline-none">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-12"
              >
                <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center bg-white p-8 rounded-3xl border border-slate-200 shadow-sm mb-12 hover:shadow-md hover:border-slate-300 transition-all">
                  <div className="flex items-center gap-6">
                    <div className="h-20 w-20 bg-white rounded-2xl border border-slate-100 flex items-center justify-center p-2 shrink-0">
                      {provider.logoUrl ? (
                         <img 
                           src={provider.logoUrl} 
                           alt={provider.name} 
                           className={`object-contain w-full h-full mix-blend-multiply contrast-[1.05] brightness-[1.05] ${provider.logoScale || ''}`} 
                         />
                      ) : (
                        <div className="text-xl font-bold text-slate-400">{provider.name.charAt(0)}</div>
                      )}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">{provider.name} Plans</h2>
                      <p className="text-slate-500 max-w-xl">{provider.description.substring(0, 120)}...</p>
                    </div>
                  </div>
                  <Link 
                    href={`/providers/${provider.slug}`}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-900 h-12 px-6 font-medium transition-colors"
                  >
                    View Full Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>

                <div className="flex flex-wrap justify-center gap-6 items-stretch">
                  {provider.plans.map((plan, i) => {
                    const isPopular = i === 1 && provider.plans.length > 2; // Make the second plan "popular" mostly
                    
                    return (
                      <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -8, scale: 1.01 }}
                        transition={{ delay: i * 0.1, duration: 0.3 }}
                        className={`relative rounded-3xl overflow-hidden ${isPopular ? 'border-2 border-blue-600 shadow-xl lg:-mt-4 lg:mb-4 bg-white z-10' : 'border border-slate-200 shadow-sm bg-white hover:shadow-lg'} transition-all flex flex-col w-full sm:w-[350px]`}
                      >
                        {isPopular && (
                          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-blue-400 via-blue-600 to-indigo-600"></div>
                        )}
                        {isPopular && (
                          <div className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-br-2xl inline-flex self-start uppercase tracking-wider mb-2">
                            Most Popular
                          </div>
                        )}
                        
                        <div className={`p-8 pb-6 flex-1 flex flex-col ${!isPopular ? 'pt-8' : ''}`}>
                          <div className="mb-6">
                            <h3 className="text-xl font-bold text-slate-900 leading-tight mb-2 min-h-[56px]">{plan.name}</h3>
                            <div className="flex items-start gap-2 bg-slate-50 text-slate-700 px-3 py-2 rounded-xl text-sm font-medium w-fit">
                              <MonitorSmartphone className="h-4 w-4 text-blue-600 shrink-0" />
                              {plan.devices}
                            </div>
                          </div>

                          <div className="mb-6">
                            <div className="flex items-baseline gap-1 text-slate-900 mb-1">
                              <span className="text-2xl font-bold">$</span>
                              <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                            </div>
                            <p className="text-sm text-slate-500 font-medium">{plan.priceLabel}</p>
                          </div>

                          <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Top Features</p>
                            <ul className="space-y-4">
                              {plan.features.slice(0, 4).map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                  <BadgeCheck className={`h-5 w-5 shrink-0 mt-0.5 ${isPopular ? 'text-blue-600' : 'text-blue-400'}`} />
                                  <span className="text-sm font-medium text-slate-600 leading-relaxed">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-8 pt-0 mt-auto">
                          <a 
                            href={plan.phone || "tel:+18662541870"}
                            className={`inline-flex w-full items-center justify-center rounded-full h-14 text-base font-bold transition-all ${isPopular ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}
                          >Call to order</a>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      
      {/* Why Choose Section */}
      <div className="bg-slate-900 py-24 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Finding the right plan made simple</h2>
            <p className="text-lg text-slate-400">We do the heavy lifting to help you compare the best internet providers in your area, so you can connect fast and reliably.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, backgroundColor: "rgba(30, 41, 59, 1)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 transition-colors"
            >
              <div className="h-12 w-12 bg-blue-600/20 text-blue-400 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Compare Options</h3>
              <p className="text-slate-400 leading-relaxed">Easily compare speeds, prices, and features from top providers. No more flipping between dozen of tabs.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, backgroundColor: "rgba(30, 41, 59, 1)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 transition-colors"
            >
              <div className="h-12 w-12 bg-emerald-600/20 text-emerald-400 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Information</h3>
              <p className="text-slate-400 leading-relaxed">We provide up-to-date pricing and verified details right from the providers so there&apos;s no surprises.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, backgroundColor: "rgba(30, 41, 59, 1)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 transition-colors"
            >
              <div className="h-12 w-12 bg-purple-600/20 text-purple-400 rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Connection</h3>
              <p className="text-slate-400 leading-relaxed">Once you find your perfect plan, call our dedicated lines to order and get installed quickly.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

