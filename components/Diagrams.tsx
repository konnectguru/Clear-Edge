
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Zap, Users, Bot, Layers } from 'lucide-react';

// --- BEING LOOP DIAGRAM ---
export const BeingLoopDiagram: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  
  // The loop: Inputs -> Beliefs -> Emotions -> Behaviors -> Results -> Inputs
  const stages = [
      { id: 0, label: "INPUTS", desc: "People, Information, Environment", color: "text-blue-400", bg: "bg-blue-400" },
      { id: 1, label: "BELIEFS", desc: "Interpretations & Truth Engine", color: "text-purple-400", bg: "bg-purple-400" },
      { id: 2, label: "EMOTIONS", desc: "Signals, not commands", color: "text-red-400", bg: "bg-red-400" },
      { id: 3, label: "BEHAVIORS", desc: "Actions driven by feeling", color: "text-orange-400", bg: "bg-orange-400" },
      { id: 4, label: "RESULTS", desc: "Outcomes that reinforce the loop", color: "text-green-400", bg: "bg-green-400" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
        setActiveStage(s => (s + 1) % 5);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-stone-800/50 rounded-xl border border-stone-700 shadow-lg w-full max-w-lg mx-auto">
      
      <div className="relative w-72 h-72 flex items-center justify-center">
         {/* Circular Path */}
         <div className="absolute inset-0 rounded-full border-2 border-dashed border-stone-600 opacity-30 animate-spin-slow" style={{ animationDuration: '20s' }}></div>
         
         {stages.map((stage, i) => {
             // Calculate position on circle
             const angle = (i * 72 - 90) * (Math.PI / 180);
             const radius = 110; // px
             const x = Math.cos(angle) * radius;
             const y = Math.sin(angle) * radius;
             const isActive = activeStage === i;

             return (
                <motion.div
                    key={i}
                    className={`absolute w-24 h-24 rounded-full flex flex-col items-center justify-center text-center p-2 border-2 transition-all duration-500 z-10 ${isActive ? `border-white bg-stone-800 scale-110 shadow-xl shadow-${stage.color}/20` : 'border-stone-600 bg-stone-900/80 scale-90 opacity-60'}`}
                    style={{ x, y }}
                    animate={{ scale: isActive ? 1.1 : 0.9, opacity: isActive ? 1 : 0.6 }}
                >
                    <span className={`text-xs font-bold tracking-widest ${isActive ? stage.color : 'text-stone-400'}`}>{stage.label}</span>
                </motion.div>
             );
         })}
         
         {/* Center Content */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <RefreshCw className={`w-12 h-12 text-stone-700 transition-transform duration-1000`} style={{ transform: `rotate(${activeStage * 72}deg)` }} />
         </div>
      </div>

      <div className="mt-8 h-20 text-center">
         <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2"
         >
            <div className={`text-sm font-bold px-3 py-1 rounded-full bg-stone-700 ${stages[activeStage].color} uppercase tracking-wider`}>{stages[activeStage].label}</div>
            <p className="text-stone-300 font-serif italic text-lg">"{stages[activeStage].desc}"</p>
         </motion.div>
      </div>
    </div>
  );
};

// --- RELEVANCE RADAR DIAGRAM ---
export const RelevanceRadarDiagram: React.FC = () => {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  // 3 Concentric Zones visualization
  // Inner: Human Only
  // Middle: Augmentable
  // Outer: Replaceable

  const zones = [
      { id: 'replaceable', label: 'Replaceable', r: 140, color: 'border-red-500/30 bg-red-500/5', icon: Bot, strategy: "Automate or Delegate", desc: "Tasks AI does better, faster, cheaper." },
      { id: 'augmentable', label: 'Augmentable', r: 95, color: 'border-blue-500/40 bg-blue-500/10', icon: Zap, strategy: "Leverage Tools", desc: "Tasks where AI amplifies human capability." },
      { id: 'human', label: 'Human-Only', r: 50, color: 'border-nobel-gold bg-nobel-gold/20', icon: Users, strategy: "Double Down", desc: "Uniquely human judgment, empathy, and synthesis." },
  ];

  return (
    <div className="flex flex-col items-center p-8 bg-stone-800/50 rounded-xl border border-stone-700 shadow-lg w-full max-w-lg mx-auto">
      <div className="relative w-80 h-80 flex items-center justify-center mb-6" onMouseLeave={() => setHoveredZone(null)}>
        
        {/* Render Zones */}
        {zones.map((zone) => (
            <div 
                key={zone.id}
                className={`absolute rounded-full border-2 transition-all duration-300 cursor-pointer flex items-start justify-center pt-2 ${zone.color} ${hoveredZone === zone.id ? 'opacity-100 shadow-[0_0_30px_rgba(255,255,255,0.1)] scale-105' : 'opacity-80'}`}
                style={{ width: zone.r * 2, height: zone.r * 2, zIndex: zone.id === 'human' ? 30 : zone.id === 'augmentable' ? 20 : 10 }}
                onMouseEnter={() => setHoveredZone(zone.id)}
            >
                <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400 bg-stone-900/50 px-2 rounded backdrop-blur-sm -mt-3">{zone.label}</span>
            </div>
        ))}
        
        <div className="absolute text-center pointer-events-none z-40">
            {hoveredZone === null && <span className="text-xs text-stone-500 font-mono">Hover zones</span>}
        </div>
      </div>

      {/* Legend / Detail Card */}
      <div className="h-32 w-full">
         {hoveredZone ? (
             zones.filter(z => z.id === hoveredZone).map(z => (
                 <motion.div 
                    key={z.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-stone-700/50 p-4 rounded-lg border border-stone-600 text-center"
                 >
                    <div className="flex items-center justify-center gap-2 mb-2 text-nobel-gold">
                        <z.icon size={18} />
                        <span className="font-bold uppercase tracking-wider text-sm">{z.label} Zone</span>
                    </div>
                    <p className="text-white font-medium mb-1">Strategy: {z.strategy}</p>
                    <p className="text-stone-400 text-sm">{z.desc}</p>
                 </motion.div>
             ))
         ) : (
            <div className="bg-stone-700/20 p-4 rounded-lg border border-stone-700/50 text-center flex flex-col items-center justify-center h-full">
                <Layers className="text-stone-600 mb-2" />
                <p className="text-stone-500 text-sm">Interactive Model: Explore the future of work zones.</p>
            </div>
         )}
      </div>
    </div>
  );
};
