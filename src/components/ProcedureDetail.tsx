import React from 'react';
import { ChevronLeft, CheckCircle2, Heart, Wind, Droplets, Activity, Zap, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { FirstAidProcedure } from '../types';

interface ProcedureDetailProps {
  procedure: FirstAidProcedure;
  onBack: () => void;
}

export function ProcedureDetail({ procedure, onBack }: ProcedureDetailProps) {
  return (
    <div className="min-h-screen bg-white pb-20">
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 px-6 py-4 flex items-center gap-4 border-b border-slate-50">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-slate-900 truncate">{procedure.title}</h1>
      </header>

      <div className="px-6 pt-6">
        <div className={procedure.bg + " " + procedure.color + " w-16 h-16 rounded-2xl flex items-center justify-center mb-6"}>
          <ActivityIcon iconName={procedure.icon} />
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            {procedure.isCritical && (
              <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">Critical</span>
            )}
            <span className="text-sm text-slate-400">{procedure.steps.length} Steps</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Follow these steps carefully. If the situation worsens, call emergency services immediately.
          </p>
        </div>

        <div className="space-y-6">
          {procedure.steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {index + 1}
                </div>
                {index < procedure.steps.length - 1 && (
                  <div className="w-0.5 h-full bg-slate-100 my-1" />
                )}
              </div>
              <div className="pb-4">
                <h3 className="font-bold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={onBack}
          className="w-full mt-10 bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={20} />
          I've Completed These Steps
        </button>
      </div>
    </div>
  );
}

// Helper to render icon by name
function ActivityIcon({ iconName }: { iconName: string }) {
  const icons: Record<string, any> = { Heart, Wind, Droplets, Activity, Zap, Flame };
  const Icon = icons[iconName] || Activity;
  return <Icon size={32} />;
}
