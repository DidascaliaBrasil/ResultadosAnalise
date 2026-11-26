// Taxonomia Pedagógica das Intervenções Docentes em VR - Didascálias (PT / ES)

export const DIMENSIONS = {
  REFORCO_APOIO: {
    id: 'REFORCO_APOIO',
    name: 'Reforço & Suporte Pedagógico',
    nameEs: 'Refuerzo y Apoyo Pedagógico',
    shortName: 'Reforço & Suporte',
    shortNameEs: 'Refuerzo y Apoyo',
    color: '#3b82f6', // blue-500
    colorLight: 'rgba(59, 130, 246, 0.15)',
    description: 'Intervenções de encorajamento, validação e suporte cognitivo/pedagógico.',
    descriptionEs: 'Intervenciones de estímulo, validación y apoyo cognitivo/pedagógico.',
    intents: ['ElogioPositivo', 'DarApoio', 'IncentivarAutonomia', 'ExplicarNovamente', 'Perguntar']
  },
  MEDIACAO_CONFLITO: {
    id: 'MEDIACAO_CONFLITO',
    name: 'Mediação & Socioemocional',
    nameEs: 'Mediación y Socioemocional',
    shortName: 'Mediação Socioemocional',
    shortNameEs: 'Mediación Socioemocional',
    color: '#10b981', // emerald-500
    colorLight: 'rgba(16, 185, 129, 0.15)',
    description: 'Resolução não-punitiva de conflitos, desescalada e regulação emocional.',
    descriptionEs: 'Resolución no punitiva de conflictos, desescalada y regulación emocional.',
    intents: ['PegarMaterial', 'PararConflito', 'Acalmar', 'RegularEmocao', 'PromoverRespeito']
  },
  GESTAO_DISCIPLINAR: {
    id: 'GESTAO_DISCIPLINAR',
    name: 'Gestão Disciplinar & Limites',
    nameEs: 'Gestión Disciplinaria y Límites',
    shortName: 'Gestão Disciplinar',
    shortNameEs: 'Gestión Disciplinaria',
    color: '#ef4444', // red-500
    colorLight: 'rgba(239, 68, 68, 0.15)',
    description: 'Controle normativo, definição de limites claros, advertências e penalidades.',
    descriptionEs: 'Control normativo, definición de límites claros, advertencias y sanciones.',
    intents: ['EstabelecerLimites', 'Advertencia', 'Castigo', 'Expulsão', 'Sentarse', 'Silencio', 'PausarAula', 'Adiar']
  },
  DINAMICA_AULA: {
    id: 'DINAMICA_AULA',
    name: 'Dinâmica & Organização da Aula',
    nameEs: 'Dinámica y Organización del Aula',
    shortName: 'Dinâmica de Aula',
    shortNameEs: 'Dinámica del Aula',
    color: '#f59e0b', // amber-500
    colorLight: 'rgba(245, 158, 11, 0.15)',
    description: 'Direcionamento de atenção, movimentação de alunos e gestão do tempo de atividade.',
    descriptionEs: 'Orientación de la atención, movimiento de alumnos y gestión del tiempo de actividad.',
    intents: ['ChamarAluno', 'MoverAluno', 'TrocarAluno', 'TrocarAtividade', 'Trabalhar']
  },
  RITUAIS_SOCIAIS: {
    id: 'RITUAIS_SOCIAIS',
    name: 'Rituais Sociais & Acolhimento',
    nameEs: 'Rituales Sociales y Acogida',
    shortName: 'Rituais Sociais',
    shortNameEs: 'Rituales Sociales',
    color: '#8b5cf6', // purple-500
    colorLight: 'rgba(139, 92, 246, 0.15)',
    description: 'Acolhida inicial, cumprimentos formais e encerramento de convivência.',
    descriptionEs: 'Acogida inicial, saludos formales y cierre de convivencia.',
    intents: ['Saudações', 'Despedida']
  }
};

export const INTENT_DEFINITIONS = {
  ElogioPositivo: {
    label: 'Elogio Positivo',
    labelEs: 'Elogio Positivo',
    dimension: 'REFORCO_APOIO',
    desc: 'Elogiar postura ou acerto do aluno.',
    descEs: 'Elogiar la actitud o el acierto del alumno.'
  },
  DarApoio: {
    label: 'Dar Apoio',
    labelEs: 'Brindar Apoyo',
    dimension: 'REFORCO_APOIO',
    desc: 'Oferecer suporte individual e acolhimento.',
    descEs: 'Ofrecer apoyo individual y acompañamiento.'
  },
  IncentivarAutonomia: {
    label: 'Incentivar Autonomia',
    labelEs: 'Fomentar Autonomía',
    dimension: 'REFORCO_APOIO',
    desc: 'Estimular resolução independente pelo aluno.',
    descEs: 'Estimular la resolución independiente por parte del alumno.'
  },
  ExplicarNovamente: {
    label: 'Explicar Novamente',
    labelEs: 'Explicar Nuevamente',
    dimension: 'REFORCO_APOIO',
    desc: 'Reformular instruções pedagógicas.',
    descEs: 'Reformular instrucciones pedagógicas.'
  },
  Perguntar: {
    label: 'Perguntar',
    labelEs: 'Preguntar',
    dimension: 'REFORCO_APOIO',
    desc: 'Indagar sentimentos, dúvidas ou motivações.',
    descEs: 'Indagar sobre sentimientos, dudas o motivaciones.'
  },

  PegarMaterial: {
    label: 'Pegar Material',
    labelEs: 'Recoger Material',
    dimension: 'MEDIACAO_CONFLITO',
    desc: 'Intervir na disputa ou recolhimento de materiais.',
    descEs: 'Intervenir en la disputa o recogida de materiales.'
  },
  PararConflito: {
    label: 'Parar Conflito',
    labelEs: 'Detener Conflicto',
    dimension: 'MEDIACAO_CONFLITO',
    desc: 'Interromper atrito direto entre estudantes.',
    descEs: 'Interrumpir el roce directo entre estudiantes.'
  },
  Acalmar: {
    label: 'Acalmar',
    labelEs: 'Calmar',
    dimension: 'MEDIACAO_CONFLITO',
    desc: 'De-escalar tensão ou ansiedade no ambiente.',
    descEs: 'Desescalar la tensión o ansiedad en el ambiente.'
  },
  RegularEmocao: {
    label: 'Regular Emoção',
    labelEs: 'Regular Emoción',
    dimension: 'MEDIACAO_CONFLITO',
    desc: 'Ajudar aluno a reconhecer e modular emoções.',
    descEs: 'Ayudar al alumno a reconocer y modular sus emociones.'
  },
  PromoverRespeito: {
    label: 'Promover Respeito',
    labelEs: 'Promover Respeto',
    dimension: 'MEDIACAO_CONFLITO',
    desc: 'Reforçar cooperação e respeito mútuo.',
    descEs: 'Reforzar la cooperación y el respeto mutuo.'
  },

  EstabelecerLimites: {
    label: 'Estabelecer Limites',
    labelEs: 'Establecer Límites',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Delimitar regras comportamentais firmes.',
    descEs: 'Delimitar normas conductuales firmes.'
  },
  Advertencia: {
    label: 'Advertência',
    labelEs: 'Advertencia',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Aviso formal sobre comportamento inaceitável.',
    descEs: 'Aviso formal sobre comportamiento inaceptable.'
  },
  Castigo: {
    label: 'Castigo',
    labelEs: 'Castigo',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Aplicação de consequência punitiva.',
    descEs: 'Aplicación de una consecuencia punitiva.'
  },
  Expulsão: {
    label: 'Expulsão de Sala',
    labelEs: 'Expulsión del Aula',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Remoção temporária do aluno da sala de aula.',
    descEs: 'Retiro temporal del alumno del aula.'
  },
  Sentarse: {
    label: 'Pedir para Sentar',
    labelEs: 'Pedir que se Siente',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Comando direto para retorno à carteira.',
    descEs: 'Indicación directa para regresar al pupitre.'
  },
  Silencio: {
    label: 'Pedir Silêncio',
    labelEs: 'Pedir Silencio',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Comando para cessar ruído excessivo.',
    descEs: 'Indicación para cesar el ruido excesivo.'
  },
  PausarAula: {
    label: 'Pausar Aula',
    labelEs: 'Pausar Clase',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Interromper a aula para conter desordem.',
    descEs: 'Interrumpir la clase para contener el desorden.'
  },
  Adiar: {
    label: 'Adiar Discussão',
    labelEs: 'Posponer Discusión',
    dimension: 'GESTAO_DISCIPLINAR',
    desc: 'Postergar resolução do conflito para momento posterior.',
    descEs: 'Posponer la resolución del conflicto para otro momento.'
  },

  ChamarAluno: {
    label: 'Chamar Aluno',
    labelEs: 'Llamar al Alumno',
    dimension: 'DINAMICA_AULA',
    desc: 'Chamar pelo nome para recuperar atenção.',
    descEs: 'Llamar por su nombre para recuperar la atención.'
  },
  MoverAluno: {
    label: 'Mover Aluno de Lugar',
    labelEs: 'Cambiar de Lugar al Alumno',
    dimension: 'DINAMICA_AULA',
    desc: 'Trocar o aluno de carteira ou posição.',
    descEs: 'Cambiar al alumno de pupitre o posición.'
  },
  TrocarAluno: {
    label: 'Trocar Aluno em Foco',
    labelEs: 'Alternar Alumno en Foco',
    dimension: 'DINAMICA_AULA',
    desc: 'Alternar a fala ou atenção para outro estudante.',
    descEs: 'Alternar el turno o atención hacia otro estudiante.'
  },
  TrocarAtividade: {
    label: 'Trocar Atividade',
    labelEs: 'Cambiar Actividad',
    dimension: 'DINAMICA_AULA',
    desc: 'Alterar a tarefa proposta.',
    descEs: 'Cambiar la tarea propuesta.'
  },
  Trabalhar: {
    label: 'Conclamar ao Trabalho',
    labelEs: 'Exhortar a Trabajar',
    dimension: 'DINAMICA_AULA',
    desc: 'Orientar foco nas tarefas pedagógicas.',
    descEs: 'Orientar el enfoque hacia las tareas pedagógicas.'
  },

  Saudações: {
    label: 'Saudações',
    labelEs: 'Saludos',
    dimension: 'RITUAIS_SOCIAIS',
    desc: 'Acolhimento no início da aula.',
    descEs: 'Acogida al inicio de la clase.'
  },
  Despedida: {
    label: 'Despedida',
    labelEs: 'Despedida',
    dimension: 'RITUAIS_SOCIAIS',
    desc: 'Encerramento da sessão com a turma.',
    descEs: 'Cierre de la sesión con el grupo.'
  }
};

export function getDimensionForIntent(intentKey) {
  const item = INTENT_DEFINITIONS[intentKey];
  if (item && DIMENSIONS[item.dimension]) {
    return DIMENSIONS[item.dimension];
  }
  for (const dim of Object.values(DIMENSIONS)) {
    if (dim.intents.includes(intentKey)) return dim;
  }
  return {
    id: 'OUTROS',
    name: 'Outros',
    nameEs: 'Otros',
    shortName: 'Outros',
    shortNameEs: 'Otros',
    color: '#94a3b8',
    colorLight: 'rgba(148, 163, 184, 0.15)',
    description: 'Outras ações',
    descriptionEs: 'Otras acciones',
    intents: []
  };
}

export function getDimensionName(dimId, locale = 'pt', short = false) {
  const dim = DIMENSIONS[dimId];
  if (!dim) return locale === 'es' ? 'Otros' : 'Outros';
  if (locale === 'es') {
    return short ? dim.shortNameEs : dim.nameEs;
  }
  return short ? dim.shortName : dim.name;
}

export function getIntentLabel(intentKey, locale = 'pt') {
  const def = INTENT_DEFINITIONS[intentKey];
  if (!def) return intentKey;
  return locale === 'es' ? def.labelEs : def.label;
}

export function getIntentDescription(intentKey, locale = 'pt') {
  const def = INTENT_DEFINITIONS[intentKey];
  if (!def) return '';
  return locale === 'es' ? def.descEs : def.desc;
}
