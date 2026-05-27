import type {
  ActionHorizon,
  FrictionItem,
  KpiCard,
  NavItem,
  ResearchCard,
} from '../types/dashboardRegistros.types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'resumen', label: 'Resumen Ejecutivo', icon: '📊' },
  { id: 'fricciones', label: 'Análisis de Fricciones', icon: '⚠️' },
  { id: 'plan', label: 'Plan de Acción', icon: '🚀' },
  { id: 'investigacion', label: 'Brechas e Investigación', icon: '🔍' },
];

export const KPI_CARDS: KpiCard[] = [
  { label: 'Participación Global', value: '52.8%', accent: 'blue' },
  {
    label: 'Colaboradores',
    value: '84',
    accent: 'cyan',
    hint: 'de 159 personas activas',
  },
  { label: 'Respuestas Analizadas', value: '100', accent: 'orange' },
  {
    label: 'Temas de Fricción',
    value: '17',
    accent: 'yellow',
    hint: 'Identificados y categorizados',
  },
];

export const FRICTION_DATA: FrictionItem[] = [
  {
    label: 'Formularios Extensos',
    value: 95,
    title: 'Exceso de Pantallas y Campos',
    icon: '📝',
    color: '#F97316',
    symptoms: [
      'Solicitud de demasiada información en la primera interacción.',
      'El usuario se cansa antes de terminar.',
      'Percepción de proceso interminable.',
    ],
  },
  {
    label: 'Doble Digitación',
    value: 85,
    title: 'Fallos en Parseo de CV',
    icon: '🔄',
    color: '#0CBB4E',
    symptoms: [
      'El sistema pide cargar CV pero luego exige llenar los mismos datos a mano.',
      'Parseo ineficiente que no autocompleta correctamente.',
      'Frustración por trabajo redundante.',
    ],
  },
  {
    label: 'Campos Innecesarios',
    value: 70,
    title: 'Falta de Percepción de Valor',
    icon: '❓',
    color: '#152A45',
    symptoms: [
      'Solicitud de datos muy específicos sin explicar para qué sirven.',
      'El candidato no entiende cómo llenar esos campos le beneficia a corto plazo.',
      'Alta carga cognitiva injustificada.',
    ],
  },
  {
    label: 'Bugs y Errores',
    value: 50,
    title: 'Fallos Técnicos en Plataforma',
    icon: '🐛',
    color: '#DC2626',
    symptoms: [
      'Pantallas que no cargan o botones que no responden.',
      'Errores al intentar guardar progreso.',
      'Pérdida de la información ya digitada por caídas.',
    ],
  },
  {
    label: 'Mensajes Fríos',
    value: 35,
    title: 'Comunicación Poco Empática',
    icon: '🤖',
    color: '#94A3B8',
    symptoms: [
      "Alertas de error genéricas (Ej. 'Error 500').",
      'Falta de guía para solucionar problemas.',
      'Tono robótico que no acompaña al candidato en su estrés.',
    ],
  },
];

export const ACTION_HORIZONS: ActionHorizon[] = [
  {
    id: 'horizon1',
    tabLabel: 'H1: Quick Wins',
    tabIcon: '🔥',
    priorityLabel: 'Prioridad: Crítica',
    priorityVariant: 'critical',
    effortLabel: 'Esfuerzo: Bajo',
    effortVariant: 'low',
    title: 'Detener la Fuga Actual',
    intro:
      'Acciones inmediatas que no requieren rediseño estructural pero que actualmente están costando registros reales de candidatos.',
    cards: [
      {
        title: 'Resolución de Bugs',
        body: 'Corrección inmediata de errores técnicos que impiden que un candidato finalice el registro exitosamente. Es el bloqueador más injustificado. Esto se debe mapear con soporte para darle manejo las primeras 2 semanas.',
        variant: 'orange',
      },
      {
        title: 'Humanizar Comunicación',
        body: 'Transformar los mensajes de error genéricos o fríos por textos empáticos y claros que guíen al usuario a solucionar el problema sin frustración. Se debe tener en cuenta que el tono debe ser transversal debido a la internacionalización o apuntar a la tropicalización.',
        variant: 'orange',
      },
    ],
  },
  {
    id: 'horizon2',
    tabLabel: 'H2: Core Product',
    tabIcon: '⚙️',
    priorityLabel: 'Prioridad: Alta',
    priorityVariant: 'high',
    effortLabel: 'Esfuerzo: Medio',
    effortVariant: 'medium',
    title: 'Redefinición del Flujo Core',
    intro:
      'Mejoras estructurales del flujo para reducir la carga cognitiva y el tiempo de registro, equilibrando lo que se pide al candidato con la calidad de datos que el negocio necesita.',
    cards: [
      {
        title: 'Parseo de CV Prioritario',
        body: 'Posicionar el parseo de CV como eje del registro, no como un complemento opcional. Debe autocompletar el perfil con alta precisión y eliminar la doble digitación. Coordinar con innovación para medir y elevar la tasa de efectividad actual.',
        variant: 'cyan',
      },
      {
        title: 'Diferir Recolección de Datos',
        body: 'No solicitar el perfil completo en el primer contacto. Reservar datos profundos y evaluaciones psicotécnicas para después de entregar el primer valor al candidato (por ejemplo, un match o una vacante relevante). El flujo EASY APPLY avanza en esta dirección.',
        variant: 'cyan',
      },
      {
        title: 'Limitantes en la Completitud de los Datos',
        body: 'Revisar campos que restringen la calidad del perfil: listas desplegables con una sola opción, imposibilidad de seleccionar varios cargos y modalidad de trabajo limitada a presencial. Estas barreras afectan con mayor fuerza a candidatos operativos e internacionales y deben flexibilizarse en el rediseño del formulario.',
        variant: 'cyan',
      },
    ],
  },
  {
    id: 'horizon3',
    tabLabel: 'H3: Innovación',
    tabIcon: '🚀',
    priorityLabel: 'Prioridad: Media',
    priorityVariant: 'medium',
    effortLabel: 'Esfuerzo: Alto',
    effortVariant: 'high',
    title: 'Nuevas Propuestas de Valor',
    intro:
      'Iniciativas para diferenciar la plataforma y generar una experiencia de candidato superior y proactiva.',
    cards: [
      {
        title: 'Registro Conversacional con IA',
        body: 'Explorar un registro conversacional por WhatsApp o desde la web con nota de voz y transcripción por IA. El candidato describe su experiencia en lenguaje natural y el sistema estructura el perfil, reduciendo formularios extensos y fricción en móvil.',
        variant: 'blue',
      },
      {
        title: 'Alianza B2B y Visibilidad en Catálogo',
        body: 'Articular una alianza con el equipo B2B para que los candidatos registrados obtengan prelación en el catálogo o mayor visibilidad desde las vacantes. Complementar con notificaciones y tips personalizados que ayuden a mejorar el match y mantener el engagement post-registro.',
        variant: 'blue',
      },
    ],
  },
];

export const RESEARCH_CARDS: ResearchCard[] = [
  {
    title: 'Analítica de Fricciones en el Registro',
    icon: '📊',
    body: 'Implementar una capa de analítica con métricas de abandono paso a paso. Necesitamos identificar la pantalla o campo exacto donde el usuario cierra la ventana para enfocar esfuerzos de UX con datos, no solo con percepción del equipo.',
  },
  {
    title: 'Comportamiento por Contexto',
    icon: '📱',
    body: 'Segmentar la tasa de rebote por dispositivo (Mobile vs Desktop) y por fuente de tráfico. El contexto de uso define la tolerancia a formularios largos.',
  },
  {
    title: 'Pruebas de Usabilidad',
    icon: '🗣️',
    body: 'Ejecutar UX Research con usuarios reales. Validar por qué perciben ciertos campos como innecesarios y entender su modelo mental al buscar empleo.',
  },
  {
    title: 'Time to Value (TTV)',
    icon: '⏱️',
    body: 'Medir los tiempos de interacción actuales. ¿Cuánto tiempo cronometrado tarda un candidato desde que inicia hasta que recibe su primer valor (ej. una vacante)?',
  },
];
