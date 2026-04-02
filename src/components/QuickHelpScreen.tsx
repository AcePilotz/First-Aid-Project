import React from 'react';
import { Contact, Heart, Wind, Droplets, Activity, Zap, Flame, ChevronRight, Phone } from 'lucide-react';
import { PROCEDURES } from '../data';
import { FirstAidProcedure } from '../types';

interface QuickHelpScreenProps {
  onSelectProcedure: (proc: FirstAidProcedure) => void;
  onOpenContacts: () => void;
}

export function QuickHelpScreen({ onSelectProcedure, onOpenContacts }: QuickHelpScreenProps) {
  const icons: Record<string, any> = { Heart, Wind, Droplets, Activity, Zap, Flame };

  return (
    <div className="pb-24 px-6 pt-12 max-w-md mx-auto bg-white min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Quick Help</h1>
        <p className="text-slate-500 text-sm">Instant access to critical procedures</p>
      </header>

      <div 
        onClick={onOpenContacts}
        className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm mb-10 cursor-pointer active:scale-98 transition-transform"
      >
        <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
          <Contact size={24} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">Emergency Contacts</h3>
          <p className="text-xs text-slate-500">Manage your emergency contacts</p>
        </div>
        <ChevronRight size={20} className="text-slate-300" />
      </div>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Critical Procedures</h2>
        <div className="grid grid-cols-3 gap-4">
          {PROCEDURES.map((proc) => {
            const Icon = icons[proc.icon] || Activity;
            return (
              <div key={proc.id} className="flex flex-col items-center gap-2">
                <div 
                  onClick={() => onSelectProcedure(proc)}
                  className={`${proc.bg} ${proc.color} w-full aspect-square rounded-2xl flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer`}
                >
                  <Icon size={32} />
                </div>
                <span className="text-xs font-semibold text-slate-700">{proc.id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 mb-4">When to Call 911</h2>
        <div className="flex items-start gap-3 mb-4">
          <Phone size={20} className="text-red-600 mt-1" />
          <h3 className="font-bold text-slate-900">Call Immediately If:</h3>
        </div>
        <ul className="space-y-3">
          {[
            'Person is unconscious or unresponsive',
            'Severe bleeding that does not stop',
            'Difficulty breathing or chest pain',
            'Signs of a stroke (FAST)',
            'Severe allergic reaction'
          ].map((text, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
