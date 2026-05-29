import { Apple, Play, BarChart3, Radio, ShieldCheck } from "lucide-react";

export function Technology() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-slate-50 border border-slate-100 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content - Left Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-brand-600 uppercase mb-3">Enterprise Tech</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-brand-900 tracking-tight leading-[1.1] mb-6">
              Visibility and Control with <span className="text-accent-500">Lintrix Connect™</span>
            </h3>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              Our proprietary AI-driven platform provides up-to-the-minute visibility. Tap into billions of data points to optimize your supply chain, automate matching, and track freight in real time.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-50 text-brand-600 rounded-lg shrink-0">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">Predictive Analytics</h4>
                  <p className="text-slate-600 font-medium text-sm">Forecast capacity crunches and optimize lane pricing before the market shifts.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-50 text-brand-600 rounded-lg shrink-0">
                  <Radio className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">API & EDI Integrations</h4>
                  <p className="text-slate-600 font-medium text-sm">Integrate seamlessly with your existing WMS/TMS or ERP in minutes.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-50 text-brand-600 rounded-lg shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-900 text-lg mb-1">Carrier Vetting Engine</h4>
                  <p className="text-slate-600 font-medium text-sm">Automated compliance monitoring protects your freight moving on any lane.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto bg-brand-900 hover:bg-brand-800 text-white font-bold py-4 px-8 rounded-lg transition-colors shadow-lg shadow-brand-900/20">
                Register for Shippers
              </button>
              <div className="flex gap-4 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-medium py-3 px-6 rounded-lg transition-colors">
                  <Apple className="w-5 h-5 fill-white" />
                  <div className="flex flex-col items-start translate-y-px">
                     <span className="text-[0.6rem] leading-none text-slate-300">Download on</span>
                     <span className="text-sm font-bold leading-none mt-1">App Store</span>
                  </div>
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-medium py-3 px-6 rounded-lg transition-colors">
                  <Play className="w-5 h-5 fill-white" />
                  <div className="flex flex-col items-start translate-y-px">
                     <span className="text-[0.6rem] leading-none text-slate-300">GET IT ON</span>
                     <span className="text-sm font-bold leading-none mt-1">Google Play</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Image Content - Right Side */}
          <div className="w-full lg:w-1/2 relative lg:h-[600px] flex items-center justify-center">
            {/* Tech Abstract Mockup */}
            <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
               <img 
                 src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                 alt="UI Data Dashboard" 
                 className="w-full h-full object-cover"
               />
               {/* UI Glass Overlay */}
               <div className="absolute inset-0 bg-brand-900/20 backdrop-blur-[2px]"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-white/90 backdrop-blur-xl rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/50 p-6 flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-24 h-4 bg-slate-200 rounded-full"></div>
                    <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-red-400"></div>
                       <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                       <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="flex-1 flex gap-4">
                     <div className="w-1/3 flex flex-col gap-4">
                        <div className="w-full h-24 bg-brand-50 rounded-lg border border-brand-100 flex flex-col justify-center p-3">
                           <span className="text-[0.6rem] text-brand-600 font-bold uppercase tracking-wider">Active Loads</span>
                           <span className="text-2xl font-bold font-display text-brand-900 mt-1">1,204</span>
                        </div>
                        <div className="w-full shrink-0 flex-1 bg-slate-100 rounded-lg"></div>
                     </div>
                     <div className="w-2/3 flex flex-col gap-4">
                        <div className="w-full h-32 bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%22400%22%20height%3D%22120%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%20100C30%20100%2050%2060%2090%2050C130%2040%20150%2080%20190%2070C230%2060%20250%2020%20290%2030C330%2040%20360%2090%20400%2080L400%20120L0%20120Z%22%20fill%3D%22%23E0F2FE%22%2F%3E%3Cpath%20d%3D%22M0%20100C30%20100%2050%2060%2090%2050C130%2040%20150%2080%20190%2070C230%2060%20250%2020%20290%2030C330%2040%20360%2090%20400%2080%22%20stroke%3D%22%230284C7%22%20stroke-width%3D%223%22%20fill%3D%22none%22%2F%3E%3Cshape%20rendering%3D%22crispEdges%22%20stroke%3D%22none%22%20fill%3D%22%23e2e8f0%22%3E%3C%2Fshape%3E%3C%2Fsvg%3E')] bg-cover bg-bottom rounded-lg border border-slate-200"></div>
                        <div className="flex-1 border border-slate-200 rounded-lg p-3">
                           <div className="w-full h-3 bg-slate-200 rounded-full mb-3"></div>
                           <div className="w-2/3 h-3 bg-slate-200 rounded-full mb-3"></div>
                           <div className="w-4/5 h-3 bg-slate-200 rounded-full"></div>
                        </div>
                     </div>
                  </div>
               </div>
               
               {/* Location Pip */}
               <div className="absolute top-1/4 right-1/4 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center animate-bounce">
                  <div className="w-4 h-4 bg-accent-500 rounded-full shadow-[0_0_15px_rgba(229,94,37,0.8)]"></div>
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
