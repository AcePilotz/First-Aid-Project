import React, { useState } from 'react';
import { User, Contact, Bell, Phone, Globe, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface SettingsScreenProps {
  onOpenProfile: () => void;
  onOpenContacts: () => void;
}

export function SettingsScreen({ onOpenProfile, onOpenContacts }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [autoCall, setAutoCall] = useState(false);

  return (
    <div className="pb-24 px-6 pt-12 max-w-md mx-auto bg-white min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm">App preferences & information</p>
      </header>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Profile</h2>
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
          <button 
            onClick={onOpenProfile}
            className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors border-bottom border-slate-50"
          >
            <div className="text-blue-600">
              <User size={20} />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-slate-900">Medical Profile</h3>
              <p className="text-xs text-slate-500">Allergies, medications, blood type</p>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </button>
          <div className="h-px bg-slate-50 mx-4" />
          <button 
            onClick={onOpenContacts}
            className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors"
          >
            <div className="text-blue-600">
              <Contact size={20} />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-slate-900">Emergency Contacts</h3>
              <p className="text-xs text-slate-500">Manage emergency contacts</p>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </button>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Preferences</h2>
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 flex items-center gap-4">
            <div className="text-blue-600">
              <Bell size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">Notifications</h3>
              <p className="text-xs text-slate-500">Emergency alerts and reminders</p>
            </div>
            <div 
              onClick={() => setNotifications(!notifications)}
              className={cn(
                "w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors",
                notifications ? "bg-blue-600" : "bg-slate-200"
              )}
            >
              <div className={cn(
                "w-4 h-4 bg-white rounded-full transition-transform",
                notifications ? "translate-x-6" : "translate-x-0"
              )} />
            </div>
          </div>
          <div className="h-px bg-slate-50 mx-4" />
          <div className="p-4 flex items-center gap-4">
            <div className="text-blue-600">
              <Phone size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">Auto-Call 911</h3>
              <p className="text-xs text-slate-500">Automatically call in critical situations</p>
            </div>
            <div 
              onClick={() => setAutoCall(!autoCall)}
              className={cn(
                "w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors",
                autoCall ? "bg-blue-600" : "bg-slate-200"
              )}
            >
              <div className={cn(
                "w-4 h-4 bg-white rounded-full transition-transform",
                autoCall ? "translate-x-6" : "translate-x-0"
              )} />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Language</h2>
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
          <div className="text-blue-600">
            <Globe size={20} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">App Language</h3>
            <p className="text-xs text-slate-500">English (US)</p>
          </div>
          <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Coming Soon</span>
        </div>
      </section>
    </div>
  );
}
