export interface CurriculumBlock {
  number: string;
  title: string;
  count: number;
  topics: string[];
}

export interface BonusItem {
  number: number;
  title: string;
  price: string;
  image: string;
  description: string;
  checks: [string, string, string];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const IMAGES = {
  heroProduct: 'https://wsrv.nl/?url=i.ibb.co/wN1VkWgw/FILE-6.webp&w=640&output=webp&q=75',
  heroAvatars: 'https://wsrv.nl/?url=i.ibb.co/qY0QBXq0/FILE.webp&w=240&output=webp&q=75',
  planBasico: 'https://wsrv.nl/?url=i.ibb.co/wNkyxBdg/FILE-7.webp&w=520&output=webp&q=75',
  planCompleto: 'https://wsrv.nl/?url=i.ibb.co/wN1VkWgw/FILE-6.webp&w=640&output=webp&q=75',
  guarantee: 'https://wsrv.nl/?url=i.ibb.co/0p8r7p6x/FILE-9.webp&w=520&output=webp&q=75',
} as const;

export const PREVIEW_MAPS: { url: string; alt: string; label: string }[] = [
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/G3GF01qZ/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0002.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 1 para el Nombramiento Docente 2027',
    label: 'Muestra 1',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/rR7PCsJL/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0003.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 2 para el Nombramiento Docente 2027',
    label: 'Muestra 2',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/zWWDGfMf/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0004.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 3 para el Nombramiento Docente 2027',
    label: 'Muestra 3',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/MxCL03Sw/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0005.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 4 para el Nombramiento Docente 2027',
    label: 'Muestra 4',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/DgH52r06/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0006.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 5 para el Nombramiento Docente 2027',
    label: 'Muestra 5',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/k2BSYqGJ/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0007.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 6 para el Nombramiento Docente 2027',
    label: 'Muestra 6',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/1JtdsBNL/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0008.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 7 para el Nombramiento Docente 2027',
    label: 'Muestra 7',
  },
  {
    url: 'https://wsrv.nl/?url=i.ibb.co/xq49Yn8T/Nombramiento-Docente-2027-Mapas-001-020-compressed-page-0009.jpg&w=520&output=webp&q=75',
    alt: 'Vista previa del mapa visual 8 para el Nombramiento Docente 2027',
    label: 'Muestra 8',
  },
];

export const MORE_TOPIC_CHIPS = [
  'Ley 28044',
  'Ley 29944 Reforma Magisterial',
  'CNEB',
  'Marco de Buen Desempeño Docente',
  'Evaluación formativa',
  'Comprensión lectora',
  'Razonamiento lógico',
  'Alternativa trampa',
  'Educación inclusiva',
  'Planificación curricular',
  'Convivencia escolar',
  'Ética docente',
];

export const EXAM_STATS = [
  { value: '75', label: 'preguntas en la Prueba Nacional' },
  { value: '140/200', label: 'puntaje mínimo para clasificar' },
  { value: '25×2 + 50×3', label: 'Habilidades y Especialidad' },
  { value: '237.000+', label: 'docentes postularon en 2024' },
];

export const CURRICULUM_BLOCKS: CurriculumBlock[] = [
  {
    number: '01',
    title: 'El concurso y la prueba',
    count: 6,
    topics: [
      'Estructura de la Prueba Nacional',
      'Etapa Nacional y Etapa Descentralizada',
      'Puntajes mínimos y tabla de calificación',
      'RVM N.° 195-2026-MINEDU: claves',
      'Gestión del tiempo durante el examen',
      'Anatomía de la alternativa trampa',
    ],
  },
  {
    number: '02',
    title: 'Comprensión lectora',
    count: 20,
    topics: [
      'Nivel literal de lectura',
      'Nivel inferencial y deducción',
      'Nivel crítico-valorativo',
      'Tema central e idea principal',
      'Ideas secundarias y progresión temática',
      'Propósito comunicativo del autor',
      'Tono y postura del emisor',
      'Textos expositivos y científicos',
      'Textos argumentativos y tesis',
      'Textos narrativos y literarios',
      'Textos continuos y discontinuos',
      'Textos mixtos e infografías',
      'Textos múltiples y contraste de posturas',
      'Inferencia de significado por contexto',
      'Referentes textuales y anáforas',
      'Conectores lógicos en la lectura',
      'Evaluación de argumentos y evidencias',
      'Falacias frecuentes en comprensión lectora',
      'Extrapolación y supuestos implícitos',
      'Estrategia para descartar distractores',
    ],
  },
  {
    number: '03',
    title: 'Razonamiento lógico',
    count: 22,
    topics: [
      'Proposiciones y tablas de verdad',
      'Silogismos y deducción categórica',
      'Orden de información lineal',
      'Orden de información circular',
      'Cuadros de decisiones y tablas',
      'Parentesco y relaciones familiares',
      'Verdades y mentiras',
      'Certezas y peor escenario',
      'Principio de adición y multiplicación',
      'Permutaciones y combinaciones básicas',
      'Probabilidad simple y eventos',
      'Porcentajes y variaciones porcentuales',
      'Fracciones y razones proporcionales',
      'Regla de tres simple y compuesta',
      'Planteo de ecuaciones de primer grado',
      'Edades y relaciones temporales',
      'Sucesiones numéricas y literales',
      'Analogías y distribuciones numéricas',
      'Operadores matemáticos',
      'Perímetros y áreas básicas',
      'Interpretación de gráficos estadísticos',
      'Estrategia de estimación y descarte rápido',
    ],
  },
  {
    number: '04',
    title: 'Pedagogía: enseñar',
    count: 16,
    topics: [
      'Enfoque por competencias del CNEB',
      'Situación significativa auténtica',
      'Saberes previos y cómo activarlos',
      'Conflicto cognitivo en el aula',
      'Propósito de aprendizaje y organización',
      'Andamiaje y mediación docente',
      'Zona de desarrollo próximo (Vygotsky)',
      'Aprendizaje significativo (Ausubel)',
      'Etapas del desarrollo cognitivo (Piaget)',
      'Aprendizaje por descubrimiento (Bruner)',
      'Gestión de los aprendizajes y autonomía',
      'Metacognición en el cierre de sesión',
      'Transferencia de los aprendizajes',
      'Trabajo colaborativo y aprendizaje entre pares',
      'Uso pedagógico del error constructivo',
      'Casuísticas de demanda cognitiva alta',
    ],
  },
  {
    number: '05',
    title: 'Pedagogía: formar',
    count: 12,
    topics: [
      'Desarrollo socioemocional del estudiante',
      'Autoestima y motivación intrínseca',
      'Autorregulación emocional en el aula',
      'Convivencia escolar democrática',
      'Resolución pacífica de conflictos',
      'Normas de convivencia consensuadas',
      'Enfoque de derechos en la escuela',
      'Prevención del acoso escolar (bullying)',
      'Tutoría y orientación educativa (TOE)',
      'Disciplina positiva vs. enfoque punitivo',
      'Relación escuela, familia y comunidad',
      'Ética docente y trato respetuoso',
    ],
  },
  {
    number: '06',
    title: 'Pedagogía: evaluar',
    count: 14,
    topics: [
      'Evaluación formativa vs. sumativa',
      'Evaluación diagnóstica y de proceso',
      'Estándares de aprendizaje y progresión',
      'Capacidades, desempeños y criterios',
      'Evidencias de aprendizaje relevantes',
      'Rúbricas y listas de cotejo',
      'Escalera de retroalimentación de Wilson',
      'Tipos de retroalimentación: elemental a reflexiva',
      'Autoevaluación y coevaluación',
      'Análisis de producciones estudiantiles',
      'Escala de calificación literal (AD, A, B, C)',
      'Conclusiones descriptivas efectivas',
      'Toma de decisiones pedagógicas con evidencias',
      'Errores comunes al evaluar competencias',
    ],
  },
  {
    number: '07',
    title: 'Normatividad educativa peruana',
    count: 30,
    topics: [
      'Constitución Política: derecho a la educación',
      'Acuerdo Nacional y Política 12',
      'Ley General de Educación N.° 28044',
      'Principios y fines de la educación peruana',
      'Estructura del sistema educativo peruano',
      'Ley de Reforma Magisterial N.° 29944',
      'Áreas de desempeño laboral docente',
      'Escala magisterial y remuneraciones',
      'Deberes y derechos del docente',
      'Evaluación de desempeño e ingreso a CPM',
      'Faltas leves, graves y muy graves',
      'Sanciones y proceso administrativo disciplinario',
      'Licencias, permisos y vacaciones',
      'Marco de Buen Desempeño Docente (MBDD)',
      'Los 4 dominios y 9 competencias del MBDD',
      'Desempeños clave en casuísticas',
      'Proyecto Educativo Nacional al 2036',
      'Ley N.° 29719 de convivencia sin violencia',
      'Protocolos de atención SíseVe',
      'DS N.° 004-2018-MINEDU (Convivencia Escolar)',
      'Ley N.° 30364 y deber de protección',
      'Código de los Niños y Adolescentes',
      'Ley N.° 29973 (Persona con Discapacidad)',
      'DS N.° 007-2021-MINEDU (Educación Inclusiva)',
      'Ley N.° 27815 (Código de Ética Pública)',
      'RVM N.° 094-2020-MINEDU (Evaluación)',
      'RVM N.° 212-2020-MINEDU (Tutoría)',
      'Normas de gestión escolar y CGE',
      'Diferencias clave: Ley 28044 vs. 29944',
      'Diferencias clave: CNEB vs. MBDD',
    ],
  },
  {
    number: '08',
    title: 'Referentes curriculares CNEB por área',
    count: 20,
    topics: [
      'Perfil de egreso de la EBR (11 aprendizajes)',
      'Los 7 enfoques transversales del CNEB',
      'Competencias transversales (TIC y autonomía)',
      'Planificación anual, unidades y sesiones',
      'Diversificación y contextualización curricular',
      'Educación Inicial: juego y autonomía',
      'Educación Inicial: desarrollo psicomotriz',
      'Comunicación: enfoque comunicativo',
      'Comunicación: competencias orales y escritas',
      'Matemática: resolución de problemas',
      'Matemática: cantidad y regularidad',
      'Matemática: forma, movimiento y datos',
      'Personal Social y Desarrollo Personal',
      'Ciencias Sociales: pensamiento histórico',
      'Ciencia y Tecnología: indagación científica',
      'Ciencia y Tecnología: explicación y diseño',
      'Educación Física: corporeidad y vida saludable',
      'Arte y Cultura: apreciación y creación',
      'Inglés como lengua extranjera',
      'Educación para el Trabajo y proyectos',
    ],
  },
  {
    number: '09',
    title: 'Contextos, inclusión y gestión',
    count: 10,
    topics: [
      'Educación inclusiva y atención a la diversidad',
      'Diseño Universal para el Aprendizaje (DUA)',
      'Ajustes razonables y adaptaciones curriculares',
      'Interculturalidad crítica y EIB en el Perú',
      'Enfoque de igualdad de género en la escuela',
      'Enfoque ambiental y ciudadanía global',
      'Compromisos de Gestión Escolar (CGE 1 al 5)',
      'PEI, PAT, PCI y Reglamento Interno',
      'Trabajo colegiado y comunidades de aprendizaje',
      'Liderazgo pedagógico del director y equipo docente',
    ],
  },
];

export const RECOGNITION_ITEMS = [
  'No sabes por dónde empezar: leyes, normas, pedagogía, matemática...',
  'Trabajas todo el día y no tienes tiempo para leer documentos de 100 páginas.',
  'Confundes la Ley 28044 con la Ley 29944 o el CNEB con el Marco de Buen Desempeño.',
  'El razonamiento lógico te da miedo porque hace años no ves matemática.',
  'En el concurso anterior te quedaste cerca del puntaje mínimo.',
];

export const BONUSES: BonusItem[] = [
  {
    number: 1,
    title: 'Simulacros Cronometrados',
    price: 'S/ 39',
    image: 'https://wsrv.nl/?url=i.ibb.co/4Q4c0NM/FILE.webp&w=520&output=webp&q=75',
    description: 'Practica con las condiciones reales de tiempo y presión de la Prueba Nacional.',
    checks: [
      'Simulacros completos tipo concurso',
      'Control de tiempo por sección',
      'Clave de respuestas comentada',
    ],
  },
  {
    number: 2,
    title: 'Banco de Preguntas por Tema',
    price: 'S/ 29',
    image: 'https://wsrv.nl/?url=i.ibb.co/QjJ68H3N/FILE-1.webp&w=520&output=webp&q=75',
    description: 'Refuerza justo los temas donde fallas con preguntas separadas por bloque.',
    checks: [
      'Preguntas clasificadas por área',
      'Ideal para repasar después de cada mapa',
      'Formato digital listo para practicar',
    ],
  },
  {
    number: 3,
    title: 'Plan de Estudio Semana a Semana',
    price: 'S/ 19',
    image: 'https://wsrv.nl/?url=i.ibb.co/qFMVk0N1/FILE-2.webp&w=520&output=webp&q=75',
    description: 'Una ruta clara para avanzar cada semana sin sentirte abrumado por el temario.',
    checks: [
      'Distribución equilibrada de los 9 bloques',
      'Metas realistas para docentes que trabajan',
      'Checklist semanal de progreso',
    ],
  },
  {
    number: 4,
    title: 'Guía de la Alternativa Trampa',
    price: 'S/ 29',
    image: 'https://wsrv.nl/?url=i.ibb.co/4ZxLfGdf/FILE-3.webp&w=520&output=webp&q=75',
    description: 'Aprende a detectar los distractores más usados en las casuísticas del examen.',
    checks: [
      'Patrones de distractores frecuentes',
      'Palabras clave que delatan el error',
      'Ejemplos comparados paso a paso',
    ],
  },
  {
    number: 5,
    title: 'Repaso de Víspera',
    price: 'S/ 24',
    image: 'https://wsrv.nl/?url=i.ibb.co/s9tW9fdq/FILE-4.webp&w=520&output=webp&q=75',
    description: 'Resumen ultra directo para revisar los datos y normas clave los días previos.',
    checks: [
      'Leyes y conceptos esenciales en síntesis',
      'Lectura rápida sin sobrecarga mental',
      'Perfecto para la semana del examen',
    ],
  },
  {
    number: 6,
    title: 'Lista de Verificación de Inscripción',
    price: 'S/ 14',
    image: 'https://wsrv.nl/?url=i.ibb.co/KcgwmNHr/FILE-5.webp&w=520&output=webp&q=75',
    description: 'Asegúrate de no olvidar ningún requisito, documento o paso del concurso.',
    checks: [
      'Pasos clave del proceso de inscripción',
      'Checklist de documentos para el día D',
      'Recordatorios prácticos para la prueba',
    ],
  },
];

export const TESTIMONIAL_IMAGES = [
  { url: 'https://wsrv.nl/?url=i.ibb.co/Tjv85xj/1.png&w=520&output=webp&q=75', alt: 'Testimonio de docente 1' },
  { url: 'https://wsrv.nl/?url=i.ibb.co/BVr6s3Yc/2.png&w=520&output=webp&q=75', alt: 'Testimonio de docente 2' },
  { url: 'https://wsrv.nl/?url=i.ibb.co/S4FPPQ4p/3.png&w=520&output=webp&q=75', alt: 'Testimonio de docente 3' },
  { url: 'https://wsrv.nl/?url=i.ibb.co/xtpdFRYf/4.png&w=520&output=webp&q=75', alt: 'Testimonio de docente 4' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Sirve para Inicial, Primaria y Secundaria?',
    answer:
      'Sí. Los mapas cubren los bloques comunes de la Prueba Nacional —comprensión lectora, razonamiento lógico, pedagogía, evaluación formativa, normatividad educativa y referentes del CNEB— aplicables a docentes de Inicial, Primaria y Secundaria.',
  },
  {
    question: '¿Está actualizado al concurso 2027?',
    answer:
      'Sí. La edición 2027 está organizada en torno a la normativa vigente 2026–2027 y los lineamientos de la RVM N.° 195-2026-MINEDU.',
  },
  {
    question: '¿Cuándo es la prueba?',
    answer:
      'Según el cronograma previsto del concurso, las fechas de la Prueba Nacional son el 1 y 8 de agosto de 2027. Recomendamos verificar siempre cualquier actualización en el portal oficial del MINEDU.',
  },
  {
    question: '¿Es material oficial del MINEDU?',
    answer:
      'No. Es un material de estudio independiente elaborado con fines de preparación docente, sin afiliación con el MINEDU ni con organismos de evaluación.',
  },
  {
    question: '¿Me garantiza el nombramiento?',
    answer:
      'No. Ningún material puede garantizar el nombramiento, ya que el resultado depende de tu estudio, desempeño en la prueba y los puntajes de cada convocatoria. Los mapas están diseñados para ordenar y agilizar tu preparación.',
  },
  {
    question: '¿Cómo lo recibo?',
    answer:
      'Es 100% digital. Apenas se confirme tu pago, recibirás un correo electrónico con el enlace de acceso inmediato para descargar los archivos en PDF.',
  },
  {
    question: '¿Puedo imprimirlo?',
    answer:
      'Sí. Todos los mapas están diseñados en formato vertical tamaño A4, con buena resolución para leer en el celular, tablet, computadora o imprimir y armar tu propio folder de estudio.',
  },
  {
    question: '¿Puedo pagar con Yape?',
    answer:
      'Sí. Al ir al checkout de Hotmart podrás pagar con Yape y los demás medios de pago locales disponibles en el Perú.',
  },
  {
    question: '¿Es pago único?',
    answer:
      'Sí. Realizas un solo pago y el acceso a tus archivos digitales es para siempre, sin mensualidades ni cobros ocultos.',
  },
];
