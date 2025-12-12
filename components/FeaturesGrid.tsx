import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, PieChart, PenTool, Shield, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 30 },
  { name: 'Wed', value: 60 },
  { name: 'Thu', value: 45 },
  { name: 'Fri', value: 70 },
  { name: 'Sat', value: 50 },
  { name: 'Sun', value: 80 },
];

const FeaturesGrid: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Engineered for Scale.</h2>
        <p className="text-xl text-gray-500 max-w-2xl">Everything you need to manage one code or one million.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        
        {/* Card 1: Smart Routing (Large) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 row-span-1 bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 relative overflow-hidden group"
        >
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-4">
              <Smartphone className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Smart Routing</h3>
              <p className="text-gray-400 max-w-sm">Automatically redirect iOS users to the App Store and Android users to the Play Store. One QR, infinite destinations.</p>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="absolute top-8 right-8 md:top-1/2 md:-translate-y-1/2 flex flex-col gap-3 opacity-50 group-hover:opacity-100 transition-opacity">
            <div className="bg-[#111] border border-white/10 p-3 rounded-lg flex items-center gap-3 w-48 shadow-lg transform translate-x-4">
              <div className="w-6 h-6 rounded-full bg-gray-700"></div>
              <div className="h-2 w-20 bg-gray-700 rounded"></div>
            </div>
            <div className="bg-[#111] border border-white/10 p-3 rounded-lg flex items-center gap-3 w-48 shadow-lg">
              <div className="w-6 h-6 rounded-full bg-white"></div>
              <div className="h-2 w-24 bg-gray-700 rounded"></div>
            </div>
             <div className="bg-[#111] border border-white/10 p-3 rounded-lg flex items-center gap-3 w-48 shadow-lg transform translate-x-8">
              <div className="w-6 h-6 rounded-full bg-gray-700"></div>
              <div className="h-2 w-16 bg-gray-700 rounded"></div>
            </div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        </motion.div>

        {/* Card 2: Analytics (Medium) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 relative overflow-hidden group"
        >
          <div className="absolute inset-x-0 bottom-0 h-32 opacity-30 group-hover:opacity-50 transition-opacity">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={data}>
                 <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 6 ? '#fff' : '#333'} />
                    ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-4">
              <PieChart className="text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Deep Analytics</h3>
            <p className="text-gray-400 text-sm">Track scans by city, device, and time of day.</p>
          </div>
        </motion.div>

        {/* Card 3: Vector Export (Small) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 relative overflow-hidden group"
        >
          <div className="relative z-10">
             <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-4">
              <PenTool className="text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Vector Export</h3>
            <p className="text-gray-400 text-sm">SVG, EPS, and PDF formats for professional print design.</p>
          </div>
          <ArrowUpRight className="absolute top-8 right-8 text-gray-700 group-hover:text-white transition-colors" />
        </motion.div>

        {/* Card 4: Privacy (Medium) */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.3 }}
           className="md:col-span-2 bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 relative overflow-hidden flex items-center"
        >
          <div className="relative z-10 max-w-md">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-4">
              <Shield className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Privacy First</h3>
            <p className="text-gray-400">GDPR and CCPA compliant by default. We never track your users with invasive cookies. Security that enterprise brands trust.</p>
          </div>
          
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/5 to-transparent skew-x-12 opacity-50" />
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturesGrid;