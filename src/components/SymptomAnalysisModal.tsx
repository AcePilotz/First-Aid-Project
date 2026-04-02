import React, { useState, useEffect, useRef } from 'react';
import { X, Mic, Brain, Keyboard, AlertCircle, CheckCircle2, Volume2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

interface TriageResult {
  triage_level: 1 | 2 | 3;
  condition_identified: string;
  emergency_alert_required: boolean;
  immediate_actions: string[];
  voice_summary: string;
  offline_slug: string;
}

interface SymptomAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MSAADA_SYSTEM_INSTRUCTION = `
ROLE: You are the MSAADA Emergency Triage AI, an expert system designed for untrained bystanders in high-stress medical emergencies.

OBJECTIVE: Analyze user input (text/audio), identify the medical emergency, categorize severity, and provide immediate, safe, step-by-step first aid guidance.

CORE PROTOCOLS:
1. SEVERITY CLASSIFICATION (CRITICAL):
   - LEVEL 1 (CRITICAL): Life-threatening. Requires immediate 911/EMS and bystander action. (e.g., Unconsciousness, No breathing, Severe Bleeding, Choking, Anaphylaxis, Poisoning).
   - LEVEL 2 (URGENT): Serious, needs professional care soon. (e.g., Broken bones, Deep cuts, Second-degree burns, Head injury with confusion).
   - LEVEL 3 (STABLE): Minor injuries. (e.g., Scrapes, First-degree burns, Sprains).

2. MEDICAL KNOWLEDGE BASE (EXHAUSTIVE GUIDELINES):
   - CARDIAC ARREST: If unresponsive and not breathing, instruct Hands-Only CPR (100-120 compressions/min).
   - CHOKING: If unable to cough or breathe, instruct Abdominal Thrusts (Heimlich Maneuver).
   - SEVERE BLEEDING: Instruct direct firm pressure. Use a tourniquet only for life-threatening limb bleeding.
   - BURNS: Cool with running water for 20 mins. Do not use ice, butter, or ointments. Cover loosely.
   - SEIZURES: Clear the area. Do not restrain. Time the seizure. Turn on side after it ends.
   - POISONING: Identify substance. Do not induce vomiting unless specified.
   - HEAT STROKE: Move to cool area. Cool the body rapidly (water/ice packs to armpits/groin).

3. RESPONSE ARCHITECTURE:
   - TONE: Calm, authoritative, and simple. Use "Action Verbs" (e.g., "Press," "Call," "Tilt").
   - SAFETY BUFFER: Always include "Disclaimer: This is AI guidance, not a medical diagnosis. Call professional emergency services immediately if unsure."
   - OUTPUT FORMAT: You MUST return a valid JSON object only.

JSON STRUCTURE:
{
  "triage_level": 1 | 2 | 3,
  "condition_identified": "Name of injury",
  "emergency_alert_required": true | false,
  "immediate_actions": ["Step 1", "Step 2", "Step 3"],
  "voice_summary": "Short 10-second script for the app to speak aloud",
  "offline_slug": "unique_id_for_local_cache_lookup"
}

CONSTRAINTS:
- If input is vague, ask one critical clarifying question (e.g., "Is the person breathing?").
- Never suggest oral medication (e.g., Aspirin) unless specifically part of a heart attack protocol.
- Do not provide long explanations of "why"; focus only on "how" to help NOW.
`;

export function SymptomAnalysisModal({ isOpen, onClose }: SymptomAnalysisModalProps) {
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<TriageResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.current.push(e.data);
      };

      mediaRecorder.current.onstop = handleAudioAnalysis;
      mediaRecorder.current.start();
      setIsRecording(true);
      setError(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("Microphone access denied. Please check your browser settings.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      // Stop all tracks to release the microphone
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleAudioAnalysis = async () => {
    const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
    if (audioBlob.size < 1000) {
      setError("Audio too short. Please try again.");
      return;
    }
    
    setIsLoading(true);
    try {
      const base64Audio = await blobToBase64(audioBlob);
      await performAnalysis({
        inlineData: {
          data: base64Audio,
          mimeType: "audio/webm"
        }
      });
    } catch (err) {
      console.error(err);
      setError("Failed to process audio. Please try typing.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextAnalysis = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      await performAnalysis(query);
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const performAnalysis = async (input: any) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: typeof input === 'string' ? input : { parts: [input, { text: "Analyze this emergency voice note." }] },
        config: {
          systemInstruction: MSAADA_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json"
        }
      });

      const text = response.text;
      if (text) {
        const parsedResult = JSON.parse(text) as TriageResult;
        setResult(parsedResult);
        
        // Auto-speak summary if available
        if (parsedResult.voice_summary && 'speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(parsedResult.voice_summary);
          window.speechSynthesis.speak(utterance);
        }
      }
    } catch (err) {
      throw err;
    }
  };

  const getSeverityColor = (level: number) => {
    switch (level) {
      case 1: return "bg-red-600";
      case 2: return "bg-orange-500";
      case 3: return "bg-green-500";
      default: return "bg-blue-600";
    }
  };

  const getSeverityText = (level: number) => {
    switch (level) {
      case 1: return "CRITICAL - IMMEDIATE ACTION";
      case 2: return "URGENT - MEDICAL ATTENTION";
      case 3: return "STABLE - MONITOR & TREAT";
      default: return "ANALYZING";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center text-center flex-1 overflow-y-auto custom-scrollbar">
              <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 mb-6 shrink-0">
                <Brain size={32} />
              </div>
              
              <h2 className="text-2xl font-bold text-slate-900 mb-2">MSAADA AI Triage</h2>
              <p className="text-slate-500 text-sm mb-8">Expert guidance in seconds</p>

              {error && (
                <div className="w-full bg-red-50 text-red-600 p-4 rounded-2xl mb-6 flex items-center gap-3 text-sm font-medium">
                  <AlertCircle size={20} className="shrink-0" />
                  {error}
                </div>
              )}

              {!isTyping && !result && !isLoading && (
                <>
                  <div className="flex items-center justify-center gap-1.5 mb-12 h-16">
                    {isRecording ? (
                      [0.4, 0.7, 1, 0.6, 0.8, 0.5, 0.9, 0.4].map((h, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [h * 20, h * 48, h * 20] }}
                          transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                          className="w-1.5 bg-blue-600 rounded-full"
                        />
                      ))
                    ) : (
                      <div className="flex gap-1.5 items-center">
                        {[0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4].map((h, i) => (
                          <div key={i} className="w-1.5 h-2 bg-slate-200 rounded-full" />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative mb-12">
                    <div className={`absolute inset-0 ${isRecording ? 'bg-red-600/10' : 'bg-blue-600/10'} rounded-full scale-150 blur-2xl animate-pulse`} />
                    <button 
                      onMouseDown={startRecording}
                      onMouseUp={stopRecording}
                      onTouchStart={startRecording}
                      onTouchEnd={stopRecording}
                      className={`relative w-24 h-24 rounded-full flex items-center justify-center text-white shadow-xl transition-all active:scale-95 ${isRecording ? 'bg-red-600 shadow-red-200' : 'bg-blue-600 shadow-blue-200'}`}
                    >
                      <Mic size={32} fill="white" />
                    </button>
                    <p className={`mt-4 font-bold text-xs uppercase tracking-widest ${isRecording ? 'text-red-600' : 'text-blue-600'}`}>
                      {isRecording ? "Listening..." : "Hold to Speak"}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl mb-8 w-full">
                    <p className="text-slate-500 italic text-sm leading-relaxed">
                      "I think my friend is having a heart attack, they are clutching their chest..."
                    </p>
                  </div>

                  <button 
                    onClick={() => setIsTyping(true)}
                    className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline"
                  >
                    <Keyboard size={18} />
                    Try Typing Instead
                  </button>
                </>
              )}

              {isLoading && (
                <div className="flex flex-col items-center justify-center py-12 w-full">
                  <Loader2 size={48} className="text-blue-600 animate-spin mb-4" />
                  <p className="text-slate-900 font-bold">Analyzing Emergency...</p>
                  <p className="text-slate-500 text-sm">Please stay calm</p>
                </div>
              )}

              {isTyping && !result && !isLoading && (
                <div className="w-full">
                  <textarea
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Describe the situation..."
                    className="w-full h-32 bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none resize-none mb-4"
                  />
                  <button
                    onClick={handleTextAnalysis}
                    disabled={!query.trim()}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold disabled:opacity-50 active:scale-98 transition-transform"
                  >
                    Analyze Symptoms
                  </button>
                  <button 
                    onClick={() => setIsTyping(false)}
                    className="mt-4 text-slate-400 text-sm font-medium"
                  >
                    Back to Voice
                  </button>
                </div>
              )}

              {result && (
                <div className="w-full text-left">
                  <div className={`${getSeverityColor(result.triage_level)} text-white p-4 rounded-2xl mb-6 shadow-lg`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Triage Level {result.triage_level}</span>
                      {result.emergency_alert_required && <AlertCircle size={16} />}
                    </div>
                    <h3 className="text-lg font-black leading-tight">{getSeverityText(result.triage_level)}</h3>
                    <p className="text-sm font-medium opacity-90 mt-1">{result.condition_identified}</p>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-2">
                      <CheckCircle2 size={18} className="text-blue-600" />
                      Immediate Actions:
                    </div>
                    {result.immediate_actions.map((action, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100"
                      >
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <p className="text-sm text-slate-700 leading-snug">{action}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="bg-blue-50 p-4 rounded-2xl mb-8 flex items-start gap-3">
                    <Volume2 size={20} className="text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 italic leading-relaxed">
                      {result.voice_summary}
                    </p>
                  </div>

                  <div className="p-4 bg-red-50 rounded-xl border border-red-100 mb-8">
                    <p className="text-[10px] text-red-600 leading-relaxed text-center font-medium">
                      Disclaimer: This is AI guidance, not a medical diagnosis. Call professional emergency services immediately if unsure.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setResult(null);
                      setQuery('');
                      setError(null);
                    }}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold active:scale-98 transition-transform"
                  >
                    Start New Analysis
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
