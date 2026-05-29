import { useState } from "react";
import { Search, MapPin, Truck, Calendar } from "lucide-react";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"quote" | "track">("quote");

  return (
    <section className="relative w-full bg-brand-900 pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Modern truck on highway" 
          className="w-full h-full object-cover object-center opacity-30"
        />
        {/* Tech Grid Overlay Overlay */}
        <div 
          className="absolute inset-0 z-1" 
          style={{
            backgroundImage: `linear-gradient(rgba(26, 92, 154, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(26, 92, 154, 0.15) 1px, transparent 1px)`,
            backgroundSize: `40px 40px`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/80 to-brand-900/40 z-2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/2 text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 font-display tracking-tight">
            Master Every Mile with <span className="text-brand-400">Lintrix Logistics.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-medium leading-relaxed max-w-2xl mb-8">
            Smarter solutions to move your freight. We combine massive capacity with cutting-edge technology to give shippers and carriers ultimate control.
          </p>
          <div className="flex flex-wrap items-center gap-4">
             <div className="flex items-center gap-2 text-white/80 bg-white/10 px-4 py-2 rounded-full border border-white/20 text-sm font-medium backdrop-blur-md">
               <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
               Live Market Rates
             </div>
             <div className="flex items-center gap-2 text-white/80 bg-white/10 px-4 py-2 rounded-full border border-white/20 text-sm font-medium backdrop-blur-md">
               <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
               24/7 Network Visibility
             </div>
          </div>
        </div>

        {/* Interactive Quick-Action Module */}
        <div className="w-full lg:w-1/2 max-w-lg mx-auto lg:mx-0 lg:ml-auto">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
            {/* Tabs */}
            <div className="flex w-full bg-slate-100 border-b border-slate-200">
              <button 
                onClick={() => setActiveTab("quote")}
                className={`flex-1 py-4 text-center font-bold text-sm sm:text-base transition-colors ${
                  activeTab === "quote" 
                    ? "bg-white text-brand-900 border-t-4 border-t-accent-500 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]" 
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50 border-t-4 border-t-transparent"
                }`}
              >
                Get an Instant Quote
              </button>
              <button 
                onClick={() => setActiveTab("track")}
                className={`flex-1 py-4 text-center font-bold text-sm sm:text-base transition-colors ${
                  activeTab === "track" 
                    ? "bg-white text-brand-900 border-t-4 border-t-brand-600 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]" 
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50 border-t-4 border-t-transparent"
                }`}
              >
                Track a Shipment
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6 sm:p-8">
              {activeTab === "quote" && (
                <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="space-y-3">
                    <div className="relative">
                      <div className="absolute top-3 left-3 text-slate-400">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Pickup Location (Zip/City)" 
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:bg-white transition"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute top-3 left-3 text-slate-400">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Delivery Location (Zip/City)" 
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:bg-white transition"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                       <div className="relative">
                        <div className="absolute top-3 left-3 text-slate-400">
                          <Truck className="w-5 h-5" />
                        </div>
                        <select className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-accent-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%207.5L10%2012.5L15%207.5%22%20stroke%3D%22%2394A3B8%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E')] bg-[position:calc(100%-0.5rem)_center] bg-no-repeat focus:bg-white transition">
                          <option value="ftl">Full Truckload (FTL)</option>
                          <option value="ltl">LTL</option>
                          <option value="flatbed">Flatbed</option>
                          <option value="reefer">Temp Controlled</option>
                        </select>
                      </div>
                      <div className="relative">
                        <div className="absolute top-3 left-3 text-slate-400">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <input 
                          type="date" 
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:bg-white transition"
                        />
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 rounded-lg mt-2 transition-all shadow-[0_4px_14px_0_rgba(229,94,37,0.39)] hover:shadow-[0_6px_20px_rgba(229,94,37,0.23)] flex justify-center items-center gap-2">
                    Get Instant Quote
                  </button>
                </div>
              )}

              {activeTab === "track" && (
                <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                  <p className="text-slate-600 font-medium text-center">Enter your PRO or Load number to get live status.</p>
                  <div className="relative">
                    <div className="absolute top-4 left-4 text-brand-600">
                      <Search className="w-6 h-6" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="e.g. LNX-104928" 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent text-lg font-medium transition"
                    />
                  </div>
                  <button className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 rounded-lg mt-2 transition-all shadow-[0_4px_14px_0_rgba(26,92,154,0.39)] hover:shadow-[0_6px_20px_rgba(26,92,154,0.23)]">
                    Track Freight
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
