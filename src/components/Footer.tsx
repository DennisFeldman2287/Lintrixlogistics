import { Logo } from "./Logo";
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Logo className="h-10 mb-6 grayscale" />
            <p className="text-slate-500 font-medium leading-relaxed mb-8 max-w-sm">
              Lintrix Logistics provides smarter solutions to move your freight. Combining massive capacity with cutting-edge technology for ultimate control.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#" className="hover:text-brand-600 transition"><Linkedin className="w-5 h-5 fill-current" /></a>
              <a href="#" className="hover:text-brand-600 transition"><Twitter className="w-5 h-5 fill-current" /></a>
              <a href="#" className="hover:text-brand-600 transition"><Facebook className="w-5 h-5 fill-current" /></a>
              <a href="#" className="hover:text-brand-600 transition"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="font-bold text-brand-900 mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-4 text-slate-600 font-medium text-sm">
              <li><a href="#" className="hover:text-brand-600 transition">Full Truckload</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Less Than Truckload</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Managed Transpo</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Expedited Delivery</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Cross-Border</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-brand-900 mb-6 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-4 text-slate-600 font-medium text-sm">
              <li><a href="#" className="hover:text-brand-600 transition">Carrier Load Board</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Lintrix Fuel Card</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Market Insights</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">API Documentation</a></li>
              <li><a href="#" className="hover:text-brand-600 transition">Help Center</a></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-brand-900 mb-6 uppercase tracking-wider text-sm">Keep up with the market</h4>
            <p className="text-slate-500 font-medium text-sm mb-4">
              Get the latest freight market updates and capacity insights delivered weekly.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Work email address" 
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-600 text-sm font-medium"
                required
              />
              <button 
                type="submit" 
                className="bg-brand-900 hover:bg-brand-800 text-white px-6 py-3 rounded font-bold transition flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Sign up <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} Lintrix Logistics LLC. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-brand-900 transition">Privacy Policy</a>
            <a href="#" className="hover:text-brand-900 transition">Terms of Service</a>
            <div className="h-4 w-px bg-slate-300 hidden md:block"></div>
            <select className="bg-transparent border-none focus:ring-0 focus:outline-none hover:text-brand-900 cursor-pointer text-slate-500 appearance-none">
              <option>English (US)</option>
              <option>Español (MX)</option>
              <option>Français (CA)</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
