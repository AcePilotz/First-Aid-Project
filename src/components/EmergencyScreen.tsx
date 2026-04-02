import React, { useState } from 'react';
import { Search, Brain, AlertTriangle, ChevronRight, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PROCEDURES } from '../data';
import { FirstAidProcedure } from '../types';

interface EmergencyScreenProps {
  onOpenAI: () => void;
  onSelectProcedure: (proc: FirstAidProcedure) => void;
  onOpenSOS: () => void;
}

export function EmergencyScreen({ onOpenAI, onSelectProcedure, onOpenSOS }: EmergencyScreenProps) {
  const [search, setSearch] = useState('');
  
  const filteredEmergencies = PROCEDURES.filter(p => 
    p.isCritical && p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-24 px-6 pt-12 max-w-md mx-auto bg-white min-h-screen">
      <header className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">First Aid</h1>
          <p className="text-slate-500 text-sm">Emergency guidance & procedures</p>
        </div>
        <button className="p-2 bg-blue-50 rounded-full text-blue-600">
          <User size={24} />
        </button>
      </header>

      <button 
        onClick={onOpenSOS}
        className="w-full bg-red-600 text-white py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg shadow-red-200 mb-6 active:scale-95 transition-transform"
      >
        <AlertTriangle size={24} fill="white" />
        SOS - CALL 911
      </button>

      <button 
        onClick={onOpenAI}
        className="w-full bg-white border border-slate-100 p-4 rounded-xl flex items-center gap-4 mb-6 shadow-sm hover:shadow-md transition-shadow text-left"
      >
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <Brain size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">AI Symptom Analysis</h3>
          <p className="text-xs text-slate-500">Describe symptoms for instant guidance</p>
        </div>
        <ChevronRight size={20} className="ml-auto text-slate-300" />
      </button>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search emergency scenarios..."
          className="w-full bg-slate-50 border-none rounded-xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none placeholder:text-slate-400"
        />
      </div>

      <section>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Critical Emergencies</h2>
        <div className="space-y-4">
          {filteredEmergencies.length === 0 && (
            <p className="text-center text-slate-400 py-8 text-sm">No results found for "{search}"</p>
          )}
          {filteredEmergencies.map((item) => (
            <motion.div 
              key={item.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectProcedure(item)}
              className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm cursor-pointer"
            >
              <div className="bg-red-50 p-3 rounded-xl text-red-600">
                <AlertTriangle size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 leading-tight mb-1">{item.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">Critical</span>
                  <span className="text-xs text-slate-400">{item.steps.length} steps</span>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-300" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
