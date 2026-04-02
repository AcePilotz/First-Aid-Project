import React, { useState } from 'react';
import { ChevronLeft, Plus, Trash2, Phone } from 'lucide-react';
import { EmergencyContact } from '../types';

interface EmergencyContactsViewProps {
  contacts: EmergencyContact[];
  onBack: () => void;
  onUpdate: (contacts: EmergencyContact[]) => void;
}

export function EmergencyContactsView({ contacts, onBack, onUpdate }: EmergencyContactsViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newRel, setNewRel] = useState('');

  const handleAdd = () => {
    if (!newName || !newPhone) return;
    const newContact: EmergencyContact = {
      id: Math.random().toString(36).substr(2, 9),
      name: newName,
      phone: newPhone,
      relationship: newRel,
    };
    onUpdate([...contacts, newContact]);
    setNewName('');
    setNewPhone('');
    setNewRel('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    onUpdate(contacts.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 px-6 py-4 flex items-center justify-between border-b border-slate-50">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-slate-900">Emergency Contacts</h1>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="p-2 bg-blue-50 text-blue-600 rounded-full"
        >
          <Plus size={20} />
        </button>
      </header>

      <div className="p-6">
        {isAdding && (
          <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4">Add New Contact</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Full Name"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <input 
                type="text" 
                placeholder="Relationship (e.g. Spouse)"
                value={newRel}
                onChange={e => setNewRel(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <input 
                type="tel" 
                placeholder="Phone Number"
                value={newPhone}
                onChange={e => setNewPhone(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 py-3 text-slate-500 font-bold text-sm"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAdd}
                  className="flex-2 bg-blue-600 text-white py-3 px-8 rounded-xl font-bold text-sm"
                >
                  Save Contact
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {contacts.length === 0 && !isAdding && (
            <div className="text-center py-12">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <Phone size={32} />
              </div>
              <p className="text-slate-400 text-sm">No emergency contacts added yet.</p>
            </div>
          )}
          {contacts.map(contact => (
            <div key={contact.id} className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                {contact.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900">{contact.name}</h3>
                <p className="text-xs text-slate-500">{contact.relationship} • {contact.phone}</p>
              </div>
              <button 
                onClick={() => handleDelete(contact.id)}
                className="p-2 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
