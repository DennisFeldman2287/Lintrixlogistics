import { Quote } from "lucide-react";

export function SocialProof() {
  return (
    <section className="bg-brand-900 border-t border-brand-800">
      
      {/* Metrics Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-brand-800">
          <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
            <span className="text-5xl lg:text-7xl font-display font-bold text-white mb-2">150k+</span>
            <span className="text-brand-400 font-bold uppercase tracking-wider text-sm">Independent Carriers</span>
          </div>
          <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
            <span className="text-5xl lg:text-7xl font-display font-bold text-white mb-2">2M+</span>
            <span className="text-brand-400 font-bold uppercase tracking-wider text-sm">Annual Shipments</span>
          </div>
          <div className="flex flex-col items-center justify-center pt-8 md:pt-0">
            <span className="text-5xl lg:text-7xl font-display font-bold text-white mb-2">24/7</span>
            <span className="text-brand-400 font-bold uppercase tracking-wider text-sm">World-Class Support</span>
          </div>
        </div>
      </div>

      {/* Trust Logos */}
      <div className="w-full bg-[#05111b] py-12 overflow-hidden border-y border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-400 font-bold text-sm tracking-widest uppercase mb-8">Our Customers</p>
          <div className="flex flex-wrap justify-center gap-12 sm:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="text-2xl font-black text-white font-sans tracking-tight">Nippon Cargo Airlines</div>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="w-full bg-brand-900 py-24 relative overflow-hidden">
        {/* Decorative Quote Mark in BG */}
        <Quote className="absolute top-10 left-1/2 -translate-x-1/2 w-64 h-64 text-brand-800 opacity-20 rotate-180 -z-0" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-8">
            <Quote className="w-12 h-12 text-accent-500 mx-auto fill-accent-500" />
          </div>
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-white leading-relaxed mb-10">
            "Lintrix completely transformed our logistics execution. Since onboarding, our tendered acceptance rate jumped to 99% and late deliveries dropped by half. Their tech gives us visibility we didn't know was possible."
          </blockquote>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-brand-600 border-2 border-brand-500 mb-4 overflow-hidden">
               <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Sarah Jenkins, Director of Supply Chain" className="w-full h-full object-cover" />
            </div>
            <cite className="not-italic">
              <span className="block font-bold text-white text-lg">Sarah Jenkins</span>
              <span className="block text-brand-400 font-medium">Director of Supply Chain, Leading CPG Brand</span>
            </cite>
          </div>
        </div>
      </div>

    </section>
  );
}
