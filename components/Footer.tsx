import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-10 px-6 max-w-7xl mx-auto border-t border-white/5">
      
      {/* Social Proof */}
      <div className="mb-20 text-center">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-8">Trusted by forward-thinking brands</p>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using text placeholders as logos to maintain aesthetic without external SVG deps */}
             <span className="text-xl font-bold font-serif">ACME Corp</span>
             <span className="text-xl font-bold font-mono">Globex</span>
             <span className="text-xl font-bold italic">Soylent</span>
             <span className="text-xl font-bold">Initech</span>
             <span className="text-xl font-bold font-sans tracking-tight">Umbrella</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
             <div className="w-6 h-6 bg-white text-black flex items-center justify-center font-bold text-sm rounded">Q</div>
             <span className="text-lg font-bold">Qube</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            The dynamic QR infrastructure for modern professionals. Built for scale, designed for luxury.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-white">Product</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Showcase</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-white">Company</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
          </ul>
        </div>

        <div>
           <h4 className="font-semibold mb-4 text-white">Connect</h4>
           <div className="flex gap-4">
             <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
             <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
             <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
           </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 text-sm">© 2025 Qube Inc. All rights reserved.</p>
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-400">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;