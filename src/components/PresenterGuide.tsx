import React, { useState } from 'react';
import { HelpCircle, ChevronRight, BarChart3, Presentation, CheckCircle, HelpCircle as HelpIcon, ArrowRight, UserCheck } from 'lucide-react';
import { BusinessKPIs } from '../types';

interface PresenterGuideProps {
  currentEmotion: string;
  flowStep: number; // 1 to 8 matching Slide 11
  kpis: BusinessKPIs;
  onSelectScenario: (id: string) => void;
  selectedScenarioId: string;
  onHumanFallback: () => void;
  isHumanFallbackActive: boolean;
}

export default function PresenterGuide({
  currentEmotion,
  flowStep,
  kpis,
  onSelectScenario,
  selectedScenarioId,
  onHumanFallback,
  isHumanFallbackActive
}: PresenterGuideProps) {
  const [isOpen, setIsOpen] = useState(false);

  const steps = [
    { num: 1, name: 'Ingreso web/móvil', desc: 'El usuario abre Falabella.com' },
    { num: 2, name: 'Pregunta inicial', desc: 'Aura consulta necesidad y ocasión' },
    { num: 3, name: 'Lenguaje natural', desc: 'Ingreso de intención y restricciones' },
    { num: 4, name: 'Interpretación IA', desc: 'NLP identifica estilo, tono y urgencia' },
    { num: 5, name: 'Consulta catálogo', desc: 'Búsqueda semántica de stock y precios' },
    { num: 6, name: 'Recomendación', desc: 'Se explican las 3 mejores opciones' },
    { num: 7, name: 'Ajuste fino', desc: 'Ajustes de talla, precio o filtros' },
    { num: 8, name: 'Carro o Humano', desc: 'Finaliza compra o deriva a ejecutivo' }
  ];

  return (
    <div 
      className={`bg-slate-900 text-white border-l border-slate-800 flex flex-col transition-all duration-300 ${
        isOpen ? 'w-80 md:w-96' : 'w-12'
      } relative`}
      id="presenter-companion-guide"
    >
      {/* Toggle button protruding left */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute left-[-24px] top-24 bg-slate-900 text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 rounded-l-md py-3 px-1 cursor-pointer transition-colors shadow-md flex items-center justify-center z-30"
        title={isOpen ? "Contraer Guía de Presentación" : "Expandir Guía de Presentación"}
      >
        <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Collapsed view icon strip */}
      {!isOpen && (
        <div className="flex flex-col items-center py-6 gap-6 h-full select-none">
          <Presentation className="w-5 h-5 text-[#73A300]" />
          <div className="h-[1px] w-6 bg-slate-800"></div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 vertical-text py-4">GUIA DE PITCH</span>
          <div className="h-[1px] w-6 bg-slate-800"></div>
          <BarChart3 className="w-5 h-5 text-emerald-500" />
        </div>
      )}

      {/* Expanded Content */}
      {isOpen && (
        <div className="flex flex-col h-full overflow-y-auto p-4 md:p-6 custom-scrollbar">
          {/* Header */}
          <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
            <Presentation className="w-5 h-5 text-[#73A300]" />
            <div>
              <h2 className="text-sm font-bold text-white tracking-wide">Guía de Pitch & Defensa</h2>
              <p className="text-[10px] text-slate-400">Flujo interactivo de defensa</p>
            </div>
          </div>



          {/* Interactive Flow Roadmap (Ties to Slide 11) */}
          <div className="mt-5">
            <h3 className="text-[11px] uppercase font-bold text-slate-400 tracking-wider mb-2.5 flex items-center gap-1">
              <span>📍 Flujo de Interacción</span>
            </h3>
            
            <div className="space-y-1.5 bg-slate-950 p-3 rounded-xl border border-slate-800 max-h-56 overflow-y-auto custom-scrollbar">
              {steps.map((s) => {
                const isActive = s.num === flowStep;
                const isCompleted = s.num < flowStep;
                return (
                  <div 
                    key={s.num}
                    className={`flex items-start gap-2.5 p-1.5 rounded transition-all text-xs ${
                      isActive 
                        ? 'bg-[#73A300]/20 border border-[#73A300]/30 text-white pl-3' 
                        : isCompleted
                          ? 'text-slate-400'
                          : 'text-slate-600'
                    }`}
                  >
                    <div className="mt-0.5">
                      {isCompleted ? (
                        <CheckCircle className="w-3.5 h-3.5 text-[#73A300] fill-[#73A300]/10" />
                      ) : (
                        <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                          isActive ? 'bg-[#73A300] text-white' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {s.num}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <span className={`font-semibold truncate ${isActive ? 'text-[#aee036]' : ''}`}>{s.name}</span>
                        {isActive && <span className="text-[8px] bg-[#73A300] text-white font-extrabold px-1 rounded animate-pulse">ACTUAL</span>}
                      </div>
                      <p className="text-[10px] text-slate-400 leading-tight truncate">{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick-select Demo Scenarios */}
          <div className="mt-5">
            <h3 className="text-[11px] uppercase font-bold text-slate-400 tracking-wider mb-2">
              🚀 Selección de Pitch Rápido
            </h3>
            
            <div className="space-y-2">
              <button
                onClick={() => onSelectScenario('sc-papa-gamer')}
                className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
                  selectedScenarioId === 'sc-papa-gamer'
                    ? 'bg-slate-800 border-[#73A300] text-white'
                    : 'bg-slate-950 hover:bg-slate-800/50 border-slate-800 text-slate-300'
                }`}
                id="demo-btn-papa"
              >
                <span className="text-lg">🎮</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold flex justify-between items-center">
                    <span>Día del Padre Gamer</span>
                    <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1 rounded">Apurado</span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">Tecnología en 24h por menos de $350k</p>
                </div>
              </button>

              <button
                onClick={() => onSelectScenario('sc-viaje-patagonia')}
                className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
                  selectedScenarioId === 'sc-viaje-patagonia'
                    ? 'bg-slate-800 border-[#73A300] text-white'
                    : 'bg-slate-950 hover:bg-slate-800/50 border-slate-800 text-slate-300'
                }`}
                id="demo-btn-patagonia"
              >
                <span className="text-lg">🏔️</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold flex justify-between items-center">
                    <span>Aventura Patagonia</span>
                    <span className="text-[9px] bg-indigo-500/20 text-indigo-400 px-1 rounded">Indeciso</span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">Ropa de montaña, impermeable & capas</p>
                </div>
              </button>

              <button
                onClick={() => onSelectScenario('sc-cafe-mama')}
                className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
                  selectedScenarioId === 'sc-cafe-mama'
                    ? 'bg-slate-800 border-[#73A300] text-white'
                    : 'bg-slate-950 hover:bg-slate-800/50 border-slate-800 text-slate-300'
                }`}
                id="demo-btn-cafe"
              >
                <span className="text-lg">☕</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold flex justify-between items-center">
                    <span>Cafetera para Mamá</span>
                    <span className="text-[9px] bg-rose-500/20 text-rose-400 px-1 rounded">Cálido</span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">Simple de usar, capuchinos automáticos</p>
                </div>
              </button>
            </div>
          </div>

          {/* Interactive Human Fallback Simulation (Ties to Slide 11 Step 8) */}
          <div className="mt-4 pb-4">
            <h3 className="text-[11px] uppercase font-bold text-slate-400 tracking-wider mb-2 flex items-center gap-1">
              <span>🔄 Derivación a Humano</span>
            </h3>
            
            <div className="bg-slate-950 border border-slate-800/60 p-2.5 rounded-xl">
              <button
                onClick={onHumanFallback}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                  isHumanFallbackActive
                    ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
                id="demo-btn-fallback"
              >
                <UserCheck className="w-4 h-4" />
                {isHumanFallbackActive ? 'Ejecutivo en Línea (Ver Chat)' : 'Simular Ejecutivo Humano'}
              </button>
            </div>
          </div>

          {/* Footer of the guide */}
          <div className="mt-auto pt-3 border-t border-slate-800 text-[9px] text-slate-500 text-center select-none">
            <p>© 2026 Aura AI • U. Autónoma</p>
          </div>
        </div>
      )}
    </div>
  );
}
