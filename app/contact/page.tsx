"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="pt-24 pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-muted-foreground"
          >
            Need help finding the right provider or have a question about our comparison tool? We&apos;re here to help.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            <div>
               <h3 className="text-2xl font-bold font-display mb-6">Contact Information</h3>
               <p className="text-muted-foreground mb-8">Fill out the form and our team will get back to you within 24 hours.</p>
               
               <div className="space-y-6">
                 <div className="flex items-center gap-4 group">
                   <div className="h-12 w-12 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 transition-transform">
                     <Phone className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="font-semibold text-foreground">Phone</p>
                     <a href="tel:+18662541870" className="text-muted-foreground hover:text-indigo-600 transition-colors">+1 866 254 1870</a>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4 group">
                   <div className="h-12 w-12 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 transition-transform">
                     <Mail className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="font-semibold text-foreground">Email</p>
                     <p className="text-muted-foreground">hello@shopinternetonline.com</p>
                   </div>
                 </div>
                 
                 <div className="flex items-center gap-4 group">
                   <div className="h-12 w-12 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 transition-transform">
                     <MapPin className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="font-semibold text-foreground">Headquarters</p>
                     <p className="text-muted-foreground">123 Tech Avenue, San Francisco, CA</p>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-8 shadow-xl"
          >
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium">First name</label>
                  <Input id="firstName" placeholder="John" className="bg-zinc-50 dark:bg-zinc-900" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">Last name</label>
                  <Input id="lastName" placeholder="Doe" className="bg-zinc-50 dark:bg-zinc-900" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email address</label>
                <Input id="email" type="email" placeholder="john@example.com" className="bg-zinc-50 dark:bg-zinc-900" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea id="message" placeholder="How can we help you?" className="min-h-[120px] bg-zinc-50 dark:bg-zinc-900" />
              </div>
              <Button type="submit" className="w-full h-12 rounded-full text-base font-semibold shadow-lg">
                Send Message <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
