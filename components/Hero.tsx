import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, XCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const [isDynamic, setIsDynamic] = useState(false);

  return (
    <section className="relative pt-32 md:pt-48 px-6 min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main glow - breathing */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/[0.05] rounded-full blur-[120px]" 
        />
        
        {/* Moving orb 1 */}
        <motion.div 
          animate={{ 
            x: [-100, 100, -100],
            y: [-50, 50, -50],
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-500/[0.03] rounded-full blur-[100px]" 
        />

        {/* Moving orb 2 */}
        <motion.div 
           animate={{ 
            x: [50, -50, 50],
            y: [50, -50, 50],
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/[0.03] rounded-full blur-[120px]" 
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 backdrop-blur-md">
            ✨ Totally Free. Open Source.
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="text-5xl md:text-8xl font-bold tracking-tighter leading-[1] mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50"
        >
          Print Once.<br />
          Update Forever.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Qube is the <span className="text-white font-medium">100% free</span> dynamic QR infrastructure for professionals. Update your destination links instantly, even after printing 1,000 flyers. No broken links. Ever.
        </motion.p>

        {/* Interactive Demo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-white/[0.03] border border-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-10 mb-12 w-full max-w-4xl mx-auto shadow-2xl shadow-black/50"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            
            {/* Old Link Card */}
            <div className={`flex-1 p-5 rounded-xl border transition-all duration-500 w-full ${!isDynamic ? 'bg-red-500/10 border-red-500/30' : 'bg-gray-900 border-white/5 opacity-40'}`}>
               <div className="flex items-center gap-3 mb-2">
                 <div className={`w-2 h-2 rounded-full ${!isDynamic ? 'bg-red-500' : 'bg-gray-600'}`} />
                 <span className="text-xs uppercase tracking-widest text-gray-500">Destination A</span>
               </div>
               <div className="flex items-center justify-between">
                 <span className={`font-mono text-sm ${!isDynamic ? 'text-red-200' : 'text-gray-500 line-through'}`}>website.com/error</span>
                 {!isDynamic && <XCircle size={16} className="text-red-400" />}
               </div>
            </div>

            {/* Central QR Mechanism */}
            <div className="flex flex-col items-center gap-6">
              <div className="relative group">
                {/* Glow Effect */}
                <div className={`absolute -inset-4 bg-gradient-to-r from-gray-700 to-gray-500 rounded-full opacity-20 blur-xl transition-all duration-500 ${isDynamic ? 'scale-125 opacity-40' : 'scale-100'}`} />
                
                {/* The QR Code Representation */}
                <div className="relative w-40 h-40 bg-white p-3 rounded-lg shadow-2xl">
                    <div className="w-full h-full bg-black flex flex-wrap gap-0.5 p-1">
                        {/* Abstract QR Pattern */}
                        {Array.from({ length: 144 }).map((_, i) => (
                            <div key={i} className={`w-[8%] h-[8%] ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'} rounded-[1px]`} />
                        ))}
                         {/* Corner Markers */}
                         <div className="absolute top-3 left-3 w-8 h-8 border-4 border-white bg-black z-10"></div>
                         <div className="absolute top-3 right-3 w-8 h-8 border-4 border-white bg-black z-10"></div>
                         <div className="absolute bottom-3 left-3 w-8 h-8 border-4 border-white bg-black z-10"></div>
                    </div>
                </div>
              </div>

              {/* Toggle Switch */}
              <div 
                onClick={() => setIsDynamic(!isDynamic)}
                className="cursor-pointer bg-gray-900 border border-white/10 rounded-full p-1 flex items-center gap-2 w-48 relative"
              >
                  <div className={`absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] bg-white/10 rounded-full transition-all duration-300 ${isDynamic ? 'translate-x-full' : 'translate-x-0'}`} />
                  <div className="flex-1 text-center py-2 text-xs font-medium z-10 select-none">Static</div>
                  <div className="flex-1 text-center py-2 text-xs font-medium z-10 select-none text-white">Dynamic</div>
              </div>
            </div>

            {/* New Link Card */}
            <div className={`flex-1 p-5 rounded-xl border transition-all duration-500 w-full ${isDynamic ? 'bg-green-500/10 border-green-500/30 shadow-[0_0_30px_-10px_rgba(34,197,94,0.3)]' : 'bg-gray-900 border-white/5 opacity-40'}`}>
               <div className="flex items-center gap-3 mb-2">
                 <div className={`w-2 h-2 rounded-full ${isDynamic ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`} />
                 <span className="text-xs uppercase tracking-widest text-gray-500">Destination B</span>
               </div>
               <div className="flex items-center justify-between">
                 <span className={`font-mono text-sm ${isDynamic ? 'text-green-200' : 'text-gray-500'}`}>website.com/promo</span>
                 {isDynamic && <Check size={16} className="text-green-400" />}
               </div>
            </div>

          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col items-center justify-center gap-4"
        >
          <button className="px-10 py-4 bg-white text-black rounded-lg font-bold text-lg hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
            Create Dynamic QR
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <span className="text-sm text-gray-500 mt-2">No credit card required. Free forever.</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;