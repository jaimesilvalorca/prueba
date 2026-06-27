import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PresenterGuide from './components/PresenterGuide';
import ChatPanel from './components/ChatPanel';
import ProductPanel from './components/ProductPanel';
import { mockProducts, presetScenarios, getAuraGenericResponse } from './mockData';
import { Message, Product, Category, BusinessKPIs } from './types';
import { ShoppingBag, CreditCard, CheckCircle, HelpCircle, X, ShieldCheck, ExternalLink, RefreshCw } from 'lucide-react';

export default function App() {
  // Chat state
  const [messages, setMessages] = useState<Message[]>([]);
  const [detectedEmotion, setDetectedEmotion] = useState<'Neutral' | 'Entusiasmado' | 'Indeciso' | 'Apurado'>('Neutral');
  const [activeScenarioId, setActiveScenarioId] = useState<string>('');
  
  // Audio state
  const [isVoiceEnabled, setIsVoiceEnabled] = useState<boolean>(false);

  // Cart state
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutSuccessOpen, setIsCheckoutSuccessOpen] = useState<boolean>(false);
  const [cartImageErrors, setCartImageErrors] = useState<Record<string, boolean>>({});

  // Flow step state (Slide 11 Roadmap: 1 to 8)
  const [flowStep, setFlowStep] = useState<number>(1);

  // Category filter state
  const [activeCategory, setActiveCategory] = useState<Category | 'todos'>('todos');

  // Business KPIs state (Slide 15)
  const [kpis, setKpis] = useState<BusinessKPIs>({
    conversionBoost: 35,
    bounceReduction: 28,
    averageTicketBoost: '3.0x',
    supportReduction: 40
  });

  // Human fallback state (Slide 11 Step 8)
  const [isHumanFallbackActive, setIsHumanFallbackActive] = useState<boolean>(false);

  // Initial welcome message from Aura
  useEffect(() => {
    // Reset state
    setMessages([
      {
        id: 'aura-welcome',
        sender: 'aura',
        text: '¡Hola! Bienvenido a Falabella.com. Soy Aura AI, tu asesora personal de compras con inteligencia artificial empática.\n\nEstoy aquí para guiarte en tu búsqueda perfecta de moda, tecnología u hogar. Cuéntame: ¿Qué buscas regalar o comprar hoy? ¿Tienes algún presupuesto o urgencia?',
        timestamp: new Date()
      }
    ]);
  }, []);

  // Update business KPIs based on interaction and cart state
  useEffect(() => {
    let baseConversion = 35;
    let baseBounce = 28;
    let baseTicket = '3.0x';
    let baseSupport = 40;

    // Add extra stats to show interactivity
    if (cart.length > 0) {
      baseConversion += 4; // Adding products improves conversions
      baseBounce += 5;     // Bounce rate reduces further with user commitment
    }

    if (detectedEmotion !== 'Neutral') {
      baseSupport += 3;    // Empathetic detection reduces support loads
    }

    setKpis({
      conversionBoost: baseConversion,
      bounceReduction: baseBounce,
      averageTicketBoost: baseTicket,
      supportReduction: baseSupport
    });
  }, [cart, detectedEmotion]);

  // Handle Voice Mode toggling
  const handleToggleVoice = () => {
    setIsVoiceEnabled(!isVoiceEnabled);
  };

  // Helper to handle speech synthesis for scenarios if voice mode is on
  const speakIfEnabled = (text: string) => {
    if (isVoiceEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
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
      window.speechSynthesis.speak(utterance);
    }
  };

  // 1. SELECT DEMO SCENARIO (Triggered from sidebar presentation helper)
  const handleSelectScenario = (id: string) => {
    const scenario = presetScenarios.find((s) => s.id === id);
    if (!scenario) return;

    setActiveScenarioId(id);
    setIsHumanFallbackActive(false);
    setActiveCategory(scenario.category);

    // Sequence of mock interaction aligning with Slide 11 Flow:
    
    // Step 2: Aura starts prompt (Aura asks)
    setFlowStep(2);

    // Step 3: User enters language natural
    const userMsgId = `user-msg-${Date.now()}`;
    const newMessages: Message[] = [
      {
        id: userMsgId,
        sender: 'user',
        text: scenario.userPrompt,
        timestamp: new Date()
      }
    ];
    setMessages(newMessages);
    setFlowStep(3); // User typing input

    // Step 4: AI Interpretation & Catalog queries
    setTimeout(() => {
      setDetectedEmotion(scenario.emotion);
      setFlowStep(4); // AI Interpretation (emotion detected)
    }, 1000);

    // Step 5: Catalog Querying
    setTimeout(() => {
      setFlowStep(5); // Catalog querying in 500,000 SKUs
    }, 1800);

    // Step 6: Aura recommendations deck loaded (3 products)
    setTimeout(() => {
      const auraMsgId = `aura-msg-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: auraMsgId,
          sender: 'aura',
          text: scenario.auraResponse,
          timestamp: new Date(),
          detectedEmotion: scenario.emotion,
          recommendedProductIds: scenario.targetProductIds
        }
      ]);
      setFlowStep(6); // Step 6 Recommendations Loaded
      speakIfEnabled(scenario.auraResponse);
    }, 2800);
  };

  // 2. SEND CUSTOM CUSTOMER QUERY (Written in text box)
  const handleSendMessage = (text: string) => {
    // Prevent actions in human fallback
    if (isHumanFallbackActive) return;

    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        sender: 'user',
        text,
        timestamp: new Date()
      }
    ]);
    
    // Slide 11 Step 3 (Natural Language Input)
    setFlowStep(3);

    // Trigger AI response sequence
    setTimeout(() => {
      // Step 4 & 5 (Interpretation & Catalog lookup)
      setFlowStep(4);

      // Simple keyword emotion detector to show empathy (Slide 10)
      let emotion: 'Neutral' | 'Entusiasmado' | 'Indeciso' | 'Apurado' = 'Neutral';
      const lowerText = text.toLowerCase();
      if (lowerText.includes('rápido') || lowerText.includes('urgente') || lowerText.includes('apurado') || lowerText.includes('mañana')) {
        emotion = 'Apurado';
      } else if (lowerText.includes('no sé') || lowerText.includes('duda') || lowerText.includes('indeciso') || lowerText.includes('comparar') || lowerText.includes('diferencia')) {
        emotion = 'Indeciso';
      } else if (lowerText.includes('feliz') || lowerText.includes('regalar') || lowerText.includes('increíble') || lowerText.includes('celebrar') || lowerText.includes('mamá') || lowerText.includes('papá')) {
        emotion = 'Entusiasmado';
      }

      setDetectedEmotion(emotion);
    }, 800);

    setTimeout(() => {
      setFlowStep(5);
    }, 1400);

    setTimeout(() => {
      // Step 6 (Recomendaciones de Tres opciones)
      const { text: auraResponseText, recommendedIds } = getAuraGenericResponse(text, detectedEmotion);
      const auraMsgId = `aura-${Date.now()}`;
      
      setMessages((prev) => [
        ...prev,
        {
          id: auraMsgId,
          sender: 'aura',
          text: auraResponseText,
          timestamp: new Date(),
          detectedEmotion: detectedEmotion,
          recommendedProductIds: recommendedIds
        }
      ]);
      
      setFlowStep(6);
      speakIfEnabled(auraResponseText);
    }, 2200);
  };

  // 3. ADD TO CART ACTION
  const handleAddToCart = (product: Product) => {
    const isAlreadyInCart = cart.some((p) => p.id === product.id);

    if (isAlreadyInCart) {
      // Remove
      setCart((prev) => prev.filter((p) => p.id !== product.id));
    } else {
      // Add
      setCart((prev) => [...prev, product]);
      // Advance Flow to Step 8 (Añadir al carro)
      setFlowStep(8);
    }
  };

  // 4. TRIGGER HUMAN FALLBACK (Slide 11 Step 8 / Human Fallback)
  const handleHumanFallback = () => {
    setIsHumanFallbackActive(!isHumanFallbackActive);
    if (!isHumanFallbackActive) {
      setFlowStep(8); // Ensure it triggers step 8
      
      // Stop voice reading if active
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      // Append system logging message to show seamless handoff
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          sender: 'system',
          text: 'Canal de atención transferido automáticamente al CRM de Ejecutivos VIP (Derivación Humana de contingencia)',
          timestamp: new Date()
        }
      ]);
    }
  };

  // 5. RESET CHAT STATE
  const handleResetChat = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setMessages([
      {
        id: 'aura-welcome',
        sender: 'aura',
        text: '¡Hola! Bienvenido a Falabella.com. Soy Aura AI, tu asesora personal de compras con inteligencia artificial empática.\n\nEstoy aquí para guiarte en tu búsqueda perfecta de moda, tecnología u hogar. Cuéntame: ¿Qué buscas regalar o comprar hoy? ¿Tienes algún presupuesto o urgencia?',
        timestamp: new Date()
      }
    ]);
    setDetectedEmotion('Neutral');
    setActiveScenarioId('');
    setIsHumanFallbackActive(false);
    setCart([]);
    setFlowStep(1);
    setActiveCategory('todos');
  };

  // Get active recommended IDs from last message to render deck
  const getActiveRecommendedIds = () => {
    const auraMessagesWithRecs = messages.filter((m) => m.sender === 'aura' && m.recommendedProductIds && m.recommendedProductIds.length > 0);
    if (auraMessagesWithRecs.length === 0) return [];
    const lastAuraMsg = auraMessagesWithRecs[auraMessagesWithRecs.length - 1];
    return lastAuraMsg.recommendedProductIds || [];
  };

  const recommendedIds = getActiveRecommendedIds();

  // Cart total math
  const cartTotal = cart.reduce((acc, p) => acc + p.price, 0);

  const formatCLP = (value: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans" id="aura-application-root">
      {/* 1. Header with corporate branding */}
      <Header
        currentEmotion={detectedEmotion}
        isVoiceEnabled={isVoiceEnabled}
        onToggleVoice={handleToggleVoice}
        activeScenarioName={presetScenarios.find((s) => s.id === activeScenarioId)?.title}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Main Dual Panel Content (Slide 12) */}
      <div className="flex-1 flex flex-col lg:flex-row items-stretch overflow-hidden relative">
        
        {/* Left Side: Conversational Panel (400px fixed layout) */}
        <div className="w-full lg:w-[400px] shrink-0 flex flex-col border-r border-slate-200">
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            isVoiceEnabled={isVoiceEnabled}
            onSelectScenario={handleSelectScenario}
            scenarios={presetScenarios}
            activeScenarioId={activeScenarioId}
            detectedEmotion={detectedEmotion}
            onEmotionChange={(em) => {
              setDetectedEmotion(em);
              setFlowStep(4); // Trigger Step 4 on direct change too
            }}
            isHumanFallbackActive={isHumanFallbackActive}
            onResetChat={handleResetChat}
            onHumanFallback={handleHumanFallback}
          />
        </div>

        {/* Right Side: Product Recommendations & Catalogue (Slide 12) */}
        <div className="flex-1 min-w-0">
          <ProductPanel
            allProducts={mockProducts}
            recommendedProductIds={recommendedIds}
            activeCategory={activeCategory}
            onCategoryChange={(cat) => {
              setActiveCategory(cat);
              setFlowStep(7); // Advancing flow to Step 7 (Ajuste Fino / Filtros)
            }}
            onAddToCart={handleAddToCart}
            addedProductIds={cart.map((p) => p.id)}
            detectedEmotion={detectedEmotion}
          />
        </div>
      </div>

      {/* 3. SHOPPING CART DRAWER MODAL */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs flex items-center justify-end z-50 animate-fade-in" id="cart-drawer-backdrop">
          <div className="bg-white h-full w-full max-w-md flex flex-col shadow-2xl animate-slide-in p-0">
            {/* Drawer Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#aee036]" />
                <h3 className="font-bold text-sm tracking-wide">Tu Carro de Compra - Falabella.com</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                id="cart-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body - Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-700">Tu carro está vacío</h4>
                    <p className="text-[11px] text-slate-400 mt-1">Navega por las recomendaciones o pídele consejos a Aura AI.</p>
                  </div>
                </div>
              ) : (
                cart.map((product) => (
                  <div key={product.id} className="flex gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/60 items-center">
                    {!cartImageErrors[product.id] ? (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        onError={() => setCartImageErrors(prev => ({ ...prev, [product.id]: true }))}
                        className="w-14 h-14 object-cover rounded-lg shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center text-[10px] font-mono text-white/70 font-bold uppercase shrink-0">
                        {product.brand.substring(0, 2)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-slate-800 truncate">{product.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{product.brand}</p>
                      <span className="text-xs font-extrabold text-[#73A300] block mt-1">{formatCLP(product.price)}</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="text-slate-400 hover:text-red-500 p-1.5 rounded transition-colors cursor-pointer"
                      title="Eliminar"
                      id={`cart-remove-${product.id}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer - Totals & Simulated Checkout */}
            {cart.length > 0 && (
              <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Subtotal:</span>
                    <span>{formatCLP(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Despacho express:</span>
                    <span className="text-emerald-600 font-semibold">Gratis</span>
                  </div>
                  <div className="h-[1px] bg-slate-200 my-2"></div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900">
                    <span>Total estimado:</span>
                    <span>{formatCLP(cartTotal)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutSuccessOpen(true);
                  }}
                  className="w-full bg-[#73A300] hover:bg-[#60A300] text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md shadow-lime-700/10"
                  id="checkout-trigger-btn"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Proceder al Pago Seguro</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. CHECKOUT SUCCESS DIALOG MODAL (Slide 15 - Business metrics validated!) */}
      {isCheckoutSuccessOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="checkout-modal-backdrop">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 overflow-hidden shadow-2xl border border-slate-100 text-center space-y-4">
            
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce-subtle">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-slate-900">¡Compra Simulada con Éxito!</h3>
              <p className="text-xs text-slate-500">La integración del flujo conversacional de Aura AI ha completado la orden.</p>
            </div>

            {/* Simple text-based order summary */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center space-y-1">
              <p className="text-xs text-slate-700 font-semibold">Resumen de Transacción</p>
              <p className="text-[11px] text-slate-500">
                La orden de compra ha sido procesada de manera segura bajo la propuesta de experiencia 1:1 de **Aura AI**.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-slate-400 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Transacción simulada bajo principios Privacy by Design</span>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setIsCheckoutSuccessOpen(false);
                  handleResetChat();
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl text-xs cursor-pointer transition-colors"
                id="checkout-close-btn"
              >
                Volver a Iniciar Simulación
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
