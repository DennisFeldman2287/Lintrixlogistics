import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Audience() {
  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Shippers Card */}
          <div className="relative overflow-hidden group">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Warehouse logistics manager" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-900/80 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/60 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-8 sm:p-16 lg:p-24 flex flex-col h-full min-h-[500px] justify-between">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight mb-4">
                  Ship with Lintrix
                </h2>
                <p className="text-lg text-slate-200 mt-4 leading-relaxed max-w-md">
                  Overcome capacity challenges, manage all your freight shipping processes, and seamlessly connect to top-tier regional and national carriers.
                </p>
              </div>
              
              <div className="mt-12 space-y-8">
                <ul className="space-y-4">
                  {[
                    "Real-time visibility & tracking",
                    "Multi-modal solutions across NA",
                    "Managed transportation services"
                  ].map((bullet, i) => (
                    <li key={i} className="flex items-center text-white gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-accent-500 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <button className="inline-flex items-center gap-2 bg-white text-brand-900 font-bold px-8 py-4 rounded hover:bg-slate-100 transition shadow-lg">
                  View Shipper Services
                  <ArrowRight className="w-5 h-5 text-accent-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Carriers Card */}
          <div className="relative overflow-hidden md:border-l-4 md:border-white group">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Truck driver in cab using tablet" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#071321]/80 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/60 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-8 sm:p-16 lg:p-24 flex flex-col h-full min-h-[500px] justify-between">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight mb-4">
                  Haul with Lintrix
                </h2>
                <p className="text-lg text-slate-300 mt-4 leading-relaxed max-w-md">
                  Spend more time hauling and less time negotiating. Get upfront pricing, instant load bookings, and fast payments to keep moving.
                </p>
              </div>
              
              <div className="mt-12 space-y-8">
                <ul className="space-y-4">
                  {[
                    "Dedicated lanes and robust network",
                    "Quick pay (2-day) & fuel programs",
                    "Mobile booking via Lintrix Drive App"
                  ].map((bullet, i) => (
                    <li key={i} className="flex items-center text-white gap-3 font-medium">
                      <CheckCircle2 className="w-6 h-6 text-brand-400 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <button className="inline-flex items-center gap-2 bg-brand-600 text-white font-bold px-8 py-4 rounded hover:bg-brand-500 transition shadow-lg border border-brand-500/30 hover:border-brand-400">
                  Find Your Next Load
                  <ArrowRight className="w-5 h-5 text-white/80 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
