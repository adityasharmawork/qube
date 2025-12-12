import React from 'react';
import { motion } from 'framer-motion';
import { Link, Palette, Printer } from 'lucide-react';

const steps = [
  {
    icon: Link,
    title: "1. Target",
    description: "Paste your destination URL. Don't worry, you can change it later."
  },
  {
    icon: Palette,
    title: "2. Customize",
    description: "Add your logo, adjust the radius, and match your brand colors."
  },
  {
    icon: Printer,
    title: "3. Print & Manage",
    description: "Download vector files for print. Track performance in real-time."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 px-6 relative border-y border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">From Link to Ink in Seconds.</h2>
          <p className="text-gray-500">A seamless workflow designed for marketers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent border-t border-dashed border-white/20 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-2xl bg-[#050505] border border-white/10 flex items-center justify-center mb-8 shadow-2xl group-hover:border-white/30 transition-colors duration-300">
                <step.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;