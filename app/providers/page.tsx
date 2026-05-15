"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Zap, Shield, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROVIDERS } from "@/lib/providers";

export default function ProvidersPage() {
  return (
    <div className="pt-16 pb-32 bg-slate-50 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-center mx-auto mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900"
          >
            Internet Providers
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Compare the best high-speed internet providers in your area. Find top speeds, the cheapest plans, and the most reliable connections.
          </motion.p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {PROVIDERS.map((provider, i) => (
            <motion.div
              key={provider.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative z-10 p-6 sm:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-blue-200/50 shadow-[0_-20px_80px_-20px_rgba(59,130,246,0.15),inset_0_1px_0_rgba(255,255,255,1)] hover:shadow-lg bg-gradient-to-b from-blue-50/90 via-[#f0f5ff]/60 to-[#f8fafc]/40 overflow-hidden transition-all duration-300"
            >
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-4/5 h-40 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none z-0"></div>
              <div className="relative z-10">
              <div className="flex flex-col sm:flex-row gap-6 sm:items-center justify-between">
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center shrink-0 transition-transform bg-white border border-slate-100 rounded-[12px] sm:rounded-[1rem] shadow-sm p-1 sm:p-1.5 overflow-hidden relative isolate">
                    <Image 
                      src={provider.logoUrl} 
                      alt={provider.name} 
                      width={80}
                      height={80}
                      className={`object-contain w-full h-full mix-blend-multiply contrast-[1.05] brightness-[1.05] ${provider.logoScale}`} 
                      referrerPolicy="no-referrer"
                      priority
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        ((e.target as HTMLImageElement).parentElement as HTMLElement).innerHTML = `<span class="text-xl font-bold text-slate-400">${provider.name.charAt(0)}</span>`;
                      }} 
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 leading-tight">{provider.name}</h2>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-semibold text-amber-500">{provider.rating} / 5</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8 mb-8 p-5 rounded-2xl bg-white/50 border border-slate-100/50">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Top Speed</p>
                  <p className="font-semibold text-slate-900 flex items-center gap-2"><Zap className="h-4 w-4 text-blue-600" /> {provider.speed}</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Starting At</p>
                  <p className="font-bold text-slate-900">{provider.price}</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-[13px] font-bold text-slate-900 mb-3 uppercase tracking-wide">Top Features</h3>
                <ul className="flex flex-col gap-y-3">
                  {provider.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={`/providers/${provider.slug}`} prefetch={true} className="block">
                <Button className="w-full bg-slate-900 text-white hover:bg-slate-800 rounded-xl py-6 text-base font-bold shadow-sm transition-all h-auto">
                  View Provider
                </Button>
              </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
