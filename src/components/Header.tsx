import React from 'react';
import { Sparkles, Brain, MessageSquareHeart, Mic, User, Heart, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  currentEmotion: string;
  isVoiceEnabled: boolean;
  onToggleVoice: () => void;
  activeScenarioName?: string;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({
  currentEmotion,
  isVoiceEnabled,
  onToggleVoice,
  activeScenarioName,
  cartCount,
  onOpenCart
}: HeaderProps) {
  // Map emotions to colors and descriptors
  const getEmotionDetails = (emotion: string) => {
    switch (emotion) {
      case 'Apurado':
        return { label: 'Apurado / Pragmático', color: 'bg-amber-100 text-amber-800 border-amber-300 animate-pulse' };
      case 'Indeciso':
        return { label: 'Indeciso / Detallista', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' };
      case 'Entusiasmado':
        return { label: 'Entusiasmado / Cálido', color: 'bg-rose-100 text-rose-800 border-rose-300 animate-bounce-subtle' };
      default:
        return { label: 'Neutral / Profesional', color: 'bg-slate-100 text-slate-800 border-slate-300' };
    }
  };

  const emotionDetails = getEmotionDetails(currentEmotion);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm" id="main-app-header">
      {/* Top Academic Banner - Slim & Modern */}
      <div className="bg-slate-900 text-[10px] text-slate-300 px-4 py-1 flex justify-between items-center font-sans tracking-wide">
        <div className="flex items-center gap-2">
          <span className="bg-teal-600 text-white px-1 py-0.2 rounded text-[8px] font-bold">U. AUTÓNOMA</span>
          <span>Estrategia de IA · Aura Personal Shopper</span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-slate-400">
          <span>Junio 2026</span>
        </div>
      </div>

      {/* Main Branding Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand Identity (Exactly as image 2 mockup) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-xl font-extrabold tracking-tight text-[#1a1a1a] select-none flex items-center font-sans">
            falabella<span className="text-slate-400 font-semibold font-sans">.com</span>
          </span>
          <span className="text-slate-300 font-light text-lg">|</span>
          <div className="bg-[#73A300]/10 text-[#73A300] border border-[#73A300]/20 text-[10px] font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 select-none uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 fill-[#73A300]/10 animate-pulse" />
            <span>Aura IA Beta</span>
          </div>
        </div>

        {/* Center: Live Engine Indicators (Ties to slides 10 & 11) - Very slim & centered */}
        <div className="hidden lg:flex items-center gap-4 bg-slate-50 p-1.5 rounded-full border border-slate-100">
          {/* Active Preset scenario indicator */}
          {activeScenarioName && (
            <div className="text-xs text-slate-600 px-3 py-1 bg-white border border-slate-200/80 rounded-full font-medium shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Escenario: <span className="text-[#73A300] font-bold">{activeScenarioName}</span>
            </div>
          )}

          {/* Emotional analysis tag (Slide 10) */}
          <div className="flex items-center gap-1.5 pl-2">
            <MessageSquareHeart className="w-4 h-4 text-slate-400" />
            <span className="text-[11px] text-slate-500 font-medium">Tono Detectado:</span>
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${emotionDetails.color}`}>
              {emotionDetails.label}
            </span>
          </div>

          <span className="text-slate-300">|</span>

          {/* Session Memory indicators (Slide 10) */}
          <div className="flex items-center gap-1.5 pr-1">
            <Brain className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span className="text-[11px] text-slate-600 font-medium">
              Catálogo RAG: <span className="font-bold text-slate-800">Sincronizado</span>
            </span>
          </div>
        </div>

        {/* Right: Controls & Cart (Exactly as image 2 mockup) */}
        <div className="flex items-center gap-3 sm:gap-4 text-slate-500">
          {/* Mic Voice toggle */}
          <button
            onClick={onToggleVoice}
            className={`p-2 rounded-xl border flex items-center justify-center transition-all cursor-pointer relative ${
              isVoiceEnabled
                ? 'bg-[#73A300] text-white border-[#73A300] shadow-md shadow-lime-700/20'
                : 'bg-white hover:bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300'
            }`}
            title={isVoiceEnabled ? 'Desactivar voz de Aura' : 'Activar voz de Aura'}
            id="header-voice-btn"
          >
            <Mic className={`w-4 h-4 ${isVoiceEnabled ? 'animate-pulse' : ''}`} />
            {isVoiceEnabled && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            )}
          </button>

          {/* Profile (from image 2) */}
          <button className="hover:text-[#73A300] text-slate-600 p-1 transition-colors hidden sm:block" title="Mi Cuenta" id="header-profile-btn">
            <User className="w-5.5 h-5.5" />
          </button>

          {/* Favorites (from image 2) */}
          <button className="hover:text-[#73A300] text-slate-600 p-1 transition-colors hidden sm:block" title="Mis Favoritos" id="header-favorites-btn">
            <Heart className="w-5.5 h-5.5" />
          </button>

          {/* Cart Icon (from image 2) */}
          <button
            onClick={onOpenCart}
            className="hover:text-[#73A300] text-slate-700 p-1 transition-all relative cursor-pointer"
            id="header-cart-btn"
            title="Mi Carrito"
          >
            <ShoppingCart className="w-5.5 h-5.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white animate-scale-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
