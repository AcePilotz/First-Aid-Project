import React, { useState } from 'react';
import { ChevronLeft, Save } from 'lucide-react';
import { MedicalProfile } from '../types';

interface MedicalProfileViewProps {
  profile: MedicalProfile;
  onBack: () => void;
  onUpdate: (profile: MedicalProfile) => void;
}

export function MedicalProfileView({ profile, onBack, onUpdate }: MedicalProfileViewProps) {
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    onUpdate(editedProfile);
    onBack();
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 px-6 py-4 flex items-center justify-between border-b border-slate-50">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-slate-900">Medical Profile</h1>
        </div>
        <button 
          onClick={handleSave}
          className="text-blue-600 font-bold text-sm flex items-center gap-1"
        >
          <Save size={18} />
          Save
        </button>
      </header>

      <div className="p-6 space-y-8">
        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Blood Type</label>
          <div className="grid grid-cols-4 gap-2">
            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(type => (
              <button
                key={type}
                onClick={() => setEditedProfile({ ...editedProfile, bloodType: type })}
                className={`py-3 rounded-xl font-bold text-sm border transition-all ${
                  editedProfile.bloodType === type 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100' 
                    : 'bg-white border-slate-100 text-slate-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Allergies</label>
          <textarea 
            value={editedProfile.allergies}
            onChange={e => setEditedProfile({ ...editedProfile, allergies: e.target.value })}
            placeholder="e.g. Peanuts, Penicillin, Latex..."
            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none resize-none h-24"
          />
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Medications</label>
          <textarea 
            value={editedProfile.medications}
            onChange={e => setEditedProfile({ ...editedProfile, medications: e.target.value })}
            placeholder="List current medications and dosages..."
            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none resize-none h-24"
          />
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Medical Conditions</label>
          <textarea 
            value={editedProfile.conditions}
            onChange={e => setEditedProfile({ ...editedProfile, conditions: e.target.value })}
            placeholder="e.g. Diabetes, Asthma, Heart Condition..."
            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none resize-none h-24"
          />
        </div>

        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
          <p className="text-xs text-blue-600 leading-relaxed">
            <strong>Note:</strong> This information is stored locally on your device and will be accessible to first responders in case of an emergency.
          </p>
        </div>
      </div>
    </div>
  );
}
