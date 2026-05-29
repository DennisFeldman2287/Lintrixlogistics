import { useState } from "react";
import { ChevronDown, Menu, X, User } from "lucide-react";
import { Logo } from "./Logo";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <div className="flex shrink-0 items-center">
            <a href="/" className="flex items-center">
              <Logo className="h-10 sm:h-12" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-8 font-medium">
            {["Shippers", "Carriers", "Technology", "Company", "Resources"].map((item) => (
              <div 
                key={item}
                className="relative group cursor-pointer flex items-center gap-1 text-slate-700 hover:text-brand-600 transition-colors"
              >
                {item}
                <ChevronDown className="w-4 h-4 opacity-50 text-slate-500 group-hover:text-brand-600 group-hover:rotate-180 transition-transform" />
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-4">
            <div className="relative group">
              <button 
                className="flex items-center gap-2 text-slate-700 font-medium hover:text-brand-600 transition"
              >
                <User className="w-5 h-5" />
                Login
                <ChevronDown className="w-4 h-4 opacity-50" />
              </button>
            </div>
            
            <div className="h-6 w-px bg-slate-300 mx-2"></div>

            <button className="text-brand-600 font-semibold hover:text-brand-800 transition">
              Track a Shipment
            </button>
            <button className="bg-accent-500 hover:bg-accent-600 text-white font-semibold py-2 px-6 rounded text-sm transition-colors shadow-sm">
              Get a Quote
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex xl:hidden items-center gap-4">
            <button className="bg-accent-500 hover:bg-accent-600 text-white font-semibold py-1.5 px-4 rounded text-sm transition-colors shadow-sm">
              Quote
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-700 hover:text-brand-600 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {["Shippers", "Carriers", "Technology", "Company", "Resources"].map((item) => (
              <div key={item} className="border-b border-slate-100">
                <button
                  onClick={() => toggleDropdown(item)}
                  className="flex justify-between items-center w-full py-4 text-left font-medium text-slate-700"
                >
                  {item}
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeDropdown === item ? "rotate-180" : ""}`} />
                </button>
              </div>
            ))}
            <div className="pt-4 flex flex-col gap-3">
               <button className="flex items-center justify-center gap-2 bg-slate-100 text-slate-800 font-medium py-3 rounded">
                <User className="w-5 h-5" />
                Login
              </button>
              <button className="bg-brand-900 text-white font-medium py-3 rounded">
                Track a Shipment
              </button>
              <button className="bg-accent-500 text-white font-medium py-3 rounded">
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
