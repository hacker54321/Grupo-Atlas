/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Brand, Project, HistoryMilestone, Testimonial } from './types';

export const CORE_VALUES = [
  {
    title: "Solidez Estructural",
    description: "Operamos con el respaldo y la rigidez de los materiales que distribuimos, brindando certeza y seguridad financiera y logística.",
    icon: "ShieldAlert"
  },
  {
    title: "Innovación Técnica",
    description: "Incorporamos optimizadores de cálculo digital y una flota inteligente para eficientar cada metro cúbico despachado.",
    icon: "Cpu"
  },
  {
    title: "Logística Imparable",
    description: "Cumplimos con entregas críticas a pie de obra 24/7 en todo el territorio nacional mediante rastreo satelital.",
    icon: "Truck"
  },
  {
    title: "Compromiso Sustentable",
    description: "Distribuimos aceros con alto porcentaje de reciclaje y cementos de baja huella de carbono certificados ambientalmente.",
    icon: "Leaf"
  }
];

export const PRODUCTS: Product[] = [
  // CATEGORIA: ACEROS (steel)
  {
    id: "prod-varilla-ternium",
    name: "Varilla Corrugada Ternium Grado 42",
    category: "steel",
    categoryLabel: "Aceros y Estructurales",
    description: "Acero de refuerzo de alta ductilidad para concreto, cumpliendo estrictamente con la norma NMX-B-252.",
    longDescription: "Varilla de acero de alta resistencia fabricada por Ternium, ideal para cimentaciones de rascacielos, columnas de carga y losas estructurales. Diseñada bajo los más altos estándares de ductilidad y resistencia sísmica en México.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    unit: "Tonelada",
    weight: "Varía por diámetro (3/8\" a 1.5\")",
    certified: true,
    certificationName: "ONNCCE / NOM-003",
    priceEstimate: "$19,500 - $21,000 MXN",
    specifications: [
      { label: "Límite de Cedencia", value: "4,200 kg/cm² mínimo" },
      { label: "Resistencia a la Tensión", value: "6,200 kg/cm² mínimo" },
      { label: "Elongación en 200mm", value: "9% mínimo" },
      { label: "Origen de Acero", value: "Ternium México (Reciclado 85%)" }
    ]
  },
  {
    id: "prod-viga-ipr",
    name: "Viga de Acero IPR Estructural",
    category: "steel",
    categoryLabel: "Aceros y Estructurales",
    description: "Perfiles estructurales de brida ancha para claros amplios y soporte de cargas masivas en edificación vertical.",
    longDescription: "Vigas IPR de acero estructural de alta resistencia laminadas en caliente, ideales para la estructura principal de naves industriales, puentes viales y rascacielos corporativos en zonas de alta sismicidad.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    unit: "Tramo (12 metros)",
    weight: "60 kg a 240 kg por metro",
    certified: true,
    certificationName: "ASTM A36 / ASTM A572 Grado 50",
    priceEstimate: "Cotización a medida",
    specifications: [
      { label: "Espesor de Almas", value: "Desde 1/4\" hasta 1.2\"" },
      { label: "Norma Aplicable", value: "NMX-B-284 / ASTM A992" },
      { label: "Tolerancia dimensional", value: "Excelente (Corte de precisión CNC)" },
      { label: "Acabado", value: "Negro de molino o Pre-primario anticorrosivo" }
    ]
  },
  {
    id: "prod-malla-electro",
    name: "Malla Electrosoldada Ternium 6x6-10/10",
    category: "steel",
    categoryLabel: "Aceros y Estructurales",
    description: "Malla de refuerzo de acero trefilado ideal para losas de cimentación, firmes y pavimentos urbanos.",
    longDescription: "Formada por alambres de acero laminado en frío, dispuestos en forma ortogonal y electrosoldados en cada intersección. Reemplaza de forma eficiente el armado con varillas delgadas, agilizando el colado de pisos y banquetas.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    unit: "Rollo (40 m²) / Hoja (15 m²)",
    weight: "1.24 kg / m²",
    certified: true,
    certificationName: "NOM-B-290",
    priceEstimate: "$1,850 - $2,100 MXN",
    specifications: [
      { label: "Abertura de Cuadrícula", value: "15 x 15 cm (6\"x6\")" },
      { label: "Calibre de Alambre", value: "Calibre 10 (3.43 mm de diámetro)" },
      { label: "Resistencia a la Fluencia", value: "5,000 kg/cm²" },
      { label: "Rendimiento Instalación", value: "Ahorra hasta 60% en mano de obra" }
    ]
  },

  // CATEGORIA: CEMENTOS Y MORTEROS (cement)
  {
    id: "prod-cemento-cemex",
    name: "Cemento Gris Cemex Extra Extra Fuerte",
    category: "cement",
    categoryLabel: "Cementos y Morteros",
    description: "Cemento Portland de alta resistencia con tecnología anti-grietas y excelente trabajabilidad.",
    longDescription: "El cemento insignia de México. Cemex Extra está formulado para reducir la aparición de grietas por contracción plástica y optimizar la retención de agua, garantizando firmes duraderos y acabados profesionales de alta resistencia.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800",
    unit: "Saco (50 kg)",
    weight: "50 kg por saco",
    certified: true,
    certificationName: "NMX-C-414-ONNCCE",
    priceEstimate: "$240 - $265 MXN",
    specifications: [
      { label: "Clase Resistente", value: "CPC 30R RS (Resistente a Sulfatos)" },
      { label: "Resistencia 28 Días", value: "Mayor a 30 MPa" },
      { label: "Ventaja Clave", value: "Tecnología de Autocurado / Menor fisuración" },
      { label: "Aplicaciones", value: "Columnas, trabes, losas, firmes y cisternas" }
    ]
  },
  {
    id: "prod-cemento-blanco-apasco",
    name: "Cemento Blanco Holcim Apasco Clase 30R",
    category: "cement",
    categoryLabel: "Cementos y Morteros",
    description: "Cemento blanco premium para elementos ornamentales, acabados arquitectónicos y adhesivos.",
    longDescription: "Cemento blanco de alta luminosidad y resistencia. Permite formular morteros de colores vivos y acabados aparentes de concreto de lujo. Es ideal para albercas, fachadas esculturales y texturas residenciales de gran prestigio.",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800",
    unit: "Saco (50 kg)",
    weight: "50 kg por saco",
    certified: true,
    certificationName: "NMX-C-414",
    priceEstimate: "$390 - $420 MXN",
    specifications: [
      { label: "Luminosidad / Blancura", value: "Mayor al 85% de reflectancia" },
      { label: "Clase Resistente", value: "CPO 30R" },
      { label: "Tiempo de Fraguado", value: "Inicial: 120 min / Final: 280 min" },
      { label: "Uso Recomendado", value: "Acabados aparentes, tiroles y pegasuelos" }
    ]
  },
  {
    id: "prod-mortero-cemex",
    name: "Mortero Cemex Óptimo para Junteo y Repellado",
    category: "cement",
    categoryLabel: "Cementos y Morteros",
    description: "Mortero aglutinante diseñado para trabajos de albañilería como pegado de block, ladrillo y repellados.",
    longDescription: "Un ligante plástico de excelente adherencia y rendimiento. Ofrece una retención de agua controlada que evita la deshidratación prematura y asegura un fraguado estable en muros interiores y exteriores.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    unit: "Saco (50 kg)",
    weight: "50 kg por saco",
    certified: true,
    certificationName: "NMX-C-021-ONNCCE",
    priceEstimate: "$195 - $215 MXN",
    specifications: [
      { label: "Tipo de Mortero", value: "Tipo II (Trabajos de alta adherencia)" },
      { label: "Rendimiento Promedio", value: "Pegado de 100 blocks de 12x20x40 por saco" },
      { label: "Resistencia Mecánica", value: "7.5 MPa a 28 días" },
      { label: "Fraguado", value: "Estable, alta plasticidad manual o proyectable" }
    ]
  },

  // CATEGORIA: TUBERIAS Y CANALIZACIONES (pipes)
  {
    id: "prod-tubo-pvc-amanco",
    name: "Tubo PVC Hidráulico Amanco C-10",
    category: "pipes",
    categoryLabel: "Tuberías y Canalizaciones",
    description: "Tubería de PVC de alta presión para distribución de agua potable y sistemas de riego.",
    longDescription: "Tubo de PVC hidráulico Amanco de alta densidad con sistema de acoplamiento espiga-campana. Excelente resistencia al impacto, al flujo hidráulico de alta velocidad y libre de corrosión u oxidación.",
    image: "https://images.unsplash.com/photo-1542013936693-8848e574047e?auto=format&fit=crop&q=80&w=800",
    unit: "Tramo (6 metros)",
    weight: "8 kg a 35 kg según diámetro",
    certified: true,
    certificationName: "NOM-001-CONAGUA",
    priceEstimate: "$380 - $1,400 MXN",
    specifications: [
      { label: "Presión de Trabajo", value: "10 kgf/cm² (142 PSI)" },
      { label: "Diámetros Comunes", value: "2\" (50mm), 3\" (75mm), 4\" (110mm)" },
      { label: "Material", value: "PVC Virgen Tipo 1, Grado 1" },
      { label: "Conductividad Térmica", value: "Baja (Mantiene estable la temperatura del agua)" }
    ]
  },
  {
    id: "prod-tubo-cobre-nacobre",
    name: "Tubo de Cobre Tipo 'M' Nacobre",
    category: "pipes",
    categoryLabel: "Tuberías y Canalizaciones",
    description: "Tubería de cobre rígido sin costura para instalaciones hidráulicas residenciales y comerciales de agua fría y caliente.",
    longDescription: "Tubería Nacobre de cobre de grado premium que resiste altas presiones y cambios extremos de temperatura. Antibacteriano por naturaleza, ideal para garantizar agua limpia en proyectos residenciales premium.",
    image: "https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&q=80&w=800",
    unit: "Tramo (6 metros)",
    weight: "2.1 kg a 5.6 kg según diámetro",
    certified: true,
    certificationName: "NMX-W-018 / NOM-002",
    priceEstimate: "$1,150 - $1,900 MXN",
    specifications: [
      { label: "Diámetro Nominal", value: "1/2\" (13mm) y 3/4\" (19mm) en stock" },
      { label: "Resistencia de Ruptura", value: "3,000 PSI" },
      { label: "Aleación de Fabricación", value: "Cobre UNS C12200 (99.9% de pureza)" },
      { label: "Vida Útil Estimada", value: "Superior a 50 años" }
    ]
  },

  // CATEGORIA: PISOS Y RECUBRIMIENTOS (coatings)
  {
    id: "prod-porcelanato-vitromex",
    name: "Porcelanato Vitromex Calacatta Gold",
    category: "coatings",
    categoryLabel: "Pisos y Recubrimientos",
    description: "Porcelanato rectificado de gran formato con acabado pulido brillante imitación mármol de Carrara.",
    longDescription: "Piso cerámico porcelánico de súper alta gama y absorción nula de agua. Ideal para lobbies de hoteles, salas residenciales premium y muros decorativos con un estilo lujoso e impecable de gran formato.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    unit: "Caja (1.44 m²)",
    weight: "32 kg por caja",
    certified: true,
    certificationName: "ISO 13006 / ANSI A137.1",
    priceEstimate: "$450 - $550 MXN por m²",
    specifications: [
      { label: "Dimensiones", value: "60 x 120 cm (Rectificado)" },
      { label: "Acabado de Superficie", value: "Pulido High Gloss con vetas doradas profundas" },
      { label: "Absorción de Agua", value: "Menor al 0.5% (Impermeable)" },
      { label: "Resistencia al Desgaste", value: "PEI IV (Tráfico residencial alto y comercial medio)" }
    ]
  },

  // CATEGORIA: HERRAMIENTAS Y ACABADOS (tools)
  {
    id: "prod-rotomartillo-dewalt",
    name: "Rotomartillo Industrial DeWalt 20V Max XR",
    category: "tools",
    categoryLabel: "Herramientas y Acabados",
    description: "Taladro percutor inalámbrico con motor sin carbones (Brushless) de alta eficiencia para perforación extrema en concreto y mampostería.",
    longDescription: "Herramienta de nivel profesional para contratistas y constructores. Desarrolla hasta 2,000 RPM y 38,250 impactos por minuto, ideal para anclajes rápidos en obra de concreto estructural y acero.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800",
    unit: "Kit (Herramienta + 2 baterías de 5Ah + cargador)",
    weight: "2.1 kg (con batería)",
    certified: true,
    certificationName: "NOM-003-SCFI",
    priceEstimate: "$5,800 - $6,400 MXN",
    specifications: [
      { label: "Fuerza de Torque", value: "95 Nm ajustable en 11 posiciones" },
      { label: "Broquero Metálico", value: "1/2\" (13mm) autoajustable con insertos de carburo" },
      { label: "Motor", value: "Brushless de alta durabilidad (3x más vida útil)" },
      { label: "Luz LED Integrada", value: "Sí, de 3 modos con modo linterna de 20 min" }
    ]
  },
  {
    id: "prod-estuco-panelrey",
    name: "Estuco Impermeable Exterior Panel Rey",
    category: "tools",
    categoryLabel: "Herramientas y Acabados",
    description: "Mortero predosificado modificado con polímeros e hidrófugos para recubrimiento exterior texturizado.",
    longDescription: "Ideal para dar el acabado final a muros de block de concreto en exteriores. Protege la mampostería contra la lluvia racheada y la humedad, sustituyendo el zarpeo, afinado y sellado en un solo paso ahorrando 50% de tiempo en obra.",
    image: "https://images.unsplash.com/photo-1534237710431-e2fc698436d0?auto=format&fit=crop&q=80&w=800",
    unit: "Saco (40 kg)",
    weight: "40 kg",
    certified: true,
    certificationName: "ONNCCE NMX-C-501",
    priceEstimate: "$280 - $310 MXN",
    specifications: [
      { label: "Espesor de Aplicación", value: "3 mm a 8 mm por capa" },
      { label: "Rendimiento Estimado", value: "5 a 7 m² por saco según rugosidad" },
      { label: "Propiedades", value: "Resistente a la intemperie con aditivos hidrofóbicos" },
      { label: "Color de Base", value: "Blanco ostión y Gris claro disponibles" }
    ]
  }
];

export const BRANDS: Brand[] = [
  {
    id: "brand-cemex",
    name: "Cemex",
    logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400", // abstract architectural pattern
    description: "Líder global en la industria de materiales de construcción, suministrando cemento y concreto premezclado de la más alta calidad en México."
  },
  {
    id: "brand-ternium",
    name: "Ternium",
    logoUrl: "https://images.unsplash.com/photo-1618005198143-e528346436e1?auto=format&fit=crop&q=80&w=400",
    description: "Máximo productor de acero plano y largo en América Latina, fabricando varillas, vigas y perfiles estructurales de clase mundial."
  },
  {
    id: "brand-holcim",
    name: "Holcim Apasco",
    logoUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=400",
    description: "Pioneros en soluciones ecológicas y cementos de alta durabilidad y baja emisión de carbono para proyectos icónicos."
  },
  {
    id: "brand-amanco",
    name: "Amanco Wavin",
    logoUrl: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=400",
    description: "Líderes en tubos, conexiones de PVC y sistemas hidrosanitarios avanzados para el flujo seguro de agua y saneamiento ecológico."
  },
  {
    id: "brand-panelrey",
    name: "Panel Rey",
    logoUrl: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=400",
    description: "Especialistas en sistemas de construcción ligera de panel de yeso, plafones y perfiles metálicos de alta calidad acústica y térmica."
  },
  {
    id: "brand-helvex",
    name: "Helvex",
    logoUrl: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=400",
    description: "Orgullo mexicano en grifería, porcelana sanitaria y accesorios de baño premium con ingeniería hidráulica de precisión."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-torre-atlas",
    title: "Torre Corporativa Atlas",
    location: "San Pedro Garza García, NL",
    year: "2024",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    description: "Suministro masivo del 100% del acero estructural IPR y cementos de súper alta resistencia para esta imponente torre corporativa de 45 niveles con certificación LEED Gold.",
    materialsSupplied: [
      "2,400 Toneladas de Viga IPR ASTM A992",
      "12,000 Toneladas de Cemento Gris CPC 40 Especial",
      "80,000 metros de Tubería de Cobre Nacobre y PVC C-10"
    ],
    stats: [
      { label: "Altura Total", value: "195 Metros" },
      { label: "Concreto Suministrado", value: "35,000 m³" },
      { label: "Tiempo de Entrega", value: "14 Meses sin demoras" }
    ]
  },
  {
    id: "proj-puente-unidad",
    title: "Puente Atirantado Metropolitano",
    location: "Querétaro, Qro",
    year: "2023",
    image: "https://images.unsplash.com/photo-1545558014-868cfc47e053?auto=format&fit=crop&q=80&w=1200",
    description: "Provisión crítica de varillas de refuerzo grado 42 Ternium de diámetros mayores para la zapata principal del puente y anclaje de cables de alta tensión terrestre.",
    materialsSupplied: [
      "3,800 Toneladas de Varilla de Refuerzo Ternium de 1.5\"",
      "Cables tensores estructurales de alta especificación",
      "Aditivos para fraguado rápido bajo agua"
    ],
    stats: [
      { label: "Claro de Luz", value: "320 Metros" },
      { label: "Acero de Carga", value: "Grado 42 y 60" },
      { label: "Resistencia del Concreto", value: "f'c = 450 kg/cm²" }
    ]
  },
  {
    id: "proj-centro-logistico",
    title: "Macro Centro de Distribución Bajío",
    location: "León, Gto",
    year: "2025",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
    description: "Logística ultra veloz para el colado de un piso industrial súper plano con fibra estructural metálica. Suministrado en coordinación con 4 plantas locales de Cemex.",
    materialsSupplied: [
      "40,000 m² de Malla Electrosoldada Ternium",
      "8,500 sacos de Mortero Óptimo para junteos perimetrales",
      "Sistemas de canalización hidráulica Amanco de gran diámetro"
    ],
    stats: [
      { label: "Área Techada", value: "65,000 m²" },
      { label: "Espesor de Losa", value: "22 cm de alta especificación" },
      { label: "Ránsito Diario", value: "150 Camiones pesados" }
    ]
  },
  {
    id: "proj-residencia-sanpedro",
    title: "Residencial de Lujo 'Las Lomitas'",
    location: "Valle de Bravo, EdoMex",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    description: "Suministro de materiales de acabado fino, cementos blancos de altísima pureza, porcelanatos rectificados importados y grifería de autor para 12 residencias boutique de montaña.",
    materialsSupplied: [
      "Cemento Blanco Holcim Apasco Premium para concreto aparente",
      "14,000 m² de Porcelanato Vitromex de Gran Formato",
      "Llaves y monomandos Helvex Colección Lujo"
    ],
    stats: [
      { label: "Villas de Lujo", value: "12 Propiedades" },
      { label: "Área Construida", value: "14,400 m²" },
      { label: "Valor de Diseño", value: "100% Aparentes de alta gama" }
    ]
  }
];

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: "1994",
    title: "Fundación en Monterrey",
    description: "Grupo Atlas nace con un almacén de distribución local en San Nicolás de los Garza, NL, enfocado en aceros Ternium y cemento gris.",
    badge: "Inicios de Solidez"
  },
  {
    year: "2005",
    title: "Alianza Estratégica con Cemex",
    description: "Nos convertimos en el distribuidor autorizado Platinum de Cemex, expandiendo de inmediato la capacidad de distribución a granel y camión cerrado.",
    badge: "Consolidación Regional"
  },
  {
    year: "2013",
    title: "Expansión Centro y Bajío",
    description: "Apertura de mega-centros de distribución en Querétaro y León, integrando la gama de tuberías Amanco y recubrimientos Vitromex para ser proveedores integrales.",
    badge: "Presencia Nacional"
  },
  {
    year: "2020",
    title: "Logística Inteligente 4.0",
    description: "Despliegue de nuestra plataforma de rastreo en tiempo real AtlasTrack, asegurando entregas cronometradas a pie de obra mediante telemetría satelital.",
    badge: "Evolución Tecnológica"
  },
  {
    year: "2026",
    title: "Rumbo al Futuro Sustentable",
    description: "Lanzamos la línea de aceros con alta tasa de reciclaje y cementos de bajísima huella ambiental, liderando la transición verde en la construcción mexicana.",
    badge: "Liderazgo de Vanguardia"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    author: "Ing. Alejandro Villarreal",
    role: "Director de Infraestructura",
    company: "Desarrollos Civiles de México (DECMEX)",
    content: "La entrega programada de Grupo Atlas es simplemente impecable. En el proyecto del Puente Atirantado, un retraso de 1 hora costaba miles de dólares. Ellos entregaron cada varilla en el minuto exacto pactado.",
    rating: 5
  },
  {
    id: "test-2",
    author: "Arq. Sofía Castellanos",
    role: "Socia Fundadora",
    company: "Studio S+C Arquitectos",
    content: "Para nuestros proyectos residenciales premium buscamos un nivel de acabado y especificación técnica impecable. Grupo Atlas no solo distribuye cementos y porcelanatos de gran formato, sino que su asesoría técnica es la mejor del país.",
    rating: 5
  },
  {
    id: "test-3",
    author: "Ing. Mauricio Treviño",
    role: "Gerente de Compras",
    company: "Construcciones Garza-Treviño",
    content: "Llevamos más de 15 años trabajando con ellos. Cuentan con un volumen de inventario colosal que ningún competidor iguala en el norte de México. El crédito corporativo Atlas nos ha permitido financiar proyectos clave de forma segura.",
    rating: 5
  }
];

export const STATS = [
  { value: "32", label: "Años de Solidez en México", suffix: "+" },
  { value: "650", label: "Mil Toneladas Entregadas", suffix: "K+" },
  { value: "15", label: "Megacentros de Distribución", suffix: "" },
  { value: "12", label: "Mil Clientes Satisfechos", suffix: "K+" }
];
