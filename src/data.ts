import { FirstAidProcedure } from './types';

export const PROCEDURES: FirstAidProcedure[] = [
  {
    id: 'cpr',
    title: 'CPR (Cardiopulmonary Resuscitation)',
    subtitle: '6 steps',
    isCritical: true,
    icon: 'Heart',
    color: 'text-red-500',
    bg: 'bg-red-50',
    steps: [
      { title: 'Check the Scene', description: 'Ensure the area is safe for you and the victim.' },
      { title: 'Check Responsiveness', description: 'Tap the shoulder and shout "Are you OK?".' },
      { title: 'Call 911', description: 'If unresponsive, call emergency services immediately.' },
      { title: 'Check Breathing', description: 'Look for chest rise for no more than 10 seconds.' },
      { title: 'Start Compressions', description: 'Push hard and fast in the center of the chest (100-120 bpm).' },
      { title: 'Give Rescue Breaths', description: 'After 30 compressions, give 2 breaths (if trained).' },
    ]
  },
  {
    id: 'choking',
    title: 'Choking (Heimlich Maneuver)',
    subtitle: '6 steps',
    isCritical: true,
    icon: 'Wind',
    color: 'text-orange-400',
    bg: 'bg-orange-50',
    steps: [
      { title: 'Assess the Situation', description: 'Ask "Are you choking?". If they can cough, encourage it.' },
      { title: 'Stand Behind', description: 'Wrap your arms around their waist.' },
      { title: 'Make a Fist', description: 'Place the thumb side of your fist just above the navel.' },
      { title: 'Grasp Fist', description: 'Grasp your fist with your other hand.' },
      { title: 'Perform Thrusts', description: 'Perform quick, upward and inward thrusts.' },
      { title: 'Repeat', description: 'Continue until the object is forced out or victim becomes unconscious.' },
    ]
  },
  {
    id: 'bleeding',
    title: 'Severe Bleeding',
    subtitle: '6 steps',
    isCritical: true,
    icon: 'Droplets',
    color: 'text-red-600',
    bg: 'bg-red-50',
    steps: [
      { title: 'Apply Pressure', description: 'Use a clean cloth or your hands to apply firm, direct pressure.' },
      { title: 'Maintain Pressure', description: 'Do not lift the cloth to check if bleeding has stopped.' },
      { title: 'Add More Layers', description: 'If blood soaks through, add more cloth on top.' },
      { title: 'Elevate', description: 'If possible, raise the injured limb above the heart.' },
      { title: 'Apply Bandage', description: 'Wrap a bandage firmly over the dressing.' },
      { title: 'Check Circulation', description: 'Ensure the bandage isn\'t too tight (check fingers/toes).' },
    ]
  },
  {
    id: 'heart-attack',
    title: 'Heart Attack',
    subtitle: '6 steps',
    isCritical: true,
    icon: 'Activity',
    color: 'text-red-500',
    bg: 'bg-red-50',
    steps: [
      { title: 'Call 911', description: 'Call emergency services immediately if chest pain occurs.' },
      { title: 'Sit Down', description: 'Have the person sit and rest. Keep them calm.' },
      { title: 'Loosen Clothing', description: 'Loosen any tight clothing around the neck or waist.' },
      { title: 'Ask About Meds', description: 'Ask if they take nitroglycerin for a heart condition.' },
      { title: 'Aspirin', description: 'If they are not allergic, have them chew one adult aspirin.' },
      { title: 'Monitor', description: 'Be prepared to start CPR if they become unconscious.' },
    ]
  },
  {
    id: 'stroke',
    title: 'Stroke',
    subtitle: '6 steps',
    isCritical: true,
    icon: 'Zap',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    steps: [
      { title: 'Face Drooping', description: 'Ask the person to smile. Does one side droop?' },
      { title: 'Arm Weakness', description: 'Ask them to raise both arms. Does one drift downward?' },
      { title: 'Speech Difficulty', description: 'Ask them to repeat a simple phrase. Is it slurred?' },
      { title: 'Time to Call 911', description: 'If any signs are present, call 911 immediately.' },
      { title: 'Note the Time', description: 'Try to remember when the symptoms first started.' },
      { title: 'Do Not Give Food', description: 'Do not give the person anything to eat or drink.' },
    ]
  },
  {
    id: 'burns',
    title: 'Burns',
    subtitle: '6 steps',
    isCritical: false,
    icon: 'Flame',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    steps: [
      { title: 'Stop the Burn', description: 'Remove the person from the heat source.' },
      { title: 'Cool the Burn', description: 'Run cool (not cold) water over the area for 10-20 mins.' },
      { title: 'Remove Jewelry', description: 'Gently remove rings or tight items before swelling starts.' },
      { title: 'Do Not Pop Blisters', description: 'Popping blisters increases the risk of infection.' },
      { title: 'Apply Lotion', description: 'Apply aloe vera or moisturizer once cooled.' },
      { title: 'Bandage Loosely', description: 'Cover with a sterile gauze bandage.' },
    ]
  }
];
