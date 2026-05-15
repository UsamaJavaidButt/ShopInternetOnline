import Link from "next/link";
import { ArrowRight, Facebook, Instagram, Twitter, MapPin, Mail, Phone, Wifi } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white pt-16 pb-8 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative">
          {/* Brand */}
          <div className="space-y-4 z-10">
            <Link href="/" prefetch={true} className="flex items-center gap-2 group">
              <div className="flex h-8 w-8 items-center justify-center transition-transform">
                <img src="/icon.svg" alt="logo" className="h-8 w-8 object-contain" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-slate-900">Shop Internet Online</span>
            </Link>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              Compare top internet providers, plans, and bundles. Find the perfect fit for your home or business in seconds.
            </p>
          </div>

          {/* Top Providers */}
          <div className="space-y-4 z-10">
            <h3 className="font-bold tracking-wider text-xs uppercase text-slate-900">Top Providers</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/providers/xfinity" prefetch={true} className="hover:text-blue-600 transition-colors">Xfinity Internet</Link></li>
              <li><Link href="/providers/att" prefetch={true} className="hover:text-blue-600 transition-colors">AT&T Fiber</Link></li>
              <li><Link href="/providers/frontier" prefetch={true} className="hover:text-blue-600 transition-colors">Frontier Communications</Link></li>
              <li><Link href="/providers/optimum" prefetch={true} className="hover:text-blue-600 transition-colors">Optimum Internet</Link></li>
              <li><Link href="/providers/earthlink" prefetch={true} className="hover:text-blue-600 transition-colors">EarthLink Fiber Internet</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4 z-10">
            <h3 className="font-bold tracking-wider text-xs uppercase text-slate-900">Company</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/about" prefetch={true} className="hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="/faq" prefetch={true} className="hover:text-blue-600 transition-colors">FAQ</Link></li>
              <li><Link href="/privacy" prefetch={true} className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/contact" prefetch={true} className="hover:text-blue-600 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4 z-10">
            <h3 className="font-bold tracking-wider text-xs uppercase text-slate-900">Get Updates</h3>
            <p className="text-slate-500 text-sm">Sign up for the latest internet deals.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm transition-all placeholder:text-slate-400 focus-visible:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-inner transition-colors hover:bg-blue-700">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="h-4 w-4 text-blue-500" />
                <a href="tel:+18662541870" className="font-medium text-slate-900 hover:text-blue-600 transition-colors">+1 866 254 1870</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>info@shopinternetonline.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8 pb-4">
          <p className="text-xs text-slate-400 text-center max-w-4xl mx-auto leading-relaxed">
            Disclaimer: All trademarks, logos, and brand names are the property of their respective service providers. This platform operates independently and provides informational and comparison services only. We may earn commissions through affiliate links or advertisements at no additional cost to you.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-slate-100 pt-8 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Shop Internet Online. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0 font-medium text-slate-500">
            <Link href="/privacy" prefetch={true} className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
