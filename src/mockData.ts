import { Product, PresetScenario } from './types';

export const mockProducts: Product[] = [
  // --- TECNOLOGÍA ---
  {
    id: 'tech-tv-samsung',
    name: 'Smart TV 50" UHD 4K',
    brand: 'Samsung',
    price: 289990,
    originalPrice: 359990,
    category: 'tecnologia',
    subCategory: 'Televisores',
    rating: 4.6,
    reviewsCount: 142,
    imageUrl: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500&auto=format&fit=crop&q=80',
    specs: ['Resolución 4K UHD', 'Crystal Processor 4K', 'Smart TV Tizen OS', 'Compatible con Alexa/Google'],
    whyChooseThis: 'Ideal para espacios medianos (sala o dormitorio). Gran relación precio-calidad con escalado de imagen a 4K de alto rendimiento.',
    stock: 12,
    shippingDays: 1,
    sizeOrModel: ['50 Pulgadas', '55 Pulgadas', '65 Pulgadas'],
    features: {
      'Pantalla': 'LED 50"',
      'Sonido': 'Dolby Digital Plus (20W)',
      'Conectividad': '3x HDMI, 2x USB, WiFi, Bluetooth',
      'Eficiencia': 'Clase A'
    }
  },
  {
    id: 'tech-tv-lg',
    name: 'Smart TV OLED 55" C3 4K',
    brand: 'LG',
    price: 749990,
    originalPrice: 999990,
    category: 'tecnologia',
    subCategory: 'Televisores',
    rating: 4.9,
    reviewsCount: 88,
    imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205039475fe?w=500&auto=format&fit=crop&q=80',
    specs: ['Pantalla OLED evo', 'Procesador α9 Gen6 AI', 'Dolby Vision & Atmos', 'Ideal para Consolas (120Hz)'],
    whyChooseThis: 'La mejor calidad de imagen absoluta con negros perfectos y contraste infinito. Ideal para cinéfilos y gamers exigentes.',
    stock: 5,
    shippingDays: 2,
    sizeOrModel: ['55 Pulgadas', '65 Pulgadas'],
    features: {
      'Pantalla': 'OLED 55"',
      'Refresco': '120 Hz',
      'Sonido': '9.1.2 Canales Virtuales (40W)',
      'Conectividad': '4x HDMI 2.1, 3x USB, WiFi, AirPlay 2'
    }
  },
  {
    id: 'tech-tv-xiaomi',
    name: 'Xiaomi Smart TV 43" A Pro',
    brand: 'Xiaomi',
    price: 199990,
    originalPrice: 249990,
    category: 'tecnologia',
    subCategory: 'Televisores',
    rating: 4.4,
    reviewsCount: 215,
    imageUrl: 'https://images.unsplash.com/photo-1461151304267-386898c2555d?w=500&auto=format&fit=crop&q=80',
    specs: ['Google TV integrado', 'Pantalla 4K sin bisel', 'Asistente de Google por voz', 'Audio Dolby'],
    whyChooseThis: 'La opción más económica para acceder a resolución 4K y control por voz inteligente en salas pequeñas o dormitorios infantiles.',
    stock: 25,
    shippingDays: 1,
    sizeOrModel: ['43 Pulgadas', '50 Pulgadas'],
    features: {
      'Pantalla': 'LED 43"',
      'Sistema': 'Google TV (Netflix, Disney+, YouTube)',
      'Conectividad': '3x HDMI, 2x USB, Bluetooth 5.0',
      'Asistente': 'Google Assistant incorporado'
    }
  },
  {
    id: 'tech-audifonos-sony',
    name: 'Audífonos Noise Cancelling WH-1000XM5',
    brand: 'Sony',
    price: 299990,
    originalPrice: 349990,
    category: 'tecnologia',
    subCategory: 'Audio',
    rating: 4.8,
    reviewsCount: 312,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    specs: ['Cancelación activa líder', 'Batería de hasta 30 horas', 'Micrófonos beamforming', 'Audio Hi-Res'],
    whyChooseThis: 'Cancelación de ruido inigualable y comodidad superior. Ideal para viajes, estudio o trabajo concentrado en oficinas ruidosas.',
    stock: 14,
    shippingDays: 1,
    sizeOrModel: ['Negro', 'Plata', 'Azul'],
    features: {
      'Autonomía': 'Hasta 30 horas (38h con ANC off)',
      'Carga': 'Carga rápida USB-C (3 min = 3 horas)',
      'Controles': 'Táctiles en copa derecha',
      'Peso': '250 gramos'
    }
  },
  {
    id: 'tech-watch-apple',
    name: 'Apple Watch Series 9 GPS',
    brand: 'Apple',
    price: 369990,
    originalPrice: 429990,
    category: 'tecnologia',
    subCategory: 'Smartwatches',
    rating: 4.8,
    reviewsCount: 95,
    imageUrl: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=80',
    specs: ['Chip S9 SiP ultrarrápido', 'Pantalla Retina de 2000 nits', 'Gesto de doble toque', 'Monitoreo de salud cardíaca y oxígeno'],
    whyChooseThis: 'El compañero de salud definitivo con integraciones fluidas si ya eres usuario de iPhone. Nueva pantalla hiperbrillante para exteriores.',
    stock: 8,
    shippingDays: 1,
    sizeOrModel: ['41mm', '45mm'],
    features: {
      'Pantalla': 'Retina siempre activa',
      'Resistencia': 'IP6X al polvo y apto para nadar (50m)',
      'Sensores': 'Temperatura, ECG, SpO2, sensor óptico de frecuencia cardíaca',
      'Batería': '18 horas de uso normal'
    }
  },

  // --- MODA & OUTDOORS ---
  {
    id: 'moda-parka-columbia',
    name: 'Parka Térmica Impermeable Labyrinth Loop',
    brand: 'Columbia',
    price: 139990,
    originalPrice: 179990,
    category: 'moda',
    subCategory: 'Hombre',
    rating: 4.7,
    reviewsCount: 76,
    imageUrl: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?w=500&auto=format&fit=crop&q=80',
    specs: ['Omni-Heat™ Infinity reflectante', 'Aislamiento sintético reciclado', 'Tejido resistente al agua', 'Bolsillos con cierre'],
    whyChooseThis: 'Soporta temperaturas extremas gracias a su tecnología reflectante dorada. Perfecta para trekking invernal en el sur de Chile o la cordillera.',
    stock: 9,
    shippingDays: 2,
    sizeOrModel: ['S', 'M', 'L', 'XL'],
    features: {
      'Tecnología': 'Omni-Heat™ Infinity',
      'Corte': 'Moderno clásico / Regular',
      'Material': '100% Poliéster reciclado',
      'Ideal para': 'Trekking, senderismo, viajes con frío extremo'
    }
  },
  {
    id: 'moda-zapatillas-salomon',
    name: 'Zapatillas de Trail Speedcross 6 Gore-Tex',
    brand: 'Salomon',
    price: 119990,
    originalPrice: 149990,
    category: 'moda',
    subCategory: 'Deportes',
    rating: 4.8,
    reviewsCount: 119,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80',
    specs: ['Membrana Gore-Tex impermeable', 'Suela Mud Contagrip® para agarre', 'Sistema Quicklace™ de amarre rápido', 'Amortiguación EnergyCell™+'],
    whyChooseThis: 'La zapatilla de trail más vendida en Chile por su tracción inigualable en barro, piedras sueltas y nieve. Mantiene tus pies secos pase lo que pase.',
    stock: 15,
    shippingDays: 1,
    sizeOrModel: ['39', '40', '41', '42', '43'],
    features: {
      'Impermeabilidad': 'Gore-Tex total',
      'Drop': '10 mm',
      'Peso': '298 gramos',
      'Terreno': 'Mixto, embarrado, técnico'
    }
  },
  {
    id: 'moda-mochila-doite',
    name: 'Mochila de Trekking Ergonómica 65L',
    brand: 'Doite',
    price: 89990,
    originalPrice: 119990,
    category: 'moda',
    subCategory: 'Outdoors',
    rating: 4.5,
    reviewsCount: 54,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80',
    specs: ['Espaldar regulable con ventilación', 'Cubremochila impermeable incluido', 'Acceso frontal y compartimento de saco', 'Soportes para piolets/bastones'],
    whyChooseThis: 'Ideal para mochileros y expediciones en la Patagonia. Su sistema de reparto de carga alivia el hombro, previniendo dolores de espalda.',
    stock: 18,
    shippingDays: 2,
    sizeOrModel: ['Negro/Gris', 'Azul/Rojo'],
    features: {
      'Capacidad': '65 Litros',
      'Material': 'Nailon antidesgarro ripstop de alta densidad',
      'Espaldar': 'Tecnología AirFlow Pro',
      'Peso Vacía': '1.8 kg'
    }
  },

  // --- HOGAR ---
  {
    id: 'hogar-cafetera-delonghi',
    name: 'Cafetera Express DeLonghi Dedica EC685',
    brand: 'DeLonghi',
    price: 179990,
    originalPrice: 229990,
    category: 'hogar',
    subCategory: 'Electrohogar',
    rating: 4.7,
    reviewsCount: 212,
    imageUrl: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=500&auto=format&fit=crop&q=80',
    specs: ['15 bar de presión profesional', 'Calentamiento Thermoblock en 40s', 'Espumador de leche ajustable', 'Acabado en acero inoxidable elegante'],
    whyChooseThis: 'El balance perfecto entre café de cafetería y comodidad en casa. Diseño ultradelgado (solo 15 cm de ancho) ideal para cocinas modernas.',
    stock: 11,
    shippingDays: 1,
    sizeOrModel: ['Acero', 'Rojo', 'Negro'],
    features: {
      'Presión': '15 bar',
      'Potencia': '1300 W',
      'Capacidad estanque': '1.1 Litros',
      'Dimensiones': '33.0 x 14.9 x 30.4 cm'
    }
  },
  {
    id: 'hogar-cafetera-nespresso',
    name: 'Cafetera de Cápsulas Nespresso Vertuo Pop',
    brand: 'Nespresso',
    price: 99999,
    originalPrice: 129990,
    category: 'hogar',
    subCategory: 'Electrohogar',
    rating: 4.5,
    reviewsCount: 184,
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80',
    specs: ['Tecnología de extracción Centrifusion™', 'Lectura de código de barras de cápsula', '4 tamaños de taza programables', 'Conectividad Bluetooth & WiFi'],
    whyChooseThis: 'Rapidez absoluta. Ideal si buscas un espresso o café largo perfecto en 30 segundos presionando un solo botón, sin ensuciar nada.',
    stock: 30,
    shippingDays: 1,
    sizeOrModel: ['Amarillo', 'Azul', 'Rojo', 'Negro'],
    features: {
      'Tiempo calentamiento': '30 segundos',
      'Cápsulas': 'Línea Vertuo',
      'Apagado automático': 'Sí (tras 2 minutos)',
      'Material': '35% plástico reciclado'
    }
  },
  {
    id: 'hogar-cafetera-oster',
    name: 'Cafetera Oster Primalatte Touch',
    brand: 'Oster',
    price: 159990,
    originalPrice: 199990,
    category: 'hogar',
    subCategory: 'Electrohogar',
    rating: 4.6,
    reviewsCount: 154,
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=80',
    specs: ['Panel táctil intuitivo', 'Depósito de leche extraíble (600ml)', '19 bar de presión italiana', 'Automática para Espresso, Capuchino y Latte'],
    whyChooseThis: 'La más versátil. Prepara capuchinos y lattes con espuma de leche real de forma 100% automática, ideal para compartir desayunos en familia.',
    stock: 7,
    shippingDays: 1,
    sizeOrModel: ['Único'],
    features: {
      'Presión': '19 bar',
      'Depósito leche': '600 ml (apto para refrigerador)',
      'Compatibilidad': 'Café molido y sobres E.S.E.',
      'Limpieza': 'Ciclo de limpieza automático'
    }
  },
  {
    id: 'hogar-freidora-philips',
    name: 'Airfryer Philips Essential XL',
    brand: 'Philips',
    price: 129990,
    originalPrice: 169990,
    category: 'hogar',
    subCategory: 'Electrohogar',
    rating: 4.8,
    reviewsCount: 384,
    imageUrl: 'https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?w=500&auto=format&fit=crop&q=80',
    specs: ['Tecnología Rapid Air para aire caliente circular', 'Capacidad XL de 6.2 litros (hasta 5 porciones)', 'Pantalla táctil con 7 preajustes', 'Piezas aptas para lavavajillas'],
    whyChooseThis: 'Cocina saludable con hasta un 90% menos de grasa. La marca pionera en freidoras de aire en el mundo con excelente durabilidad.',
    stock: 16,
    shippingDays: 1,
    sizeOrModel: ['XL 6.2L'],
    features: {
      'Capacidad': '6.2 Litros (1.2 kg)',
      'Potencia': '2000 W',
      'Temperatura': '80°C a 200°C',
      'Funciones': 'Freír, hornear, gratinar, asar, recalentar'
    }
  }
];

export const presetScenarios: PresetScenario[] = [
  {
    id: 'sc-papa-gamer',
    title: 'Día del Padre Gamer',
    icon: '🎮',
    category: 'tecnologia',
    initialQuery: 'Regalo Día del Padre gamer, presupuesto $150.000, un poco apurado',
    userPrompt: '¡Hola! Estoy buscando un regalo de alta tecnología para mi papá por el Día del Padre. Es súper tecnológico, le gustan las consolas y los gadgets. Mi presupuesto máximo es de $350.000 CLP. ¿Qué opciones tienes que me puedas recomendar que lleguen rápido? Estoy un poco apurado con la fecha.',
    emotion: 'Apurado',
    targetProductIds: ['tech-watch-apple', 'tech-audifonos-sony', 'tech-tv-xiaomi'],
    auraResponse: '¡Hola! Qué gran detalle estás planeando. Comprendo perfectamente tu urgencia con los tiempos de entrega. No te preocupes, busqué en nuestro catálogo de Falabella.com productos tecnológicos premium con despacho en 24 horas y dentro de tu presupuesto de $350.000 CLP.\n\nHe seleccionado tres opciones con propósitos distintos pero altamente valoradas:\n\n1. ⌚ **Apple Watch Series 9 GPS ($369.990 - en oferta hoy, ajustándose a tu rango)**: El gadget de salud e interacción definitiva si tiene iPhone. Con entrega mañana mismo.\n2. 🎧 **Audífonos Sony WH-1000XM5 ($299.990)**: Líderes absolutos en cancelación de ruido para que juegue o escuche música de forma inmersiva sin ruidos molestos. Despacho inmediato.\n3. 🖥️ **Xiaomi Smart TV 43" 4K A Pro ($199.990)**: Si quiere una pantalla dedicada de excelente calidad para su espacio de juegos o dormitorio a un precio espectacular.\n\n¿Cuál de estas alternativas crees que va más con su estilo? Si deseas, podemos revisar la compatibilidad de los audífonos con sus consolas.',
    explanation: 'Muestra cómo Aura AI aborda el "Apurado" adaptándose al límite de presupuesto y ofreciendo despacho de 24 horas con tres productos claros y explicados, mitigando la "Parálisis del comprador" (Slide 3 y Slide 11).'
  },
  {
    id: 'sc-viaje-patagonia',
    title: 'Aventura en la Patagonia',
    icon: '🏔️',
    category: 'moda',
    initialQuery: 'Ropa abrigada e impermeable para Torres del Paine, indeciso entre marcas',
    userPrompt: 'Hola Aura, viajo el próximo mes a las Torres del Paine en la Patagonia y estoy asustado por el clima extremo. Necesito ropa técnica que sea realmente impermeable y abrigada. Estoy indeciso entre varias chaquetas y marcas del catálogo, y no sé cuál me conviene más. ¿Me podrías guiar?',
    emotion: 'Indeciso',
    targetProductIds: ['moda-parka-columbia', 'moda-zapatillas-salomon', 'moda-mochila-doite'],
    auraResponse: '¡Hola! Qué increíble aventura te espera en las Torres del Paine. Es muy normal sentir dudas ante el clima cambiante de la Patagonia (donde puedes vivir las cuatro estaciones en un solo día). Para viajar seguro y disfrutar, lo ideal es vestirse por capas utilizando prendas técnicas de alta protección.\n\nPara ayudarte a decidir con tranquilidad, he seleccionado las 3 mejores opciones técnicas de Falabella.com con protección certificada:\n\n1. 🧥 **Parka Columbia Labyrinth Loop ($139.990)**: Cuenta con la tecnología dorada Omni-Heat Infinity que retiene el calor corporal sin peso extra. Repele el viento y el agua fría de la Patagonia de forma sobresaliente.\n2. 🥾 **Zapatillas Salomon Speedcross 6 Gore-Tex ($119.990)**: La tracción en senderos mojados e irregulares es vital para evitar accidentes. Con membrana Gore-Tex impermeable para cruzar riachuelos y caminar bajo la lluvia sin mojarte.\n3. 🎒 **Mochila Doite Trekking 65L ($89.990)**: Con espaldar ergonómico y cubremochila impermeable incluido para que todo tu equipaje permanezca seco.\n\nLa parka Columbia es tu capa exterior de calor perfecta, mientras que las zapatillas Salomon cuidarán tus pies en cada kilómetro. ¿Quieres que comparemos el peso de las parkas o las tallas disponibles de zapatillas?',
    explanation: 'Ilustra la empatía conversacional y el "diseño dual" (Slide 12) facilitando la toma de decisiones complejas en vestuario técnico para climas extremos, resolviendo el dolor del usuario indeciso.'
  },
  {
    id: 'sc-cafe-mama',
    title: 'Cafetera de Regalo',
    icon: '☕',
    category: 'hogar',
    initialQuery: 'Cafetera express de regalo fácil de usar, entusiasmado',
    userPrompt: '¡Hola! Estoy súper feliz porque mi mamá cumple 60 años y quiero regalarle una cafetera increíble para su cocina. Ella ama el café de grano, pero no le gustan las cosas muy tecnológicas o complicadas porque se enreda. Tengo un presupuesto holgado, hasta unos $200.000 CLP. ¿Qué me recomiendas que la deje feliz y sea fácil de limpiar?',
    emotion: 'Entusiasmado',
    targetProductIds: ['hogar-cafetera-delonghi', 'hogar-cafetera-oster', 'hogar-cafetera-nespresso'],
    auraResponse: '¡Qué gran celebración! Cumplir 60 años es un hito hermoso y una cafetera de calidad es un regalo fabuloso que disfrutará todos los días. ¡Me contagia tu entusiasmo! \n\nPara que tu mamá disfrute de un café espectacular sin enredarse con botones o limpiezas complejas, seleccioné tres cafeteras con perfiles de uso muy claros y sencillos:\n\n1. ☕ **Oster Primalatte Touch ($159.990)**: Es ideal porque es una cafetera automática. Con un solo botón táctil prepara un Cappuccino o Latte perfecto con espuma de leche real. El depósito de leche se saca y se guarda directo en el refrigerador.\n2. 🇮🇹 **DeLonghi Dedica EC685 ($179.990)**: De acero inoxidable, hermosa y ultradelgada. Es para café express molido tradicional. Es muy duradera y fácil de usar, aunque requiere que ella misma espume la leche manualmente.\n3. 🟢 **Nespresso Vertuo Pop ($99.999)**: La opción más simple del mundo. Inserta una cápsula, presiona un botón y en 30 segundos tiene un café premium sin ensuciar absolutamente nada.\n\nSi le gusta el ritual clásico, la **Oster Primalatte** le dará esa experiencia cremosa y automática increíble. Si prefiere cero complicaciones y limpieza instantánea, la **Nespresso Vertuo** es insuperable. ¿Cuál crees que se vería mejor en su cocina?',
    explanation: 'Evidencia la adaptación de tono (Slide 10) ante un usuario alegre/entusiasmado, categorizando tres opciones específicas (Slide 11) bajo el dolor de "dificultad de uso" en electrodomésticos.'
  }
];

export const getAuraGenericResponse = (query: string, emotion: string = 'Neutral'): { text: string; recommendedIds: string[] } => {
  const lowercase = query.toLowerCase();
  let recommendedIds: string[] = [];
  let text = '';

  if (lowercase.includes('tv') || lowercase.includes('tele') || lowercase.includes('televisor') || lowercase.includes('pantalla')) {
    recommendedIds = ['tech-tv-samsung', 'tech-tv-lg', 'tech-tv-xiaomi'];
    text = `¡Excelente elección! Buscar un televisor puede ser abrumador por la cantidad de siglas (OLED, UHD, QLED, etc.). Para facilitarte la decisión, he filtrado las mejores opciones en Falabella.com:\n\n1. **LG OLED C3 de 55"** ($749.990): Lo mejor del mercado en contraste e ideal para salas oscuras y videojuegos.\n2. **Samsung UHD 4K de 50"** ($289.990): Excelente equilibrio en precio y tamaño para una sala familiar.\n3. **Xiaomi Smart TV de 43"** ($199.990): Compacta, económica y con Google TV de fácil uso.\n\n¿Tienes alguna preferencia de marca o medidas específicas para el mueble?`;
  } else if (lowercase.includes('cafetera') || lowercase.includes('café') || lowercase.includes('espresso')) {
    recommendedIds = ['hogar-cafetera-delonghi', 'hogar-cafetera-oster', 'hogar-cafetera-nespresso'];
    text = `¡Me encanta tu búsqueda! El buen café transforma las mañanas. He seleccionado 3 alternativas de nuestro catálogo de Falabella.com con enfoques diferentes:\n\n1. **Oster Primalatte Touch** ($159.990): Automática para capuchinos cremosos con leche real.\n2. **DeLonghi Dedica** ($179.990): Experiencia express italiana tradicional y diseño estilizado.\n3. **Nespresso Vertuo Pop** ($99.999): Rapidez y limpieza absoluta con cápsulas.\n\n¿Prefieres café molido tradicional o la velocidad de las cápsulas?`;
  } else if (lowercase.includes('chaqueta') || lowercase.includes('abrigo') || lowercase.includes('ropa') || lowercase.includes('parka') || lowercase.includes('trekking') || lowercase.includes('viaje')) {
    recommendedIds = ['moda-parka-columbia', 'moda-zapatillas-salomon', 'moda-mochila-doite'];
    text = `He seleccionado los mejores artículos para Outdoors y viajes activos del catálogo de Falabella.com:\n\n1. **Parka Columbia Labyrinth Loop** ($139.990) con retención de calor Omni-Heat.\n2. **Zapatillas Salomon Speedcross 6 Gore-Tex** ($119.990) impermeables con agarre superior.\n3. **Mochila Doite 65L** ($89.990) ergonómica ideal para viajes largos.\n\n¿Hay algún accesorio adicional o talla que te gustaría validar hoy?`;
  } else if (lowercase.includes('freidora') || lowercase.includes('airfryer') || lowercase.includes('cocina')) {
    recommendedIds = ['hogar-freidora-philips', 'hogar-cafetera-oster'];
    text = `¡Una freidora de aire es un cambio radical para cocinar rápido y sano! \n\nTe recomiendo la **Airfryer Philips Essential XL de 6.2L** ($129.990). Tiene capacidad para toda la familia y su tecnología patentada distribuye el calor mucho mejor que los modelos tradicionales. Cocina un 90% más sano sin perder el toque crujiente.\n\n¿Te gustaría que te busque alguna receta o ver si cabe en tu encimera?`;
  } else {
    // Default fallback, return top standard tech / gear
    recommendedIds = ['tech-audifonos-sony', 'moda-parka-columbia', 'hogar-cafetera-oster'];
    text = `¡Hola! Entiendo perfectamente tu intención de compra. Para ofrecerte recomendaciones precisas en Falabella.com, busqué tres de nuestros productos más valorados en Tecnología, Moda y Hogar:\n\n1. 🎧 **Sony WH-1000XM5** ($299.990): Ideales si buscas audio premium y silencio absoluto.\n2. 🧥 **Parka Columbia Labyrinth Loop** ($139.990): El abrigo térmico técnico de referencia.\n3. ☕ **Oster Primalatte Touch** ($159.990): La cafetera automática de capuchinos preferida en los hogares.\n\n¿Cuál de estas categorías estás explorando o qué tipo de producto tienes en mente hoy?`;
  }

  return { text, recommendedIds };
};
