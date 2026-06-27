import React, { useState } from 'react';
import { Star, Truck, ShoppingCart, Check, Info, ArrowUpDown, Filter, ChevronRight, X, Sparkles, Building2, Plus, Heart } from 'lucide-react';
import { Product, Category } from '../types';
import ProductImage from './ProductImage';

interface ProductPanelProps {
  allProducts: Product[];
  recommendedProductIds: string[];
  activeCategory: Category | 'todos';
  onCategoryChange: (category: Category | 'todos') => void;
  onAddToCart: (product: Product) => void;
  addedProductIds: string[];
  detectedEmotion: string;
}

export default function ProductPanel({
  allProducts,
  recommendedProductIds,
  onAddToCart,
  addedProductIds
}: ProductPanelProps) {
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);

  // Separate Recommended products from general catalog (Slide 11, Step 6)
  const recommendedProducts = allProducts.filter((product) =>
    recommendedProductIds.includes(product.id)
  );

  const formatCLP = (value: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Determine dynamic title & subtitle to perfectly mimic Image 2 and support different scenarios
  const getDynamicRecTitle = () => {
    if (recommendedProducts.length === 0) return "Sugerencias para ti";
    if (recommendedProducts.some(p => p.id.includes('moda'))) {
      return "Accesorios sugeridos";
    }
    if (recommendedProducts.some(p => p.id.includes('tech'))) {
      return "Tecnología sugerida";
    }
    if (recommendedProducts.some(p => p.id.includes('hogar'))) {
      return "Equipamiento sugerido";
    }
    return "Sugerencias para ti";
  };

  const getDynamicRecSubtitle = () => {
    if (recommendedProducts.length === 0) return "Recomendaciones personalizadas basadas en tu chat";
    if (recommendedProducts.some(p => p.id.includes('moda-parka-columbia'))) {
      return "Combinan con tonos verdes y azulados (3 resultados)";
    }
    if (recommendedProducts.some(p => p.id.includes('tech-watch-apple'))) {
      return "Selección premium de alta gama para regalo (3 resultados)";
    }
    if (recommendedProducts.some(p => p.id.includes('hogar-cafetera-delonghi'))) {
      return "Cafeteras automáticas de uso sencillo (3 resultados)";
    }
    return `Recomendaciones personalizadas basadas en tu chat (${recommendedProducts.length} resultados)`;
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto p-6 md:p-8 custom-scrollbar" id="product-panel-container">
      
      {/* 1. SECCIÓN DE RECOMENDACIONES DE AURA (Slide 11, Paso 6: Tres opciones comparadas) */}
      <div className="mb-8" id="section-aura-recommendations">
        <div className="flex items-center justify-between gap-2 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800" id="results-title">
              {getDynamicRecTitle()}
            </h1>
            <p className="text-sm text-gray-500 mt-1" id="results-subtitle">
              {getDynamicRecSubtitle()}
            </p>
          </div>
          
          <button className="px-4 py-2 text-sm font-medium bg-white border rounded-lg shadow-sm hover:bg-gray-50 text-gray-700 flex items-center gap-2 cursor-pointer transition-colors">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Filtros</span>
          </button>
        </div>

        {recommendedProducts.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 p-12 rounded-2xl text-center space-y-3">
            <Sparkles className="text-[#73A300] w-10 h-10 mx-auto animate-pulse" />
            <h4 className="text-sm font-bold text-slate-700">Aura está esperando tu consulta...</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              Escribe en el chat de la izquierda lo que buscas o selecciona uno de los temas rápidos para generar tus recomendaciones inmediatas.
            </p>
          </div>
        ) : (
          /* Specialized 3-Product Comparative Layout (Slide 11, Step 6) */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="product-grid">
            {recommendedProducts.map((product, idx) => {
              const isAdded = addedProductIds.includes(product.id);
              const matchScores = ['95% Match', '92% Match', '88% Match', '90% Match'];
              const currentMatchScore = matchScores[idx % matchScores.length];

              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col relative"
                >
                  {/* Image & Match Score Overlay (Exactly as HTML mockup) */}
                  <div className="relative h-64 bg-gray-50 overflow-hidden shrink-0">
                    <ProductImage product={product} aspectRatioClass="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    
                    {/* Overlapping top-left match badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded text-gray-700 shadow-sm z-10">
                      {currentMatchScore}
                    </div>

                    {/* Favorite Heart Button */}
                    <button className="absolute top-3 right-3 text-gray-400 hover:text-red-500 bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer z-10">
                      <Heart className="w-4 h-4 fill-transparent hover:fill-red-500" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Brand name */}
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{product.brand}</p>
                      
                      {/* Product Name */}
                      <h3 className="font-medium text-gray-800 mb-2 truncate leading-snug">{product.name}</h3>

                      {/* Rating stars */}
                      <div className="flex items-center gap-0.5 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const ratingVal = product.rating;
                          const isFull = ratingVal >= i + 1;
                          const isHalf = !isFull && ratingVal >= i + 0.5;
                          return (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${
                                isFull 
                                  ? 'fill-yellow-400 stroke-yellow-400 text-yellow-400' 
                                  : isHalf 
                                    ? 'fill-yellow-400/50 stroke-yellow-400 text-yellow-400' 
                                    : 'text-gray-300'
                              }`} 
                            />
                          );
                        })}
                        <span className="text-xs text-gray-500 ml-1">({product.reviewsCount})</span>
                      </div>

                      {/* Why Choose This (Generative AI description - Slide 11) - Styled in a clean subtle badge */}
                      <div className="bg-lime-50/40 border border-lime-100/40 p-2.5 rounded-xl mb-3 text-[10px] leading-relaxed text-slate-600">
                        <span className="text-[9px] font-bold text-[#73A300] uppercase tracking-wider block mb-0.5">
                          🤖 Selección Aura AI:
                        </span>
                        <p className="italic">"{product.whyChooseThis}"</p>
                      </div>

                      {/* Shipping info */}
                      <div className="flex items-center gap-1.5 text-[9px] text-slate-500 mb-3 bg-slate-50 px-2 py-1 rounded-lg">
                        <Truck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Despacho en: <strong>{product.shippingDays === 1 ? '24 horas' : `${product.shippingDays} días`}</strong></span>
                      </div>
                    </div>

                    {/* Bottom Row: Price and Actions (Exactly as HTML mockup) */}
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-1">
                      <div>
                        {product.originalPrice && (
                          <div className="text-xs text-gray-400 line-through mb-0.5">{formatCLP(product.originalPrice)}</div>
                        )}
                        <div className={`text-lg font-bold ${product.originalPrice ? 'text-red-600' : 'text-gray-900'}`}>
                          {formatCLP(product.price)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedProductDetails(product)}
                          className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-lg text-[9px] font-bold px-2 py-1.5 transition-colors cursor-pointer"
                          title="Ficha técnica"
                        >
                          Ficha
                        </button>

                        <button
                          onClick={() => onAddToCart(product)}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md shrink-0 ${
                            isAdded
                              ? 'bg-emerald-400 text-white'
                              : 'bg-[#BED000] text-gray-900 hover:scale-105 transition-transform'
                          }`}
                          id={`add-btn-${product.id}`}
                          title={isAdded ? "Quitar del carrito" : "Agregar al carrito"}
                        >
                          {isAdded ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            <Plus className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. PRODUCT DETAIL DRAWER / POPUP MODAL */}
      {selectedProductDetails && (
        <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col animate-scale-in">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{selectedProductDetails.brand}</span>
                <h3 className="text-sm font-bold text-slate-900">{selectedProductDetails.name}</h3>
              </div>
              <button 
                onClick={() => setSelectedProductDetails(null)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                id="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content body */}
            <div className="p-5 overflow-y-auto custom-scrollbar space-y-4">
              <div className="w-full aspect-video rounded-2xl overflow-hidden relative">
                <ProductImage product={selectedProductDetails} aspectRatioClass="aspect-video" />
              </div>

              {/* Specs Grid */}
              <div>
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Info className="w-4 h-4 text-[#73A300]" /> Especificaciones de Catálogo
                </h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {Object.entries(selectedProductDetails.features).map(([key, val]) => (
                    <div key={key}>
                      <span className="font-semibold text-slate-400 block">{key}:</span>
                      <span className="text-slate-800 font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bullet Highlights */}
              <div>
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">Características Destacadas</h4>
                <ul className="space-y-1">
                  {selectedProductDetails.specs.map((spec, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed">
                      <span className="text-emerald-500 mt-1 font-bold">✓</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer with checkout option */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-lg font-extrabold text-slate-950">{formatCLP(selectedProductDetails.price)}</span>
              <button
                onClick={() => {
                  onAddToCart(selectedProductDetails);
                  setSelectedProductDetails(null);
                }}
                className="bg-[#73A300] hover:bg-[#60A300] text-white font-bold py-2 px-5 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                id="modal-add-cart-btn"
              >
                <ShoppingCart className="w-4 h-4" />
                {addedProductIds.includes(selectedProductDetails.id) ? 'Remover del Carro' : 'Agregar al Carro'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
