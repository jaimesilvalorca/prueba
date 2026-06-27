import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Volume2, ShieldCheck, Heart, User, Sparkles, Smile, RefreshCw, AlertTriangle, ArrowUp } from 'lucide-react';
import { Message, PresetScenario } from '../types';

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isVoiceEnabled: boolean;
  onSelectScenario: (id: string) => void;
  scenarios: PresetScenario[];
  activeScenarioId: string;
  detectedEmotion: string;
  onEmotionChange: (emotion: 'Neutral' | 'Entusiasmado' | 'Indeciso' | 'Apurado') => void;
  isHumanFallbackActive: boolean;
  onResetChat: () => void;
  onHumanFallback: () => void;
}

export default function ChatPanel({
  messages,
  onSendMessage,
  isVoiceEnabled,
  onSelectScenario,
  scenarios,
  activeScenarioId,
  detectedEmotion,
  onEmotionChange,
  isHumanFallbackActive,
  onResetChat,
  onHumanFallback
}: ChatPanelProps) {
  const [inputText, setInputText] = useState('');
  const [isMicRecording, setIsMicRecording] = useState(false);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isHumanFallbackActive]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  // Web Speech synthesis to read messages in Spanish (Slide 10 multimodal)
  const speakMessage = (text: string, messageId: string) => {
    if ('speechSynthesis' in window) {
      // If already speaking this, cancel it
      if (currentlySpeakingId === messageId) {
        window.speechSynthesis.cancel();
        setCurrentlySpeakingId(null);
        return;
      }

      window.speechSynthesis.cancel(); // stop any other speech
      
      // Clean markdown tags for nicer speaking
      const cleanText = text
        .replace(/\*\*|__/g, '')
        .replace(/\*|_/g, '')
        .replace(/#+/g, '')
        .replace(/-\s/g, '');

      const utterance = new SpeechSynthesisUtterance(cleanText);
      
      // Select high-quality Latin American Spanish voice (es-MX or es-419 for neutral Spanish)
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.lang.includes('es-MX')) ||
                               voices.find(v => v.lang.includes('es-419')) ||
                               voices.find(v => v.lang.includes('es-US')) ||
                               voices.find(v => v.lang.startsWith('es-')) ||
                               voices.find(v => v.lang.startsWith('es'));
        if (preferredVoice) {
          utterance.voice = preferredVoice;
          utterance.lang = preferredVoice.lang;
        } else {
          utterance.lang = 'es-MX';
        }
      } else {
        utterance.lang = 'es-MX';
      }
      utterance.rate = 1.05; // Natural flow rate
      utterance.pitch = 1.0;

      utterance.onend = () => {
        setCurrentlySpeakingId(null);
      };

      utterance.onerror = () => {
        setCurrentlySpeakingId(null);
      };

      setCurrentlySpeakingId(messageId);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('La síntesis de voz no está soportada en este navegador. Te sugerimos usar Chrome, Safari o Edge.');
    }
  };

  // Stop reading on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Simulate Mic Voice Recognition (Slide 10)
  const triggerMicSimulation = () => {
    if (isMicRecording) return;
    setIsMicRecording(true);
    
    // Simulate a voice audio capture
    setTimeout(() => {
      setIsMicRecording(false);
      // Insert a fun default voice spoken text
      const voiceSamples = [
        "Hola, busco una cafetera italiana fácil para mi mamá",
        "Busco regalos tecnológicos para el Día del Padre por menos de doscientos mil pesos",
        "Chaqueta impermeable para viajar a las Torres del Paine que sea de abrigo extremo",
        "Televisor Smart TV de cincuenta pulgadas para la sala familiar"
      ];
      // Pick one randomly or use context
      const sample = voiceSamples[Math.floor(Math.random() * voiceSamples.length)];
      setInputText(sample);
    }, 2500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border-r border-slate-200" id="chat-panel-container">
      {/* Contexto Actual Box (Exactly as Image 2 Mockup) */}
      <div className="bg-[#fcfcfc] border-b border-slate-200/80 px-4 py-2.5 flex items-center justify-between gap-2 select-none">
        <div>
          <div className="text-xs font-extrabold text-slate-800 tracking-tight">Contexto Actual</div>
          <p className="text-[10px] text-slate-400">Aura está recordando tus preferencias</p>
        </div>
        
        <div className="flex gap-1.5 shrink-0">
          {activeScenarioId === 'sc-papa-gamer' ? (
            <>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">🎮</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">Padre Gamer</span>
              </div>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">💵</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">&lt; $350k</span>
              </div>
            </>
          ) : activeScenarioId === 'sc-viaje-patagonia' ? (
            <>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">🏔️</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">Patagonia</span>
              </div>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">🧥</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">Técnico</span>
              </div>
            </>
          ) : activeScenarioId === 'sc-cafe-mama' ? (
            <>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">☕</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">Café Mamá</span>
              </div>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">⚡</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">Fácil Uso</span>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">🤵</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">Matrimonio</span>
              </div>
              <div className="bg-white border border-slate-200 px-2 py-0.5 rounded flex flex-col items-center justify-center min-w-[55px] h-9 shadow-sm">
                <span className="text-[10px] leading-none">🏷️</span>
                <span className="text-[8px] text-slate-500 font-bold leading-none mt-1">&lt; $100k</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Active Session Status Bar (Privacy and context) */}
      <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5 font-medium text-slate-600">
          <ShieldCheck className="w-4 h-4 text-[#73A300]" />
          <span>Sesión encriptada (Ley N° 19.628)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onHumanFallback}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold transition-all border cursor-pointer ${
              isHumanFallbackActive
                ? 'bg-indigo-600 text-white border-indigo-700 animate-pulse'
                : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200 hover:border-indigo-300'
            }`}
            title="Simular derivación a un ejecutivo humano (Slide 11)"
            id="chat-fallback-btn"
          >
            <User className="w-3 h-3" />
            <span>{isHumanFallbackActive ? "Volver a Aura" : "Handoff Humano"}</span>
          </button>

          <button 
            onClick={onResetChat}
            className="flex items-center gap-1 hover:text-red-600 text-slate-400 transition-colors font-semibold cursor-pointer py-0.5 px-1 rounded hover:bg-slate-100 text-[10px]"
            title="Reiniciar conversación"
            id="chat-reset-btn"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Message Feed Area (Styled clean and bright like the HTML mockup) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-white pb-16">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 max-w-sm mx-auto">
            <div className="w-14 h-14 bg-[#73A300]/10 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="text-[#73A300] w-7 h-7" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">¡Hola! Soy Aura AI</h3>
              <p className="text-xs text-slate-500 mt-1">
                Tu Asistente de Compra Empático y Personal en Falabella.com. 
                ¿Qué estás buscando regalar o comprar hoy?
              </p>
            </div>
            <div className="text-[10px] text-slate-400 border border-slate-200 bg-white p-2.5 rounded-xl leading-relaxed">
              💡 <strong>Demostración de Aura AI:</strong> Escribe tu consulta o usa los escenarios rápidos para ver cómo Aura adapta las sugerencias dinámicamente.
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isAura = msg.sender === 'aura';
            const isSystem = msg.sender === 'system';

            if (isSystem) {
              return (
                <div key={msg.id} className="flex justify-center my-2">
                  <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[10px] py-1 px-3 rounded-full flex items-center gap-1.5 font-medium">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>{msg.text}</span>
                  </div>
                </div>
              );
            }

            return (
              <React.Fragment key={msg.id}>
                <div
                  className={`flex gap-3 max-w-[90%] ${isAura ? 'mr-auto items-start' : 'ml-auto justify-end'}`}
                >
                  {/* Avatar ONLY for Aura (Exactly as the HTML mockup) */}
                  {isAura && (
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 border border-emerald-200 mt-0.5">
                      <Sparkles className="w-4 h-4 text-emerald-600 fill-emerald-600/10" />
                    </div>
                  )}

                  {/* Message Body */}
                  <div className="space-y-1 max-w-[85%]">
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      isAura
                        ? 'bg-slate-100 text-slate-700 rounded-tl-none border-none'
                        : 'bg-[#BED000] text-slate-900 font-semibold rounded-tr-none border-none'
                    }`}>
                      <p className="whitespace-pre-line font-sans">
                        {msg.text}
                      </p>

                      {/* Aura Speech Button (Multimodal Voice) */}
                      {isAura && (
                        <div className="mt-2 pt-1.5 border-t border-slate-200/40 flex items-center justify-between">
                          <span className="text-[9px] text-slate-400 flex items-center gap-1">
                            <Heart className="w-3 h-3 text-[#73A300] fill-[#73A300]/20" />
                            Aura Inteligente
                          </span>
                          <button
                            onClick={() => speakMessage(msg.text, msg.id)}
                            className={`p-1 rounded hover:bg-slate-200/50 transition-colors cursor-pointer flex items-center gap-1 text-[10px] ${
                              currentlySpeakingId === msg.id 
                                ? 'text-[#73A300] bg-white/80 font-bold' 
                                : 'text-slate-500'
                            }`}
                            title="Escuchar respuesta con voz de Aura"
                          >
                            <Volume2 className={`w-3 h-3 ${currentlySpeakingId === msg.id ? 'animate-bounce' : ''}`} />
                            <span>{currentlySpeakingId === msg.id ? 'Detener voz' : 'Escuchar respuesta'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Emotion / Sub-metadata tagging (Slide 10) */}
                    {isAura && msg.detectedEmotion && (
                      <div className="text-[9px] text-slate-400 font-medium pl-1 flex items-center gap-1">
                        <span>Empatía adaptada para:</span>
                        <span className="text-slate-600 font-bold bg-slate-200/50 px-1.5 py-0.2 rounded">
                          {msg.detectedEmotion}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {msg.id === 'aura-welcome' && (
                  <div className="mt-3 ml-11 space-y-2.5 animate-fade-in pr-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#73A300]" />
                      Sugerencias de demostración (Slide 11):
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {scenarios.map((sc) => (
                        <button
                          key={sc.id}
                          onClick={() => onSelectScenario(sc.id)}
                          className={`p-2.5 rounded-xl text-[11px] font-medium border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                            activeScenarioId === sc.id
                              ? 'bg-[#BED000]/10 border-[#BED000] text-slate-900 font-bold shadow-sm'
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 shadow-xs'
                          }`}
                        >
                          <span className="text-sm shrink-0 mt-0.5">{sc.icon}</span>
                          <div className="leading-tight">
                            <div className="font-bold text-slate-800">{sc.title}</div>
                            <div className="text-[9px] text-slate-400 font-normal line-clamp-1 mt-0.5">{sc.initialQuery}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })
        )}

        {/* Human fallback banner inline (Slide 11 Step 8) */}
        {isHumanFallbackActive && (
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-3 my-4 animate-scale-in shadow-sm">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-indigo-900">Ejecutivo Humano Conectado</h4>
              <p className="text-[11px] text-indigo-800 leading-relaxed">
                <strong>Andrés (Especialista VIP):</strong> "¡Hola! Veo que estás revisando opciones para el Día del Padre y estás algo apurado. Tengo tu resumen de conversación guardado aquí en el CRM de Falabella. No te preocupes, ¿te parece si coordinamos el despacho express para mañana en la tarde?"
              </p>
              <div className="text-[9px] text-indigo-500 font-mono pt-1">
                * Resumen conversacional transferido automáticamente desde Aura AI.
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Tone Overrides for Demonstration (Slide 10) */}
      <div className="px-4 py-2 bg-white border-t border-slate-200 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
          <Smile className="w-3.5 h-3.5" /> Simular Tono:
        </span>
        <div className="flex gap-1.5">
          {(['Neutral', 'Entusiasmado', 'Indeciso', 'Apurado'] as const).map((em) => {
            const isActive = detectedEmotion === em;
            const colors = {
              Neutral: 'border-slate-300 text-slate-700 bg-slate-50',
              Entusiasmado: 'border-rose-300 text-rose-700 bg-rose-50',
              Indeciso: 'border-indigo-300 text-indigo-700 bg-indigo-50',
              Apurado: 'border-amber-300 text-amber-700 bg-amber-50'
            };
            return (
              <button
                key={em}
                onClick={() => onEmotionChange(em)}
                className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold cursor-pointer transition-all ${
                  isActive 
                    ? 'ring-2 ring-[#73A300]/50 font-extrabold scale-105' 
                    : 'opacity-60 hover:opacity-100'
                } ${colors[em]}`}
              >
                {em}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mic Audio Soundwave Visualizer Overlay */}
      {isMicRecording && (
        <div className="bg-slate-900/90 text-white p-4 flex flex-col items-center justify-center gap-3 border-t border-slate-800 animate-fade-in">
          <div className="flex items-center gap-1.5 h-10">
            {/* Pulsing bars for voice input simulation */}
            <span className="w-1.5 h-6 bg-lime-400 rounded-full animate-pulse"></span>
            <span className="w-1.5 h-9 bg-lime-400 rounded-full animate-pulse delay-75"></span>
            <span className="w-1.5 h-12 bg-lime-400 rounded-full animate-pulse delay-150"></span>
            <span className="w-1.5 h-7 bg-lime-400 rounded-full animate-pulse delay-100"></span>
            <span className="w-1.5 h-3 bg-lime-400 rounded-full animate-pulse delay-300"></span>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold text-lime-400 tracking-wide">Aura está escuchando tu voz...</p>
            <p className="text-[10px] text-slate-400">Reconocimiento de voz NLP en español latino neutro habilitado</p>
          </div>
        </div>
      )}

      {/* Input Box Area (Perfect Pill Capsule mimicking mockup) */}
      <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-100 flex flex-col gap-2">
        <div className="relative flex items-center bg-slate-100/80 rounded-full py-1.5 pl-3.5 pr-2 border border-slate-200/80 focus-within:border-[#73A300] focus-within:ring-1 focus-within:ring-[#73A300]/30 transition-all shadow-inner">
          {/* Mic simulation button */}
          <button
            type="button"
            onClick={triggerMicSimulation}
            disabled={isMicRecording}
            className={`p-1.5 rounded-full transition-all cursor-pointer ${
              isMicRecording 
                ? 'bg-red-100 text-red-600 animate-pulse' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
            title="Simular Entrada de Voz"
            id="chat-mic-btn"
          >
            <Mic className="w-4 h-4" />
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={isMicRecording ? "Escuchando voz..." : "Escribe tu consulta aquí..."}
            disabled={isMicRecording || isHumanFallbackActive}
            className="flex-1 bg-transparent border-none text-xs text-slate-800 outline-none px-3.5 py-1.5 placeholder:text-slate-400 focus:ring-0 focus:outline-none"
            id="chat-input-text"
          />

          {/* Send Button as circular dark button with up arrow */}
          <button
            type="submit"
            disabled={isMicRecording || !inputText.trim() || isHumanFallbackActive}
            className="bg-[#1c2024] hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white w-7.5 h-7.5 rounded-full transition-all cursor-pointer flex items-center justify-center shrink-0 shadow-sm"
            id="chat-submit-btn"
          >
            <ArrowUp className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Small disclaimer bottom caption */}
        <div className="text-[10px] text-slate-400 text-center select-none">
          Aura IA puede cometer errores. Verifica la info de los productos.
        </div>
      </form>
    </div>
  );
}
