import { Truck, Package, Activity, Zap, Globe2 } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Full Truckload (FTL)",
    desc: "Unmatched capacity spanning dry van, flatbed, and refrigerated cargo with vetted national, regional, and specialized carriers.",
  },
  {
    icon: Package,
    title: "Less Than Truckload (LTL)",
    desc: "Cost-effective, reliable freight consolidation. Leverage our volume discounts and optimal routing for your smaller shipments.",
  },
  {
    icon: Activity,
    title: "Managed Transportation",
    desc: "Outsource your logistics to our dedicated experts. We act as an extension of your team to optimize planning, execution, and strategy.",
  },
  {
    icon: Zap,
    title: "Expedited & Last Mile",
    desc: "When time is critical. Guaranteed rapid delivery services, team drivers, and specialized final-mile routing to ensure on-time success.",
  },
  {
    icon: Globe2,
    title: "Intermodal & Cross-Border",
    desc: "Seamless transition between rail, road, and borders. Connect Canada, Mexico, and the US with streamlined customs and capacity.",
  }
];

export function Services() {
  return (
    <section className="py-24 bg-surface-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-600 uppercase mb-3">Multi-Modal Capabilities</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-brand-900 tracking-tight">
            Scale your supply chain with the right mode, every time.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div 
              key={i} 
              className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all group ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-50 group-hover:border-brand-100 transition-colors">
                <svc.icon className="w-7 h-7 text-brand-600" strokeWidth={1.5} />
              </div>
              <h4 className="text-xl font-bold font-display text-brand-900 mb-3">{svc.title}</h4>
              <p className="text-slate-600 leading-relaxed font-medium">
                {svc.desc}
              </p>
            </div>
          ))}
          
          <div className="bg-brand-900 p-8 rounded-2xl shadow-lg border border-brand-800 flex flex-col justify-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <Truck className="w-48 h-48 -mr-16 -mt-16" />
             </div>
             <div className="relative z-10">
               <h4 className="text-2xl font-bold font-display text-white mb-4">Need a specialized solution?</h4>
               <p className="text-brand-100 mb-8 font-medium">Talk with our logistics engineers about project freight, overweight hauls, and custom supply chain design.</p>
               <button className="bg-white text-brand-900 font-bold py-3 px-6 rounded-lg hover:bg-slate-100 transition shadow-md self-start">
                 Contact an Expert
               </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
