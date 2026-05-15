"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Star, Shield, Zap, Info, ChevronRight, PhoneCall, Phone, Check, X, Rocket, Timer, Headset, Activity, Target, Tv, Smartphone, Clapperboard, Users, PlaySquare, Unlock, Truck, XCircle, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import Image from "next/image";
import { PROVIDERS } from "@/lib/providers";

export default function ProviderDetailClient({ slug }: { slug: string }) {
  const provider = PROVIDERS.find(p => p.slug === slug) || PROVIDERS[0];
  const providerName = provider.name;

  const brandColor = slug === 'verizon' ? 'bg-red-600' :
                     slug === 'att' ? 'bg-blue-600' :
                     'bg-blue-600'; // Match all to blue theme by default

  return (
    <div className="pb-32">
      {/* Hero */}
      <div className="relative pt-24 pb-16 overflow-hidden">
        <div className={`absolute inset-0 ${brandColor} opacity-5 -z-10`}></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <Link href="/providers" prefetch={true} className="hover:text-foreground">Providers</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{providerName}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shrink-0 bg-white border border-slate-100 rounded-[1rem] shadow-lg p-2 overflow-hidden relative isolate">
                  <Image 
                    src={provider.logoUrl} 
                    alt={provider.name} 
                    width={96}
                    height={96}
                    className={`object-contain w-full h-full mix-blend-multiply contrast-[1.05] brightness-[1.05] ${provider.logoScale}`} 
                    referrerPolicy="no-referrer"
                    priority
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      ((e.target as HTMLImageElement).parentElement as HTMLElement).innerHTML = `<span class="text-3xl font-bold text-slate-400">${provider.name.charAt(0)}</span>`;
                    }}
                  />
                </div>
                <div>
                  <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{providerName}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className={`h-5 w-5 ${i <= Math.floor(provider.rating) ? 'text-amber-500 fill-current' : i === Math.ceil(provider.rating) && provider.rating % 1 !== 0 ? 'text-amber-500 fill-current opacity-50' : 'text-slate-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{provider.rating}/5 (2,451 reviews)</span>
                  </div>
                </div>
              </div>
          <p className="text-lg text-muted-foreground mb-8">
            {provider.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:+18662541870" className={`inline-flex items-center justify-center rounded-full h-14 px-8 text-lg gap-2 transition-transform active:scale-95 border-2 hover:bg-slate-50 border-blue-600 text-blue-600`}>
              <PhoneCall className="h-5 w-5" />Call to order</a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black p-8 shadow-xl">
             <h3 className="font-display font-bold text-2xl mb-6">At a Glance</h3>
             <div className="space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <span className="text-muted-foreground flex items-center gap-2"><Zap className="h-5 w-5" /> Max Speed</span>
                  <span className="font-bold text-lg">{provider.speed}</span>
                </div>
                <div className="flex justify-between items-center border-b pb-4">
                  <span className="text-muted-foreground flex items-center gap-2"><CheckCircle2 className="h-5 w-5" /> Starting Price</span>
                  <span className="font-bold text-lg">{provider.price}</span>
                </div>
                <div className="flex flex-col gap-3 pb-2 pt-2">
                  <span className="text-muted-foreground flex items-center gap-2"><Shield className="h-5 w-5" /> Top Features</span>
                  <ul className="space-y-2 mt-2">
                    {provider.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm font-medium">
                        <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
             </div>
          </div>
        </motion.div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <div className="w-full mt-12">
          <div className="w-full">
            {'plans' in provider && provider.plans ? (
                <div className="space-y-6">
                  <h2 className={`text-center font-bold text-3xl mb-8 ${brandColor.replace('bg-', 'text-')}`}>
                  {provider.name} Packages
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {provider.plans.map((plan, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className={`rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 relative bg-white dark:bg-black group hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col`}
                    >
                      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors uppercase">{plan.name}</h3>
                      <p className="font-semibold mb-6">{plan.devices}</p>
                      
                      <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-3xl font-bold">$</span>
                        <span className="text-5xl font-bold tracking-tighter">{plan.price}</span>
                        <span className="text-muted-foreground">/mo</span>
                      </div>
                      <p className="text-sm font-medium text-slate-500 mb-8">{plan.priceLabel.replace('$' + plan.price, '').trim()}</p>
                      
                      <ul className="space-y-4 mb-8 flex-1">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm">
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-500" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <a href={plan.phone} className="block w-full">
                        <Button className={`w-full rounded-full ${brandColor} text-white hover:opacity-90 font-semibold h-12 flex items-center justify-center gap-2`}>
                          <Phone className="h-4 w-4" />Call to order</Button>
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Connect", speed: "150 Mbps", price: "19.99", recommended: false },
                  { name: "Fast", speed: "400 Mbps", price: "35.00", recommended: true },
                  { name: "Gigabit Extra", speed: "1200 Mbps", price: "60.00", recommended: false },
                ].map((plan, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`rounded-3xl p-8 border ${plan.recommended ? 'border-indigo-500 shadow-xl' : 'border-zinc-200 dark:border-zinc-800'} relative bg-white dark:bg-black group hover:shadow-2xl transition-all duration-300 overflow-hidden`}
                  >
                    {plan.recommended && <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase">Best Value</div>}
                    <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{plan.name}</h3>
                    <p className="text-muted-foreground mb-6">Up to {plan.speed}</p>
                    <div className="flex items-baseline gap-1 mb-8">
                      <span className="text-3xl font-bold">$</span>
                      <span className="text-5xl font-bold tracking-tighter">{plan.price}</span>
                      <span className="text-muted-foreground">/mo</span>
                    </div>
                    <ul className="space-y-4 mb-8">
                      {provider.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="tel:+18662541870" className="w-full">
                      <Button className={`w-full rounded-full ${plan.recommended ? brandColor + ' text-white hover:opacity-90' : ''}`} variant={plan.recommended ? "default" : "outline"}>Call to order</Button>
                    </a>
                  </motion.div>
                ))}
            </div>
            )}
            </div>
          </div>

        {/* Custom Xfinity Sections */}
        {provider.slug === 'xfinity' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-24"
          >
            {/* Section 1: Why Consider */}
            <section className="bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl p-8 sm:p-12 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 relative h-[400px] w-full rounded-2xl overflow-hidden bg-white dark:bg-black shadow-xl flex items-center justify-center p-8 border border-zinc-200 dark:border-zinc-800">
                   <div className="absolute top-10 left-10 text-zinc-200/50 dark:text-zinc-800/50">
                     <Zap size={80} />
                   </div>
                   <div className="absolute bottom-10 right-10 text-blue-200/20 dark:text-blue-900/20">
                     <CheckCircle2 size={100} />
                   </div>
                   <div className="z-10 text-center">
                     <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 shadow-inner ring-4 ring-white dark:ring-black ring-offset-4 ring-offset-blue-50 dark:ring-offset-blue-900/20">
                       <Zap size={48} className="fill-current" />
                     </div>
                     <h3 className="text-3xl font-bold text-foreground mb-2">Power Your Home</h3>
                     <p className="text-muted-foreground font-medium">Reliable connection for all devices</p>
                   </div>
                </div>
                <div className="order-1 md:order-2 space-y-8">
                  <div>
                     <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-blue-400 text-blue-600 dark:text-blue-400 bg-white dark:bg-black shadow-sm">
                       <span className="text-5xl font-bold">?</span>
                     </div>
                     <h2 className="text-4xl font-bold text-foreground mb-4 tracking-tight">Why Consider Xfinity?</h2>
                     <p className="text-lg text-muted-foreground font-medium tracking-wide uppercase text-sm">Xfinity May Be a Good Fit If You Need:</p>
                  </div>
                  
                  <ul className="space-y-4">
                    {[
                      "Internet for everyday browsing and streaming",
                      "A prepaid internet option",
                      "Faster internet for multiple users",
                      "Home Wi-Fi for several connected devices",
                      "Internet for remote work, gaming, and video calls",
                      "Internet with TV, mobile, or bundle options where available",
                      "Higher-speed plans for large households and heavy usage"
                    ].map((item, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-4 text-foreground"
                      >
                        <CheckCircle2 className="h-6 w-6 shrink-0 text-blue-500 mt-0.5" />
                        <span className="text-lg font-medium">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* Custom AT&T Sections */}
        {provider.slug === 'att' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-24"
          >
            <section className="bg-white dark:bg-black rounded-3xl p-8 sm:p-12 border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground tracking-tight">The Choice Is Simple</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  There&apos;s never been a better time to switch. See how AT&amp;T compares with other providers.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr>
                      <th className="p-4 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 w-2/5"></th>
                      <th className="p-4 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-center font-bold text-foreground">AT&amp;T Fiber</th>
                      <th className="p-4 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-center font-bold text-foreground">Spectrum</th>
                      <th className="p-4 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-center font-bold text-foreground">Xfinity</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 font-medium text-foreground">Fastest speed available</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center text-sm font-medium text-foreground bg-zinc-50/50 dark:bg-zinc-900/20">
                        <div className="flex flex-col items-center justify-center">
                          <span>5 GIG Internet</span>
                          <span className="text-muted-foreground text-xs font-normal">(Ltd. availability/areas)</span>
                        </div>
                      </td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center text-sm font-medium text-muted-foreground">1 GIG Internet</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center text-sm font-medium text-muted-foreground">2 GIG Internet</td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 font-medium text-foreground">100% fiber network</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center bg-zinc-50/50 dark:bg-zinc-900/20"><Check className="h-5 w-5 text-green-600 dark:text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><X className="h-5 w-5 text-red-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><X className="h-5 w-5 text-red-500 mx-auto" strokeWidth={3} /></td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 font-medium text-foreground">Equal upload & download speeds</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center bg-zinc-50/50 dark:bg-zinc-900/20"><Check className="h-5 w-5 text-green-600 dark:text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><X className="h-5 w-5 text-red-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><X className="h-5 w-5 text-red-500 mx-auto" strokeWidth={3} /></td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 font-medium text-foreground">Unlimited internet data included</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center bg-zinc-50/50 dark:bg-zinc-900/20"><Check className="h-5 w-5 text-green-600 dark:text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" strokeWidth={3} /></td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 font-medium text-foreground">No annual contract</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center bg-zinc-50/50 dark:bg-zinc-900/20"><Check className="h-5 w-5 text-green-600 dark:text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" strokeWidth={3} /></td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 font-medium text-foreground">Equipment fee included</td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center bg-zinc-50/50 dark:bg-zinc-900/20"><Check className="h-5 w-5 text-green-600 dark:text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" strokeWidth={3} /></td>
                      <td className="p-4 border border-zinc-200 dark:border-zinc-800 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" strokeWidth={3} /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </motion.div>
        )}

        {/* Custom Frontier Sections */}
        {provider.slug === 'frontier' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-24"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-black rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <Rocket className="h-14 w-14 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">Expert installation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enjoy a smooth setup with <strong className="text-foreground font-medium">free professional installation included with every fiber order</strong>.
                </p>
              </div>

              <div className="bg-white dark:bg-black rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <Timer className="h-14 w-14 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">Unlimited data, no caps</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enjoy the full power of the internet with <strong className="text-foreground font-medium">unlimited data and no overage fees</strong>.
                </p>
              </div>

              <div className="bg-white dark:bg-black rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <Headset className="h-14 w-14 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">24/7 service</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our expert technical support team is available <strong className="text-foreground font-medium">24/7 to assist you</strong>.
                </p>
              </div>
            </div>
          </motion.div>
        )}
        {/* Custom Optimum Sections */}
        {provider.slug === 'optimum' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-24"
          >
            <div className="bg-blue-600 dark:bg-blue-700 rounded-3xl p-6 sm:p-8 shadow-lg">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[100px] hover:bg-white/20 transition-colors">
                  <span className="text-white font-bold text-lg md:text-xl leading-tight">99.9%<br/>Reliable</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[100px] hover:bg-white/20 transition-colors">
                  <span className="text-white font-bold text-lg md:text-xl leading-tight">Equipment<br/>Included</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[100px] hover:bg-white/20 transition-colors">
                  <span className="text-white font-bold text-lg md:text-xl leading-tight">30 days money back<br/>Guarantee</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[100px] hover:bg-white/20 transition-colors">
                  <span className="text-white font-bold text-lg md:text-xl leading-tight">Free Self<br/>Install</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[100px] hover:bg-white/20 transition-colors col-span-2 md:col-span-1">
                  <span className="text-white font-bold text-lg md:text-xl leading-tight">No Annual<br/>Contract</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Custom Kinetic Sections */}
        {provider.slug === 'kinetic' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-24"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-black rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <Activity className="h-14 w-14 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">No Congestion</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enjoy reliable internet speeds with smooth performance and no network congestion.
                </p>
              </div>

              <div className="bg-white dark:bg-black rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <Rocket className="h-14 w-14 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">No data caps</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enjoy unlimited data so you can surf, stream, and stay connected without restrictions or interruptions.
                </p>
              </div>

              <div className="bg-white dark:bg-black rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <Target className="h-14 w-14 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 text-foreground tracking-tight">No annual contracts</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enjoy the flexibility to change or cancel your service at any time with no penalties.
                </p>
              </div>
            </div>
          </motion.div>
        )}
        {/* Custom DIRECTV Sections */}
        {provider.slug === 'directv' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-12 mb-12"
          >
            <div className="text-center mb-10 max-w-4xl mx-auto px-4">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-foreground tracking-tight uppercase">What you get in your DIRECTV package.</h2>
                <p className="text-sm md:text-base text-muted-foreground mb-4">
                  DIRECTV packages may include a variety of entertainment options depending on the selected plan and availability in your area. Customers may be able to access live TV channels, sports coverage, movies, news, family programming, premium channels, and on-demand content.
                </p>
                <p className="text-sm md:text-base text-muted-foreground">
                  Shop Internet Online helps you review available DIRECTV package options, compare channel choices, and understand pricing, equipment, and service terms before you decide.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
              {/* Card 1 */}
              <div className="bg-white dark:bg-black rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-800 shadow-sm text-center flex flex-col items-center hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
                <Tv className="h-10 w-10 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-4 text-foreground tracking-tight">Live TV Channels</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
                  Watch a variety of live TV channels, including entertainment, news, lifestyle, and local programming where available.
                </p>
                <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 transition-colors">
                  <Phone className="h-4 w-4" /> CALL NOW
                </a>
              </div>

              {/* Card 2 */}
              <div className="bg-white dark:bg-black rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-800 shadow-sm text-center flex flex-col items-center hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
                <Smartphone className="h-10 w-10 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-4 text-foreground tracking-tight">Sports Coverage</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
                  Selected packages may include access to live sports, regional sports networks, and popular sports channels.
                </p>
                <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 transition-colors">
                  <Phone className="h-4 w-4" /> CALL NOW
                </a>
              </div>

              {/* Card 3 */}
              <div className="bg-white dark:bg-black rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-800 shadow-sm text-center flex flex-col items-center hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
                <Clapperboard className="h-10 w-10 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-4 text-foreground tracking-tight">Movies & Entertainment</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
                  Enjoy movies, shows, and entertainment channels depending on your selected DIRECTV package.
                </p>
                <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 transition-colors">
                  <Phone className="h-4 w-4" /> CALL NOW
                </a>
              </div>

              {/* Card 4 - Spans differently to center if 5 items */}
              <div className="bg-white dark:bg-black rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-800 shadow-sm text-center flex flex-col items-center hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 md:col-start-1 lg:col-start-auto lg:translate-x-1/2">
                <Users className="h-10 w-10 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-4 text-foreground tracking-tight">Family Programming</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
                  Find TV options suitable for family viewing, including kids, lifestyle, educational, and general entertainment channels.
                </p>
                <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 transition-colors">
                  <Phone className="h-4 w-4" /> CALL NOW
                </a>
              </div>

              {/* Card 5 */}
              <div className="bg-white dark:bg-black rounded-3xl p-8 border-2 border-slate-100 dark:border-slate-800 shadow-sm text-center flex flex-col items-center hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 md:col-start-2 lg:col-start-auto lg:translate-x-1/2">
                <PlaySquare className="h-10 w-10 text-blue-600 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-4 text-foreground tracking-tight">On-Demand Content</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
                  Selected DIRECTV services may include access to on-demand shows and movies through compatible devices and service options.
                </p>
                <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 transition-colors">
                  <Phone className="h-4 w-4" /> CALL NOW
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Custom EarthLink Sections */}
        {provider.slug === 'earthlink' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 space-y-12 mb-12"
          >
            <div className="bg-white dark:bg-black rounded-3xl p-8 md:p-12 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-600 to-indigo-600"></div>
              
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-foreground tracking-tight">High-Speed Fiber Internet for Modern Homes</h2>
                
                <div className="flex justify-center items-center gap-2 mb-8">
                  <div className="h-1.5 w-1.5 bg-blue-600 rounded-full"></div>
                  <div className="h-1.5 w-1.5 bg-blue-600 rounded-full"></div>
                  <div className="h-1.5 w-1.5 bg-blue-600 rounded-full"></div>
                  <div className="h-1.5 w-12 bg-blue-600 rounded-full"></div>
                </div>

                <div className="space-y-6 text-muted-foreground text-sm md:text-base leading-relaxed">
                  <p>
                    Unleash the full potential of your home with EarthLink Fiber. Built for modern households that demand uninterrupted connectivity, our fiber-optic technology ensures a seamless experience across all your devices. Whether you&apos;re streaming 4K movies, dominating competitive online games, attending virtual meetings, or powering a home full of smart devices, EarthLink delivers the rock-solid reliability you need.
                  </p>
                  <p>
                    With blistering speeds capable of reaching up to 5 Gigs in select areas, slow loading times and buffering are a thing of the past. Experience the freedom of symmetrical upload and download speeds, giving you the power to share, create, and connect without limits. *Speeds and availability may vary based on your location and selected plan.*
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Custom Viasat Sections */}
        {provider.slug === 'viasat' && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mt-12 mb-12 max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Side - Card */}
              <div className="lg:col-span-5">
                <div className="bg-white dark:bg-black rounded-3xl shadow-lg border border-zinc-200 dark:border-zinc-800 relative overflow-hidden text-center p-8 lg:p-10">
                  <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">High-Speed Internet</p>
                      <h3 className="text-3xl font-bold text-foreground">Unlimited</h3>
                    </div>
                    <p className="text-muted-foreground font-medium">
                      Stream, shop, connect as much as you want
                    </p>
                    <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 transition-colors">
                      CHECK AVAILABILITY
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Side - Features List */}
              <div className="lg:col-span-7 space-y-8">
                <h2 className="text-3xl font-bold text-foreground mb-8">Viasat Unleashed includes:</h2>
                
                <div className="space-y-6">
                  {/* Feature 1 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Unlock className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-1">Unlimited Data</h4>
                      <p className="text-muted-foreground">Browse, shop, stream all you want without worrying about data caps</p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Truck className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-1">Fast & reliable</h4>
                      <p className="text-muted-foreground">Get a reliable and consistent internet experience</p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 mt-1">
                      <XCircle className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-1">No contract</h4>
                      <p className="text-muted-foreground">Enjoy month-to-month service with no long-term commitment</p>
                    </div>
                  </div>

                  {/* Feature 4 */}
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Wrench className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-1">Professional installation</h4>
                      <p className="text-muted-foreground">Certified techs help get your service up and running fast</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <a href={provider.plans[0]?.phone || "tel:+18662541870"} className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-12 px-8 transition-colors">
                    <Phone className="h-4 w-4" /> CALL NOW
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

    </div>
  );
}
