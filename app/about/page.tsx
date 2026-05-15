"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { CheckCircle2, Heart, Award, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold tracking-tight sm:text-6xl"
          >
            We bring transparency to internet pricing.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-xl text-muted-foreground"
          >
            Shop Internet Online was built by former industry insiders who were tired of hidden fees, exploding contracts, and confusing terminology.
          </motion.p>
        </div>

        {/* Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-[500px] rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
          >
            <Image 
              src="https://picsum.photos/seed/office/1000/1200"
              alt="Our office"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-white text-2xl font-bold font-display mb-2">Our Mission</h3>
              <p className="text-zinc-200">To make finding and comparing internet providers as simple as booking a flight.</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-10"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mb-6">
                 <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4">Unbiased Data</h3>
              <p className="text-muted-foreground text-lg">We don&apos;t play favorites. Our algorithm ranks providers based strictly on speed consistency, pricing guarantees, and customer reviews in your specific ZIP code.</p>
            </div>
            
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 mb-6">
                 <Award className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4">Premium Service</h3>
              <p className="text-muted-foreground text-lg">Our dedicated concierges can help you cancel your old provider and schedule your new installation entirely for free.</p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, amount: 0.1, margin: "0px 0px -50px 0px" }}
           className="grid grid-cols-2 md:grid-cols-4 gap-8 rounded-3xl bg-indigo-600 text-white p-12 text-center"
        >
          <div>
            <div className="text-5xl font-bold font-display mb-2">5M+</div>
            <div className="text-indigo-200 font-medium tracking-wide uppercase text-sm">Addresses Scanned</div>
          </div>
          <div>
            <div className="text-5xl font-bold font-display mb-2">250+</div>
            <div className="text-indigo-200 font-medium tracking-wide uppercase text-sm">Providers</div>
          </div>
          <div>
            <div className="text-5xl font-bold font-display mb-2">$12M</div>
            <div className="text-indigo-200 font-medium tracking-wide uppercase text-sm">Saved for users</div>
          </div>
          <div>
            <div className="text-5xl font-bold font-display mb-2">4.9</div>
            <div className="text-indigo-200 font-medium tracking-wide uppercase text-sm">Average Rating</div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
