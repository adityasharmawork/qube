import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Trash2 } from 'lucide-react';

const DisasterVsSolution: React.FC = () => {
  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 border border-white/10 rounded-3xl overflow-hidden bg-[#0a0a0a]">
        
        {/* The Problem (Left) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative p-12 md:p-20 flex flex-col justify-between min-h-[500px] border-r border-white/5 group"
        >
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0">
             <img 
               src="https://picsum.photos/800/800?grayscale&blur=2" 
               alt="Trash can with flyers" 
               className="w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:opacity-10 transition-opacity duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
          </div>

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center mb-6 border border-red-500/20">
              <Trash2 size={24} />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-200">The Static Nightmare</h3>
            <p className="text-gray-500 leading-relaxed">
              One typo. One broken link. Thousands of dollars in printed materials wasted. With static QRs, once you print, you're locked in forever.
            </p>
          </div>

          <div className="relative z-10 mt-12 p-4 bg-red-900/10 border border-red-500/20 rounded-lg">
             <p className="font-mono text-red-400 text-sm">Error 404: Page Not Found</p>
          </div>
        </motion.div>

        {/* The Solution (Right) */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative p-12 md:p-20 flex flex-col justify-between min-h-[500px] bg-gradient-to-br from-[#0a0a0a] to-[#111]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50" />

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center mb-6 border border-white/20">
              <RefreshCw size={24} />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-white">The Dynamic Advantage</h3>
            <p className="text-gray-400 leading-relaxed">
              Update destination URLs instantly. Redirect based on time, location, or device. Your print materials become living portals that never expire.
            </p>
          </div>

          <div className="relative z-10 mt-12 bg-[#050505] border border-white/10 rounded-xl p-6 shadow-2xl">
             <div className="flex flex-col gap-4">
               <div className="flex flex-col gap-1">
                 <label className="text-xs text-gray-500 font-medium">Target URL</label>
                 <div className="flex items-center gap-3 bg-[#0f0f0f] border border-white/10 rounded px-3 py-2">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                   <span className="text-sm text-gray-300 font-mono">qube.com/summer-sale</span>
                 </div>
               </div>
               <div className="flex justify-end">
                 <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded border border-green-400/20">Active & Live</span>
               </div>
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default DisasterVsSolution;