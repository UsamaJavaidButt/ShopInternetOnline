"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Search, Menu, Wifi, ChevronDown, ChevronRight } from 'lucide-react';
import { PROVIDERS } from '@/lib/providers';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProvidersExpanded, setIsProvidersExpanded] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full h-20 border-b border-slate-100 bg-white/70">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-12 relative">
        {/* Left: Logo */}
        <div className="flex items-center lg:w-[250px] shrink-0">
          <Link href="/" prefetch={true} className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center transition-transform">
              <img src="/icon.svg" alt="logo" className="h-8 w-8 object-contain" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900 hidden sm:block whitespace-nowrap">
              Shop Internet Online
            </span>
          </Link>
        </div>

        {/* Center: Navigation */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-8 text-[15px] font-medium text-slate-500">
          <div className="relative group">
            <Link href="/providers" prefetch={true} className="flex items-center gap-1 hover:text-slate-900 transition-colors py-4">
              Providers <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" />
            </Link>
            
            {/* Desktop Dropdown */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[480px] bg-white rounded-2xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50">
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-3">Available Providers</p>
                <div className="grid grid-cols-2 gap-2">
                  {PROVIDERS.map((provider) => (
                    <Link 
                      key={provider.slug} 
                      href={`/providers/${provider.slug}`} 
                      prefetch={true}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group/item"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 text-sm group-hover/item:text-blue-600 transition-colors truncate">{provider.name}</div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-3 px-3 pt-3 border-t border-slate-100">
                  <Link href="/providers" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 w-max">
                    View all providers <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <Link href="/plans" prefetch={true} className="hover:text-slate-900 transition-colors py-4">Internet Plans</Link>
          <Link href="/compare" prefetch={true} className="hover:text-slate-900 transition-colors py-4">Compare</Link>
        </nav>

        {/* Right: Actions & Mobile Menu */}
        <div className="flex items-center justify-end gap-2 sm:gap-4 lg:w-auto shrink-0">
          <div className="hidden xl:flex relative group">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="h-9 w-48 lg:w-56 rounded-full border border-slate-200 bg-white/50 pl-10 pr-4 text-sm outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
            />
          </div>

          <a href="tel:+18662541870" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex items-center gap-1.5 sm:gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 004.587 4.587l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
            +1 866 254 1870
          </a>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger className="lg:hidden flex items-center justify-center p-2 text-slate-600 hover:text-slate-900 transition-all rounded-lg hover:bg-slate-100 border border-transparent hover:border-slate-200 focus:outline-none">
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] p-6">
              <div className="flex flex-col h-full mt-6">
                <Link href="/" prefetch={true} onClick={() => setIsOpen(false)} className="font-display font-bold text-lg mb-6 px-1 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    <img src="/icon.svg" alt="logo" className="h-10 w-10 object-contain" />
                  </div>
                  <span className="tracking-tight text-slate-900">Shop Internet Online</span>
                </Link>
                
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search providers & plans..." 
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white shadow-sm pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div className="space-y-6 flex-1 overflow-y-auto -mx-2">
                  <div className="flex flex-col space-y-1">
                    <p className="px-4 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 mt-2">Navigation</p>
                    
                    {/* Mobile Providers Accordion */}
                    <div className="mx-2 flex flex-col">
                      <button 
                        onClick={() => setIsProvidersExpanded(!isProvidersExpanded)}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-slate-600 font-medium hover:bg-slate-100 hover:text-slate-900 transition-colors w-full"
                      >
                        Providers
                        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isProvidersExpanded ? '-rotate-180' : ''}`} />
                      </button>
                      
                      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isProvidersExpanded ? 'max-h-[800px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                        <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 rounded-xl mb-2">
                          {PROVIDERS.map((provider) => (
                            <Link 
                              key={provider.slug} 
                              href={`/providers/${provider.slug}`} 
                              prefetch={true}
                              onClick={() => setIsOpen(false)} 
                              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-slate-600 font-medium hover:bg-white hover:text-slate-900 hover:shadow-sm transition-all"
                            >
                              <span className="truncate">{provider.name}</span>
                            </Link>
                          ))}
                          <Link 
                            href="/providers" 
                            prefetch={true}
                            onClick={() => setIsOpen(false)} 
                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-blue-600 font-medium hover:bg-blue-50 transition-colors mt-1"
                          >
                            View all providers <ChevronRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    <Link href="/plans" prefetch={true} onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-slate-600 font-medium hover:bg-slate-100 hover:text-slate-900 transition-colors mx-2">Internet Plans</Link>
                    <Link href="/compare" prefetch={true} onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-slate-600 font-medium hover:bg-slate-100 hover:text-slate-900 transition-colors mx-2">Compare</Link>
                  </div>
                </div>
                
                <div className="mt-4 pt-6 border-t border-slate-100 flex">
                   <a href="tel:+18662541870" className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 shadow-sm font-bold text-lg transition-colors">
                     <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 004.587 4.587l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                     Call us
                   </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
