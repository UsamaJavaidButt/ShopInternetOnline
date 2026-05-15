"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CheckCircle2, MapPin, Zap, Shield, Wifi, Search, Router, Globe, Monitor, PhoneCall, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PROVIDERS } from "@/lib/providers";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function HomePage() {
  const [zipCode, setZipCode] = useState("");
  const router = useRouter();

  const handleZipSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipCode.length >= 5) {
      router.push(`/plans?zip=${zipCode}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FBFBFD]">
      {/* Premium Apple/Stripe-Style Hero */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-white">
        {/* Subtle glowing mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-100/40 blur-[80px]  opacity-70"></div>
          <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-indigo-100/40 blur-[80px]  opacity-70"></div>
        </div>

        <div className="mx-auto max-w-5xl px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div initial="hidden" animate="show" variants={staggerContainer} className="flex flex-col items-center w-full">
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                Compare Plans in {new Date().getFullYear()}
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-7xl font-sans font-bold tracking-tighter text-slate-900 leading-[1.05] mb-6">
              Fast internet starts with <br className="hidden sm:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">a better search.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl sm:text-2xl text-slate-500 font-medium tracking-tight max-w-2xl mb-10 leading-relaxed">
              We gather speeds, pricing, and hidden fees across 1,200+ providers so you can make an informed choice in seconds.
            </motion.p>
            
            <motion.div variants={fadeUp} className="w-full max-w-lg mx-auto relative group z-20">
               <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-indigo-500/30 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
               <form onSubmit={handleZipSearch} className="relative flex items-center bg-white border border-slate-200 shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden p-2 transform transition-transform focus-within:scale-[1.01]">
                 <div className="pl-4 pr-2 text-slate-400">
                    <MapPin className="h-5 w-5" />
                 </div>
                 <Input 
                    type="text" 
                    placeholder="Enter your ZIP code" 
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                    className="flex-1 bg-transparent border-none outline-none focus-visible:ring-0 text-lg sm:text-xl font-medium placeholder:text-slate-300 h-14 p-0 shadow-none text-slate-800"
                    required
                 />
                 <Button type="submit" className="h-14 px-8 rounded-xl bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20">
                    Check
                 </Button>
               </form>
            </motion.div>
          </motion.div>

          {/* Premium Hero Visual (Apple/Linear style) */}
          <motion.div 
             initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
             animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
             transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
             className="w-full max-w-4xl mt-12 sm:mt-16 mx-auto relative px-4 sm:px-0"
          >
             <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 h-full w-full pointer-events-none"></div>
             
             {/* Glow behind the mockup */}
             <div className="absolute top-10 left-1/2 -translate-x-1/2 w-4/5 h-40 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none"></div>

             <div className="h-[26rem] sm:h-[30rem] w-full rounded-t-[2.5rem] border border-b-0 border-blue-200/50 shadow-[0_-20px_80px_-20px_rgba(59,130,246,0.15),inset_0_1px_0_rgba(255,255,255,1)] bg-gradient-to-b from-blue-50/90 via-[#f0f5ff]/60 to-[#f8fafc]/40 overflow-hidden relative flex flex-col pt-8 sm:pt-10 px-4 sm:px-10 gap-4 pointer-events-auto">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-100/40 via-white/30 to-transparent pointer-events-none z-0"></div>
                
                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none"></div>

                {/* Header row */}
                <div className="relative z-10 flex items-center text-[9px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 px-3 sm:px-6 mb-1">
                  <div className="flex-1 min-w-0 sm:w-[40%] sm:flex-none flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse hidden sm:block"></div>
                    Best matches
                  </div>
                  <div className="w-12 shrink-0 sm:w-[30%] text-center">Speed</div>
                  <div className="w-16 shrink-0 sm:w-[30%] text-right">Pricing</div>
                </div>

                {/* Card 1 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="relative z-10 flex items-center bg-white p-3 sm:p-5 rounded-2xl md:rounded-3xl shadow-[0_8px_30px_rgba(59,130,246,0.06),inset_0_1px_0_rgba(255,255,255,1)] border border-white hover:shadow-[0_20px_40px_-5px_rgba(37,99,235,0.15),0_0_0_1px_rgba(37,99,235,0.1)] transition-all duration-300 cursor-default group"
                >
                   <div className="flex-1 min-w-0 sm:w-[40%] sm:flex-none flex items-center gap-2 sm:gap-5 pr-1 sm:pr-2">
                     <div className="w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center shrink-0 transition-all duration-300 bg-white border border-slate-100 rounded-[10px] sm:rounded-2xl shadow-sm p-1.5 sm:p-2 group-hover:shadow-md group-hover:scale-105 group-hover:border-blue-100">
                       <Image src="https://www.google.com/s2/favicons?domain=att.com&sz=128" alt="AT&T Fiber" width={64} height={64} className="object-contain max-h-[80%] max-w-[80%] mix-blend-multiply transition-transform duration-500" referrerPolicy="no-referrer" priority />
                     </div>
                     <div className="flex flex-col min-w-0">
                       <span className="font-bold text-slate-900 text-xs sm:text-base tracking-tight truncate">AT&T Fiber</span>
                       <span className="text-[9px] sm:text-xs text-slate-500 font-medium hidden sm:block truncate">Symmetrical speeds</span>
                     </div>
                   </div>
                   <div className="w-12 shrink-0 sm:w-[30%] flex flex-col items-center justify-center">
                     <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-0 sm:gap-1">
                       <span className="font-extrabold text-slate-900 text-sm sm:text-lg tracking-tight leading-none">1000</span>
                       <span className="font-semibold text-slate-500 text-[8px] sm:text-[10px] uppercase mt-0.5 sm:mt-0">Mbps</span>
                     </div>
                     <span className="text-[10px] sm:text-xs text-emerald-600 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full mt-1 border border-emerald-100 hidden sm:flex">
                       <Zap className="h-3 w-3" /> Fiber
                     </span>
                   </div>
                   <div className="w-16 shrink-0 sm:w-[30%] flex flex-col items-end justify-center pt-0.5 sm:pt-1">
                     <span className="font-bold text-slate-900 text-sm sm:text-lg tracking-tight w-full text-right">$80<span className="text-slate-400 text-[10px] sm:text-sm font-semibold">/mo</span></span>
                     <span className="text-[10px] text-slate-400 font-medium hidden sm:block mt-0.5">Fixed rate</span>
                   </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="relative z-10 flex items-center bg-white p-3 sm:p-5 rounded-2xl md:rounded-3xl shadow-[0_8px_30px_rgba(59,130,246,0.06),inset_0_1px_0_rgba(255,255,255,1)] border border-white hover:shadow-[0_20px_40px_-5px_rgba(37,99,235,0.15),0_0_0_1px_rgba(37,99,235,0.1)] transition-all duration-300 cursor-default group"
                >
                   <div className="flex-1 min-w-0 sm:w-[40%] sm:flex-none flex items-center gap-2 sm:gap-5 pr-1 sm:pr-2">
                     <div className="w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center shrink-0 transition-all duration-300 bg-white border border-slate-100 rounded-[10px] sm:rounded-2xl shadow-sm p-1.5 sm:p-2 group-hover:shadow-md group-hover:scale-105 group-hover:border-blue-100">
                       <Image src="https://www.google.com/s2/favicons?domain=xfinity.com&sz=128" alt="Xfinity" width={64} height={64} className="object-contain max-h-[80%] max-w-[80%] mix-blend-multiply transition-transform duration-500" referrerPolicy="no-referrer" priority />
                     </div>
                     <div className="flex flex-col min-w-0">
                       <span className="font-bold text-slate-900 text-xs sm:text-base tracking-tight truncate">Xfinity</span>
                       <span className="text-[9px] sm:text-xs text-slate-500 font-medium hidden sm:block truncate">Equipment incl.</span>
                     </div>
                   </div>
                   <div className="w-12 shrink-0 sm:w-[30%] flex flex-col items-center justify-center">
                     <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-0 sm:gap-1">
                       <span className="font-extrabold text-slate-900 text-sm sm:text-lg tracking-tight leading-none">1200</span>
                       <span className="font-semibold text-slate-500 text-[8px] sm:text-[10px] uppercase mt-0.5 sm:mt-0">Mbps</span>
                     </div>
                     <span className="text-[10px] sm:text-xs text-blue-600 font-semibold flex items-center gap-1 bg-blue-50 px-2 py-0.5 rounded-full mt-1 border border-blue-100 hidden sm:flex">
                       <Zap className="h-3 w-3" /> Cable
                     </span>
                   </div>
                   <div className="w-16 shrink-0 sm:w-[30%] flex flex-col items-end justify-center pt-0.5 sm:pt-1">
                     <span className="font-bold text-slate-900 text-sm sm:text-lg tracking-tight w-full text-right">$70<span className="text-slate-400 text-[10px] sm:text-sm font-semibold">/mo</span></span>
                     <span className="text-[10px] text-slate-400 font-medium hidden sm:block mt-0.5">1-yr promo</span>
                   </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="relative z-10 flex items-center bg-white p-3 sm:p-5 rounded-2xl md:rounded-3xl shadow-[0_8px_30px_rgba(59,130,246,0.06),inset_0_1px_0_rgba(255,255,255,1)] border border-white hover:shadow-[0_20px_40px_-5px_rgba(37,99,235,0.15),0_0_0_1px_rgba(37,99,235,0.1)] transition-all duration-300 cursor-default group"
                >
                   <div className="flex-1 min-w-0 sm:w-[40%] sm:flex-none flex items-center gap-2 sm:gap-5 pr-1 sm:pr-2">
                     <div className="w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center shrink-0 transition-all duration-300 bg-white border border-slate-100 rounded-[10px] sm:rounded-2xl shadow-sm p-1.5 sm:p-2 group-hover:shadow-md group-hover:scale-105 group-hover:border-blue-100">
                        <Image src="https://www.google.com/s2/favicons?domain=t-mobile.com&sz=128" alt="T-Mobile" width={64} height={64} className="object-contain max-h-[80%] max-w-[80%] mix-blend-multiply transition-transform duration-500" referrerPolicy="no-referrer" priority />
                     </div>
                     <div className="flex flex-col min-w-0">
                       <span className="font-bold text-slate-900 text-xs sm:text-base tracking-tight truncate">T-Mobile 5G</span>
                       <span className="text-[9px] sm:text-xs text-slate-500 font-medium hidden sm:block truncate">Price lock</span>
                     </div>
                   </div>
                   <div className="w-12 shrink-0 sm:w-[30%] flex flex-col items-center justify-center">
                     <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-0 sm:gap-1">
                       <span className="font-extrabold text-slate-900 text-sm sm:text-lg tracking-tight leading-none">245</span>
                       <span className="font-semibold text-slate-500 text-[8px] sm:text-[10px] uppercase mt-0.5 sm:mt-0">Mbps</span>
                     </div>
                     <span className="text-[10px] sm:text-xs text-pink-600 font-semibold flex items-center gap-1 bg-pink-50 px-2 py-0.5 rounded-full mt-1 border border-pink-100 hidden sm:flex">
                       <Wifi className="h-3 w-3" /> Wireless
                     </span>
                   </div>
                   <div className="w-16 shrink-0 sm:w-[30%] flex flex-col items-end justify-center pt-0.5 sm:pt-1">
                     <span className="font-bold text-slate-900 text-sm sm:text-lg tracking-tight w-full text-right">$50<span className="text-slate-400 text-[10px] sm:text-sm font-semibold">/mo</span></span>
                     <span className="text-[10px] text-slate-400 font-medium hidden sm:block mt-0.5">Autopay + taxes</span>
                   </div>
                </motion.div>
                
             </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Carousel Beneath Hero */}
      <section className="py-12 border-t border-b border-slate-200 bg-white shadow-sm z-20 relative">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
            Compare packages from the nation&apos;s leading providers
          </p>
          <div className="relative flex overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] py-6 group cursor-default">
            <div className="flex whitespace-nowrap w-max flex-nowrap animate-marquee">
              {[...PROVIDERS, ...PROVIDERS].map((provider, i) => (
                <div key={`${provider.name}-${i}`} className="ml-4 sm:ml-8 flex shrink-0 items-center justify-center w-36 h-20 sm:w-48 sm:h-28 bg-white rounded-2xl transition-all duration-300 px-4 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 hover:border-blue-100 group">
                   <Image 
                      src={provider.logoUrl} 
                      alt={provider.name} 
                      width={160}
                      height={80}
                      className={`max-h-[90%] max-w-[95%] object-contain mix-blend-multiply contrast-[1.05] brightness-[1.05] ${provider.logoScale} transition-all duration-300 group-hover:scale-110`}
                      referrerPolicy="no-referrer"
                      priority
                   />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
             transition={{ duration: 0.5 }}
             className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter text-slate-900 mb-6">Why Choose Us?</h2>
            <p className="text-lg sm:text-xl font-medium text-slate-500">
              We make finding and comparing your next internet provider simple, fast, and completely transparent.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.1 }}
               className="bg-[#FBFBFD] p-8 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group relative overflow-hidden"
            >
              <div className="w-16 h-16 bg-blue-50 border border-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 transition-transform relative z-10">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">Unbiased Data</h3>
              <p className="text-slate-500 font-medium leading-relaxed relative z-10">
                We present all available options for your area fairly, so you get real facts and transparent comparisons, not marketing spin.
              </p>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="bg-[#FBFBFD] p-8 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group relative overflow-hidden"
            >
               <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 transition-transform relative z-10">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">Premium Service</h3>
              <p className="text-slate-500 font-medium leading-relaxed relative z-10">
                Our tools process thousands of plans instantly to help you find a reliable and lightning-fast connection without the hassle.
              </p>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.3 }}
               className="bg-[#FBFBFD] p-8 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group relative overflow-hidden"
            >
               <div className="w-16 h-16 bg-sky-50 border border-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mb-6 transition-transform relative z-10">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">Save Money</h3>
              <p className="text-slate-500 font-medium leading-relaxed relative z-10">
                We help you avoid hidden fees, compare real pricing, and discover the best promos and bundle deals to keep your bill low.
              </p>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-sky-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Simple Help For Choosing A New Internet Connection */}
      <section className="relative py-32 bg-slate-50 text-slate-900 overflow-hidden border-b border-slate-200">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-blue-500/5 to-transparent blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-t from-indigo-500/5 to-transparent blur-2xl pointer-events-none"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter mb-6 text-slate-900 leading-[1.1]">Simple Help For Choosing A New Internet Connection</h2>
            <p className="text-slate-500 text-lg sm:text-xl font-medium tracking-tight leading-relaxed mb-6">
              Finding the right internet plan is not always easy. Different providers may offer different speeds, prices, installation options, equipment fees, and contract terms depending on your location.
            </p>
            <p className="text-slate-500 text-lg sm:text-xl font-medium tracking-tight leading-relaxed">
               At Shop Internet Online, we help customers review available options in simple language. Whether you need internet for working from home, streaming, gaming, online classes, or basic browsing, our team can help you understand what may be suitable for your needs and budget.
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-slate-900">How We Can Help!</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.6, delay: 0.1 }}
               className="bg-white rounded-[2rem] p-8 sm:p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col items-center text-center transition-all duration-300 hover:shadow-blue-900/5 group"
            >
              <div className="h-20 w-20 bg-blue-50 border border-blue-100 rounded-[1.25rem] flex items-center justify-center mb-8 shadow-sm transition-transform duration-300">
                <Globe className="h-10 w-10 text-blue-600" />
              </div>
              <h4 className="text-2xl font-bold tracking-tight text-slate-900 mb-4">New Internet Connection</h4>
              <p className="text-slate-500 text-base font-medium leading-relaxed mb-10 flex-1">
                Looking for a new internet service at your home? We can help you check available options in your area and compare plans based on speed, price, and service type.
              </p>
              <a href="tel:+18662541870" className="w-full"><Button className="w-full bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-xl h-14 font-bold text-base transition-all gap-2 shadow-none border-none"><PhoneCall className="h-5 w-5" />Call us</Button></a>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="bg-white rounded-[2rem] p-8 sm:p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col items-center text-center transition-all duration-300 hover:shadow-indigo-900/5 group relative"
            >
               <div className="absolute top-0 right-1/2 translate-x-1/2 -mt-4 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">Most Popular</div>
              <div className="h-20 w-20 bg-indigo-50 border border-indigo-100 rounded-[1.25rem] flex items-center justify-center mb-8 shadow-sm transition-transform duration-300">
                <Wifi className="h-10 w-10 text-indigo-600" />
              </div>
              <h4 className="text-2xl font-bold tracking-tight text-slate-900 mb-4">Internet Plan Comparison</h4>
              <p className="text-slate-500 text-base font-medium leading-relaxed mb-10 flex-1">
                We help explain plan details such as monthly pricing, download speeds, upload speeds, installation charges, equipment fees, and contract terms.
              </p>
              <a href="tel:+18662541870" className="w-full"><Button className="w-full bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white rounded-xl h-14 font-bold text-base transition-all gap-2 shadow-none border-none"><PhoneCall className="h-5 w-5" />Call us</Button></a>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.6, delay: 0.3 }}
               className="bg-white rounded-[2rem] p-8 sm:p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col items-center text-center transition-all duration-300 hover:shadow-sky-900/5 group"
            >
              <div className="h-20 w-20 bg-sky-50 border border-sky-100 rounded-[1.25rem] flex items-center justify-center mb-8 shadow-sm transition-transform duration-300">
                <Monitor className="h-10 w-10 text-sky-600" />
              </div>
              <h4 className="text-2xl font-bold tracking-tight text-slate-900 mb-4">Budget-Based Guidance</h4>
              <p className="text-slate-500 text-base font-medium leading-relaxed mb-10 flex-1">
                Your monthly budget matters. Our team can help you look for options that fit your financial situation while still meeting your basic internet needs.
              </p>
              <a href="tel:+18662541870" className="w-full"><Button className="w-full bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white rounded-xl h-14 font-bold text-base transition-all gap-2 shadow-none border-none"><PhoneCall className="h-5 w-5" />Call us</Button></a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Split - How it works */}
      <section className="py-24 bg-[#FBFBFD]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div 
               initial={{ opacity: 0, x: -40 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter text-slate-900 leading-[1.05] mb-6">Stop overpaying for your internet connection.</h2>
              <p className="text-lg sm:text-xl font-medium tracking-tight text-slate-500 mb-8 leading-relaxed">
                We compare prices, speeds, and hidden fees across all major ISPs so you don&apos;t have to. Our data is updated daily to guarantee you the best possible deals without the headache of calling multiple companies.
              </p>
              
              <div className="space-y-5">
                {[
                  "Find exact availability by ZIP code.",
                  "Compare real speeds and monthly pricing.",
                  "Discover exclusive bundle deals.",
                  "Read unbiased reviews from real users."
                ].map((feature, i) => (
                  <motion.div 
                     key={i} 
                     initial={{ opacity: 0, y: 10 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
                     transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                     className="flex flex-row items-center gap-4"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="text-slate-700 font-medium text-lg tracking-tight">{feature}</span>
                  </motion.div>
                ))}
              </div>
              
              <Link href="/compare" prefetch={true} className="inline-block mt-10">
                <Button className="bg-blue-600 text-white px-8 py-6 rounded-2xl text-[16px] font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-xl shadow-blue-900/10">
                  Compare Providers Now <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: 40 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.6 }}
               className="relative rounded-[2.5rem] bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] p-8 sm:p-12 shadow-[0_30px_60px_-15px_rgba(30,27,75,0.5)] overflow-hidden border border-indigo-900/30"
            >
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[60px] rounded-full"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/15 blur-[60px] rounded-full"></div>
               <div className="relative z-10 flex flex-col gap-6">
                 <div className="bg-white/10 border border-white/10 rounded-2xl p-6 text-white flex items-center justify-between">
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Standard Cable</div>
                      <div className="text-2xl font-bold">1.2 Gbps</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-400 mb-1">Monthly</div>
                      <div className="text-xl font-bold">$79.99</div>
                    </div>
                 </div>
                 <div className="bg-gradient-to-r from-blue-600 to-indigo-600 border border-blue-400 rounded-2xl p-6 text-white flex items-center justify-between shadow-2xl shadow-blue-900/50 transform scale-105 z-20 relative">
                    <div className="absolute -top-3 -right-3 bg-sky-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-sky-300">Top Rated</div>
                    <div>
                      <div className="text-sm text-blue-100 mb-1">Fiber Optic (Symmetrical)</div>
                      <div className="text-2xl font-bold">2.0 Gbps</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-blue-100 mb-1">Monthly</div>
                      <div className="text-xl font-bold">$65.00</div>
                    </div>
                 </div>
                 <div className="bg-white/5 border border-white/5 rounded-2xl p-6 text-white flex items-center justify-between opacity-50">
                    <div>
                      <div className="text-sm text-slate-400 mb-1">5G Home</div>
                      <div className="text-2xl font-bold">300 Mbps</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-400 mb-1">Monthly</div>
                      <div className="text-xl font-bold">$50.00</div>
                    </div>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Types of Internet */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
             transition={{ duration: 0.5 }}
             className="text-center md:flex flex-col items-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter text-slate-900 leading-[1.05] mb-6">Compare Connection Types</h2>
            <p className="text-lg sm:text-xl font-medium tracking-tight text-slate-500 max-w-2xl">Not sure which technology fits your home? Here&apos;s a quick breakdown of what&apos;s available.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.1 }}
               className="bg-[#FBFBFD] p-8 rounded-[2rem] border border-slate-200 hover:shadow-xl shadow-slate-200/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="h-14 w-14 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center mb-6 transition-transform shadow-sm relative z-10">
                <Zap className="h-7 w-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">Fiber Optic</h3>
              <p className="text-slate-500 text-[15px] font-medium leading-relaxed mb-6 relative z-10">The gold standard. Symmetrical upload and download speeds up to 5,000 Mbps. Perfect for heavy gaming, streaming, and large households.</p>
              <span className="inline-flex rounded-full bg-white border border-indigo-100 px-3 py-1 text-[11px] uppercase tracking-wider font-bold text-indigo-700 shadow-sm relative z-10">Best Performance</span>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="bg-[#FBFBFD] p-8 rounded-[2rem] border border-slate-200 hover:shadow-xl shadow-slate-200/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="h-14 w-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mb-6 transition-transform shadow-sm relative z-10">
                 <Monitor className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">Cable Internet</h3>
              <p className="text-slate-500 text-[15px] font-medium leading-relaxed mb-6 relative z-10">Widely available with fast downloads up to 1,200 Mbps. Slower uploads than fiber but excellent for consistent streaming and daily usage.</p>
              <span className="inline-flex rounded-full bg-white border border-blue-100 px-3 py-1 text-[11px] uppercase tracking-wider font-bold text-blue-700 shadow-sm relative z-10">Most Available</span>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.3 }}
               className="bg-[#FBFBFD] p-8 rounded-[2rem] border border-slate-200 hover:shadow-xl shadow-slate-200/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="h-14 w-14 bg-sky-50 border border-sky-100 rounded-2xl flex items-center justify-center mb-6 transition-transform shadow-sm relative z-10">
                <Wifi className="h-7 w-7 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">5G Home</h3>
              <p className="text-slate-500 text-[15px] font-medium leading-relaxed mb-6 relative z-10">Wireless internet running on cell towers. Offers incredibly easy plug-and-play setup with no cables or technician visits required.</p>
              <span className="inline-flex rounded-full bg-white border border-sky-100 px-3 py-1 text-[11px] uppercase tracking-wider font-bold text-sky-700 shadow-sm relative z-10">Easiest Setup</span>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-sky-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
               transition={{ duration: 0.5, delay: 0.4 }}
               className="bg-[#FBFBFD] p-8 rounded-[2rem] border border-slate-200 hover:shadow-xl shadow-slate-200/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="h-14 w-14 bg-slate-100 border border-slate-200 rounded-2xl flex items-center justify-center mb-6 transition-transform shadow-sm relative z-10">
                <Globe className="h-7 w-7 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 relative z-10">Satellite</h3>
              <p className="text-slate-500 text-[15px] font-medium leading-relaxed mb-6 relative z-10">Essential lifelines for rural areas where fiber, cable, or 5G haven&apos;t reached yet. Ubiquitous coverage, though speeds run slower.</p>
              <span className="inline-flex rounded-full bg-white border border-slate-200 px-3 py-1 text-[11px] uppercase tracking-wider font-bold text-slate-700 shadow-sm relative z-10">Rural Ready</span>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#0f172a] to-[#0f172a]"></div>
        <div className="mx-auto max-w-4xl px-6 text-center relative z-10">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
             transition={{ duration: 0.5 }}
             className="text-4xl sm:text-6xl font-bold tracking-tighter text-white mb-6"
          >
            Ready to upgrade your internet?
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
             transition={{ duration: 0.5, delay: 0.1 }}
             className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Join thousands of users who found better speeds and lower prices using Shop Internet Online. Enter your ZIP code and browse available options instantly.
          </motion.p>
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/plans" prefetch={true} className="w-full sm:w-auto">
               <Button className="w-full h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] transition-all">
                 Find Plans Near Me
               </Button>
            </Link>
            <a href="tel:+18662541870" className="w-full sm:w-auto">
               <Button variant="outline" className="w-full h-14 px-8 rounded-2xl bg-white/5 border-white/10 text-white hover:bg-white/10 font-bold text-lg transition-all">Call us</Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
