import React, { useState } from 'react';
import { 
  Tv, Headphones, Watch, Shirt, Footprints, Compass, Coffee, Flame, Eye, Sparkles
} from 'lucide-react';
import { Product } from '../types';

interface ProductImageProps {
  product: Product;
  aspectRatioClass?: string;
}

export default function ProductImage({ product, aspectRatioClass = "aspect-video" }: ProductImageProps) {
  const [imageError, setImageError] = useState(false);
  const [showBlueprint, setShowBlueprint] = useState(false);

  // Determine fallback styles based on product ID
  const getFallbackConfig = (id: string) => {
    switch (id) {
      case 'tech-tv-samsung':
        return {
          gradient: 'from-blue-950 via-slate-900 to-indigo-950',
          icon: Tv,
          color: 'text-blue-400',
          label: 'CRYSTAL UHD 4K',
          badge: 'SAMSUNG COG',
          specs: '50" | SLIM LED | HDR10+'
        };
      case 'tech-tv-lg':
        return {
          gradient: 'from-purple-950 via-slate-950 to-indigo-950',
          icon: Tv,
          color: 'text-fuchsia-400',
          label: 'OLED evo C3',
          badge: 'LG ELECTRONICS',
          specs: '55" | 120HZ | DOLBY ATMOS'
        };
      case 'tech-tv-xiaomi':
        return {
          gradient: 'from-amber-950/80 via-zinc-900 to-slate-950',
          icon: Tv,
          color: 'text-orange-400',
          label: 'GOOGLE TV A PRO',
          badge: 'XIAOMI INTELLIGENT',
          specs: '43" | VOICE CONTROL | BEZEL-LESS'
        };
      case 'tech-audifonos-sony':
        return {
          gradient: 'from-zinc-900 via-slate-900 to-zinc-950',
          icon: Headphones,
          color: 'text-emerald-400',
          label: 'WH-1000XM5 ANC',
          badge: 'SONY AUDIO CORP',
          specs: 'ANC | 30H BATTERY | HI-RES'
        };
      case 'tech-watch-apple':
        return {
          gradient: 'from-rose-950 via-zinc-900 to-neutral-950',
          icon: Watch,
          color: 'text-rose-400',
          label: 'SERIES 9 RETINA',
          badge: 'APPLE SMART WATCH',
          specs: 'S9 SIP | 2000 NITS | DOUBLE TAP'
        };
      case 'moda-parka-columbia':
        return {
          gradient: 'from-sky-950 via-slate-900 to-blue-900',
          icon: Shirt,
          color: 'text-sky-300',
          label: 'OMNI-HEAT™ INFINITY',
          badge: 'COLUMBIA OUTDOORS',
          specs: 'THERMAL SHIELD | 100% RECYCLED'
        };
      case 'moda-zapatillas-salomon':
        return {
          gradient: 'from-emerald-950 via-zinc-900 to-teal-900',
          icon: Footprints,
          color: 'text-lime-300',
          label: 'SPEEDCROSS 6 GORE-TEX',
          badge: 'SALOMON RUNNING',
          specs: 'MUD CONTAGRIP | QUICKLACE'
        };
      case 'moda-mochila-doite':
        return {
          gradient: 'from-teal-950 via-stone-900 to-emerald-950',
          icon: Compass,
          color: 'text-teal-300',
          label: '65L PATAGONIA EXP',
          badge: 'DOITE ADVENTURE',
          specs: 'AIRFLOW BACK | RAIN COVER'
        };
      case 'hogar-cafetera-delonghi':
        return {
          gradient: 'from-amber-950 via-stone-900 to-neutral-950',
          icon: Coffee,
          color: 'text-amber-400',
          label: 'DEDICA EC685 ESPRESSO',
          badge: 'DELONGHI MILANO',
          specs: '15 BAR | THERMOBLOCK | 15CM WIDE'
        };
      case 'hogar-cafetera-nespresso':
        return {
          gradient: 'from-rose-950 via-stone-900 to-slate-900',
          icon: Coffee,
          color: 'text-rose-400',
          label: 'VERTUO POP CAPSULE',
          badge: 'NESPRESSO LAB',
          specs: 'CENTRIFUSION | BARCODE READ'
        };
      case 'hogar-cafetera-oster':
        return {
          gradient: 'from-amber-900/60 via-stone-950 to-red-950/80',
          icon: Coffee,
          color: 'text-orange-400',
          label: 'PRIMALATTE TOUCH',
          badge: 'OSTER BARISTA',
          specs: '19 BAR | AUTO MILK | TOUCH SCREEN'
        };
      case 'hogar-freidora-philips':
        return {
          gradient: 'from-zinc-900 via-neutral-950 to-amber-950/30',
          icon: Flame,
          color: 'text-amber-500',
          label: 'RAPID AIR EXTRA XL',
          badge: 'PHILIPS KITCHEN',
          specs: '6.2L | 2000W | TOUCH SCREEN'
        };
      default:
        return {
          gradient: 'from-[#73A300]/80 via-slate-900 to-black',
          icon: Sparkles,
          color: 'text-lime-400',
          label: 'PREMIUM CATALOG ITEM',
          badge: 'FALABELLA SELECTION',
          specs: 'ORIGINAL SPA CATALOG'
        };
    }
  };

  const config = getFallbackConfig(product.id);
  const IconComponent = config.icon;

  const handleToggleMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowBlueprint(!showBlueprint);
  };

  return (
    <div className={`relative ${aspectRatioClass} overflow-hidden group select-none bg-slate-950 w-full h-full`} id={`prod-img-container-${product.id}`}>
      
      {/* 1. Real Image Render (Toggled off if showBlueprint is forced, or on error) */}
      {!imageError && !showBlueprint ? (
        <img 
          src={product.imageUrl} 
          alt={product.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />
      ) : null}

      {/* 2. Premium Technical/Blueprint Graphical Fallback (Loads on error or toggle) */}
      {(imageError || showBlueprint) && (
        <div className={`w-full h-full bg-gradient-to-br ${config.gradient} flex flex-col justify-between p-3 relative overflow-hidden transition-all duration-300`}>
          {/* Futuristic blueprint matrix lines background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)`,
            backgroundSize: `16px 16px, 8px 8px, 8px 8px`
          }}></div>

          {/* Glowing particle circles in background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/5 blur-xl pointer-events-none"></div>

          {/* Top visual metrics banner */}
          <div className="flex justify-between items-center z-10">
            <span className="text-[8px] bg-white/10 text-white border border-white/15 px-1.5 py-0.5 rounded font-mono uppercase tracking-widest font-bold">
              {config.badge}
            </span>
            <div className="flex items-center gap-1 text-[8px] font-mono text-white/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>RENDER_AI</span>
            </div>
          </div>

          {/* Main Visual Centerpiece */}
          <div className="flex flex-col items-center justify-center my-auto z-10 space-y-1 py-1">
            <div className="p-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg hover:scale-115 transition-transform duration-300 flex items-center justify-center">
              <IconComponent className={`w-7 h-7 ${config.color} filter drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]`} />
            </div>
            <div className="text-center px-1">
              <span className="text-[9px] font-mono tracking-wider text-white font-extrabold block uppercase truncate max-w-full">
                {config.label}
              </span>
              <span className="text-[7px] text-white/50 block font-mono uppercase truncate">
                {config.specs}
              </span>
            </div>
          </div>

          {/* Bottom technical specifications ribbon */}
          <div className="border-t border-white/10 pt-1 z-10 flex justify-between items-center text-[7px] font-mono text-white/40">
            <span>STOCK: {product.stock > 10 ? 'OK' : 'BAJO'} ({product.stock})</span>
            <span>SHIPPING: {product.shippingDays === 1 ? '24H' : `${product.shippingDays}D`}</span>
          </div>
        </div>
      )}

      {/* 3. Floating Interactive Toggle Button */}
      <button
        onClick={handleToggleMode}
        type="button"
        className="absolute bottom-2 right-2 bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-md border border-white/10 py-0.5 px-1.5 rounded text-[8px] font-bold tracking-wide flex items-center gap-1 transition-all shadow-md z-20 cursor-pointer"
        title="Ver Foto Real o Render Técnico"
      >
        <Eye className="w-3 h-3" />
        <span>{showBlueprint ? 'Foto' : 'Esquema'}</span>
      </button>

      {/* Brand logo corner badge */}
      <div className="absolute top-2 left-2 bg-slate-950/60 backdrop-blur-md px-1.5 py-0.5 rounded border border-white/10 text-[7px] font-bold text-white uppercase tracking-wider z-10 pointer-events-none">
        {product.brand}
      </div>
    </div>
  );
}
