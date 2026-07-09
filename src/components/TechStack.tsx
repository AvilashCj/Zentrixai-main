import React from 'react';
import { motion } from 'motion/react';
import { technologies } from '../data';
import LucideIcon from './LucideIcon';
import { Sparkles } from 'lucide-react';

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background radial effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#FF4F18]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Robust Integrations</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#140F19] tracking-tight uppercase mb-4" id="techstack-heading">
            Our Core Technology Stack
          </h2>
          
          <p className="text-[#140F19]/60 text-xs uppercase font-bold tracking-wider max-w-xl mx-auto" id="techstack-subheading">
            We integrate your operations with reliable, industrial-grade APIs and libraries.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="group bg-white border border-[#140F19]/10 rounded-[28px] p-6 hover:border-[#FF4F18] hover:shadow-[0_12px_30px_rgba(20,15,25,0.02)] transition-all duration-300 text-center flex flex-col items-center justify-center relative overflow-hidden"
              id={`tech-badge-${tech.name.toLowerCase()}`}
            >
              {/* Icon wrapper */}
              <div className="w-12 h-12 rounded-full bg-[#FAF9F6] flex items-center justify-center border border-[#140F19]/10 group-hover:border-[#FF4F18] group-hover:bg-[#FF4F18]/5 transition-all duration-300 mb-4">
                <LucideIcon
                  name={tech.iconName}
                  className="text-[#140F19] group-hover:text-[#FF4F18] transition-colors"
                  size={20}
                />
              </div>

              <span className="text-sm font-black text-[#140F19] tracking-tight uppercase">
                {tech.name}
              </span>
              <span className="text-[9px] text-[#140F19]/40 mt-1 uppercase font-black tracking-widest">
                {tech.category}
              </span>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
