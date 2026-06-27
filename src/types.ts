export type Category = 'tecnologia' | 'moda' | 'hogar';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: Category;
  subCategory: string;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  specs: string[];
  whyChooseThis: string; // Generative AI explanation
  stock: number;
  shippingDays: number;
  sizeOrModel?: string[];
  features: {
    [key: string]: string;
  };
}

export type MessageSender = 'user' | 'aura' | 'system';

export interface Message {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: Date;
  isVoiceSimulated?: boolean;
  detectedEmotion?: string;
  recommendedProductIds?: string[];
}

export interface PresetScenario {
  id: string;
  title: string;
  icon: string;
  category: Category;
  initialQuery: string;
  userPrompt: string;
  emotion: 'Neutral' | 'Entusiasmado' | 'Indeciso' | 'Apurado';
  auraResponse: string;
  targetProductIds: string[];
  explanation: string; // Connection to slides
}

export interface BusinessKPIs {
  conversionBoost: number;
  bounceReduction: number;
  averageTicketBoost: string;
  supportReduction: number;
}
