/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EmergencyScreen } from './components/EmergencyScreen';
import { QuickHelpScreen } from './components/QuickHelpScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { BottomNav } from './components/BottomNav';
import { SymptomAnalysisModal } from './components/SymptomAnalysisModal';
import { ProcedureDetail } from './components/ProcedureDetail';
import { MedicalProfileView } from './components/MedicalProfileView';
import { EmergencyContactsView } from './components/EmergencyContactsView';
import { SOSModal } from './components/SOSModal';
import { Tab, FirstAidProcedure, MedicalProfile, EmergencyContact } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('emergency');
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isSOSModalOpen, setIsSOSModalOpen] = useState(false);
  
  // Navigation state for sub-screens
  const [selectedProcedure, setSelectedProcedure] = useState<FirstAidProcedure | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isContactsOpen, setIsContactsOpen] = useState(false);

  // App Data State
  const [medicalProfile, setMedicalProfile] = useState<MedicalProfile>({
    bloodType: 'O+',
    allergies: 'None known',
    medications: 'None',
    conditions: 'None',
  });
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);

  const renderScreen = () => {
    if (selectedProcedure) {
      return <ProcedureDetail procedure={selectedProcedure} onBack={() => setSelectedProcedure(null)} />;
    }
    if (isProfileOpen) {
      return <MedicalProfileView profile={medicalProfile} onBack={() => setIsProfileOpen(false)} onUpdate={setMedicalProfile} />;
    }
    if (isContactsOpen) {
      return <EmergencyContactsView contacts={contacts} onBack={() => setIsContactsOpen(false)} onUpdate={setContacts} />;
    }

    switch (activeTab) {
      case 'emergency':
        return (
          <EmergencyScreen 
            onOpenAI={() => setIsAIModalOpen(true)} 
            onSelectProcedure={setSelectedProcedure}
            onOpenSOS={() => setIsSOSModalOpen(true)}
          />
        );
      case 'quick-help':
        return (
          <QuickHelpScreen 
            onSelectProcedure={setSelectedProcedure}
            onOpenContacts={() => setIsContactsOpen(true)}
          />
        );
      case 'settings':
        return (
          <SettingsScreen 
            onOpenProfile={() => setIsProfileOpen(true)}
            onOpenContacts={() => setIsContactsOpen(true)}
          />
        );
      default:
        return <EmergencyScreen onOpenAI={() => setIsAIModalOpen(true)} onSelectProcedure={setSelectedProcedure} onOpenSOS={() => setIsSOSModalOpen(true)} />;
    }
  };

  const showNav = !selectedProcedure && !isProfileOpen && !isContactsOpen;

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <main className={showNav ? "relative pb-20" : "relative"}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedProcedure?.id || '') + isProfileOpen + isContactsOpen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {showNav && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}
      
      <SymptomAnalysisModal 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
      />

      <SOSModal 
        isOpen={isSOSModalOpen}
        onClose={() => setIsSOSModalOpen(false)}
      />

      {/* Android-style navigation bar simulation for visual fidelity */}
      {showNav && (
        <>
          <div className="fixed bottom-0 left-0 right-0 h-1 bg-white z-[60]" />
          <div className="fixed bottom-0 left-0 right-0 h-12 bg-white border-t border-slate-50 flex items-center justify-around px-12 z-[60] pointer-events-none opacity-40">
            <div className="w-1 h-4 bg-slate-300 rounded-full rotate-90" />
            <div className="w-4 h-4 border-2 border-slate-300 rounded-md" />
            <div className="w-4 h-4 border-2 border-slate-300 rounded-full" />
          </div>
        </>
      )}
    </div>
  );
}

