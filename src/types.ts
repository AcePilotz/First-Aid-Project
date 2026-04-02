export type Tab = 'emergency' | 'quick-help' | 'settings';

export interface ProcedureStep {
  title: string;
  description: string;
}

export interface FirstAidProcedure {
  id: string;
  title: string;
  subtitle: string;
  steps: ProcedureStep[];
  isCritical: boolean;
  icon: string;
  color: string;
  bg: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

export interface MedicalProfile {
  bloodType: string;
  allergies: string;
  medications: string;
  conditions: string;
}
