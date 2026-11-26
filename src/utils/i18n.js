import { ref } from 'vue';

const STORAGE_KEY = 'didascalias_locale';
const SUPPORTED_LOCALES = ['pt', 'es'];

function getInitialLocale() {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LOCALES.includes(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return 'pt';
}

const locale = ref(getInitialLocale());

export const MESSAGES = {
  pt: {
    app: {
      pageTitle: 'Didascálias Analytics - Análise Pedagógica em Realidade Virtual',
      brandName: 'Didascálias',
      brandBadge: 'VR Analytics'
    },
    nav: {
      sectionAnalysis: 'Análise de Dados',
      sectionGovernance: 'Dados & Governança',
      comparison: 'Comparativo TEA × TDAH',
      intents: 'Quais Intents foram Usadas',
      profiles: 'Perfil por Professor',
      timeline: 'Linha do Tempo VR',
      table: 'Tabela de Dados & CSV',
      audit: 'Auditoria & Descartes',
      expandMenu: 'Expandir menu',
      collapseMenu: 'Recolher menu',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu',
      validSample: 'Amostra Ativa',
      sampleStatus: '{participants} prof. • {sessions} sessões'
    },
    topbar: {
      titles: {
        comparison: 'Comparativo Experimental: Sala TEA vs TDAH',
        intents: 'Detalhamento de Todas as 25 Intenções Docentes',
        profiles: 'Perfil Pedagógico Individual por Professor',
        timeline: 'Linha do Tempo das Sessões & Conflitos',
        table: 'Base de Dados Tabular das Simulações',
        audit: 'Auditoria Metodológica & Descartes'
      },
      exportBtn: 'Exportar',
      exportCsv: 'Planilha CSV (Excel & SPSS)',
      exportJson: 'Dataset Filtrado (JSON)',
      exportPdf: 'Imprimir / Salvar PDF',
      uploadJson: 'Upload JSON',
      uploadTitle: 'Carregar outro arquivo JSON',
      uploadError: 'Erro ao interpretar o arquivo JSON: {message}',
      themeLight: 'Modo Claro',
      themeDark: 'Modo Escuro',
      languageLabel: 'Idioma'
    },
    filters: {
      mobileToggle: 'Filtros',
      activeCount: '{count} ativo(s)',
      professor: 'Professor',
      allProfessors: 'Todos os Professores ({count})',
      professorOption: 'Prof. {code} ({intents} ações)',
      condition: 'Condição',
      allConditions: 'Todas',
      tea: 'TEA',
      tdah: 'TDAH',
      dimension: 'Dimensão',
      allDimensions: 'Todas as Dimensões',
      onlyNumeric: 'Apenas IDs Numéricos',
      clear: 'Limpar Filtros'
    },
    kpi: {
      validSubjects: 'Sujeitos Válidos',
      noSubjects: 'Nenhum sujeito filtrado',
      vrSessions: 'Sessões em VR',
      teaShort: 'TEA',
      tdahShort: 'TDAH',
      pedagogicalActions: 'Ações Pedagógicas',
      simulationTime: 'Tempo em Simulação',
      meanPerSession: 'Média: {min} min / sessão',
      actionCadence: 'Cadência de Ações',
      perMin: '/min',
      cleanSample: 'Amostra Limpa',
      validCount: '{count} Válidas',
      discardedCount: '{count} Descartadas'
    },
    comparison: {
      disciplineTitle: 'Gestão Disciplinar / Limites',
      disciplineHint: 'Expulsão e limites',
      mediationTitle: 'Mediação & Conflitos',
      mediationHint: 'Disputa de materiais',
      avgTimeTitle: 'Tempo Médio em Sala',
      avgTimeHint: 'Comparação de duração média',
      reinforcementTitle: 'Reforço & Suporte',
      reinforcementHint: 'Elogios e encorajamento',
      vs: 'vs',
      balanced: 'Equilibrado',
      moreInTea: '+{pct}% no TEA',
      moreInTdah: '+{pct}% no TDAH',
      longerInTdah: '+{pct}% mais longo no TDAH',
      longerInTea: '+{pct}% mais longo no TEA',
      noData: 'Sem dados no filtro atual',
      divergenceTitle: 'Quais Intents Fizeram a Diferença entre TEA e TDAH?',
      divergenceSubtitle: 'Ações individuais que ocorreram com exclusividade entre as duas salas no filtro atual',
      exclusiveTeaHeader: 'Ações Exclusivas do TEA (Somente no TEA)',
      exclusiveTdahHeader: 'Ações Exclusivas do TDAH (Somente no TDAH)',
      noExclusiveTea: 'Nenhuma ação exclusiva do TEA para este filtro.',
      noExclusiveTdah: 'Nenhuma ação exclusiva do TDAH para este filtro.',
      occurrenceSingular: 'ocorrência',
      occurrencePlural: 'ocorrências',
      radarTitle: 'Polígono de Dimensões Pedagógicas',
      radarSubtitle: 'Sobreposição do perfil comportamental médio',
      barsTitle: 'Intervenções por Professor (TEA vs TDAH)',
      barsSubtitle: 'Comparativo pareado dos professores nas duas salas',
      teaDatasetLabel: 'Sala TEA (Autismo)',
      tdahDatasetLabel: 'Sala TDAH (Hiperatividade)',
      teaIntentsLabel: 'Intenções no TEA',
      tdahIntentsLabel: 'Intenções no TDAH',
      profPrefix: 'Prof. {code}'
    },
    intents: {
      bannerTitle: 'Detalhamento Completo das 25 Intenções Docentes',
      bannerDesc: 'Comparação quantitativa direta de cada ação pedagógica executada nas simulações em Realidade Virtual.',
      allActions: 'Todas as Ações',
      occurrences: '{count} ocorrências',
      exclusiveTea: 'Exclusivas de TEA',
      exclusiveTeaSub: 'Ações presentes só no TEA',
      exclusiveTdah: 'Exclusivas de TDAH',
      exclusiveTdahSub: 'Ações presentes só no TDAH',
      presentInBoth: 'Presentes em Ambas',
      presentInBothSub: 'Compartilhadas entre salas',
      tableTitle: 'Tabela Comparativa Intent a Intent',
      listedCount: '{count} ações listadas',
      searchPlaceholder: 'Filtrar por nome ou descrição...',
      colAction: 'Ação / Intent Docente',
      colDimension: 'Dimensão Comportamental',
      colDistribution: 'Distribuição Visual (TEA vs TDAH)',
      colQtyTea: 'Qtd TEA',
      colQtyTdah: 'Qtd TDAH',
      colTotal: 'Total',
      colClassification: 'Classificação na Pesquisa',
      onlyTeaBadge: 'Apenas no TEA',
      onlyTdahBadge: 'Apenas no TDAH',
      bothBadge: 'Presente em Ambas',
      unusedBadge: 'Não Utilizada',
      emptyState: 'Nenhuma intenção encontrada para este filtro.'
    },
    profiles: {
      selectTeacher: 'Selecione o Professor para Visualização Individual:',
      teacherTitle: 'Professor {code}',
      actionsAndTime: '{intents} ações • {min} min',
      validSubjectBadge: 'Sujeito Válido da Pesquisa',
      facilitatorAndEmail: 'Facilitador: {facilitator} | E-mail: {email}',
      totalActions: 'Total de Ações',
      immersiveTime: 'Tempo Imersivo',
      avgCadence: 'Cadência Média',
      teaSessionBadge: 'Sessão em Sala TEA',
      tdahSessionBadge: 'Sessão em Sala TDAH',
      noSessionRecorded: 'Sem sessão registrada neste filtro',
      actionsInTea: 'Ações no TEA',
      actionsInTdah: 'Ações no TDAH',
      actionsPerMin: 'Ações / Minuto',
      actionsUsedInRoom: 'Ações Utilizadas nesta Sala ({count} tipos):',
      comparisonTitle: 'Comparação Direta: Quais Intents o Professor {code} Utilizou?',
      comparisonSubtitle: 'Tabela de confronto direto entre as ações tomadas na Sala TEA vs Sala TDAH por este professor',
      colIntent: 'Ação / Intent',
      colInTea: 'Na Sala TEA',
      colInTdah: 'Na Sala TDAH',
      colTotal: 'Total',
      colDifference: 'Diferença Comportamental',
      exclusiveTeaDiff: 'Exclusivo TEA (+{count})',
      exclusiveTdahDiff: 'Exclusivo TDAH (+{count})',
      balancedDiff: 'Equilibrado ({count})',
      moreTeaDiff: '+{count} no TEA',
      moreTdahDiff: '+{count} no TDAH',
      emptyParticipants: 'Nenhum professor corresponde aos filtros selecionados.',
      archetypes: {
        '157722': 'Estilo: Alta Intervenção & Diretivo',
        '157730': 'Estilo: Estruturante & Limites Firmes',
        '327727': 'Estilo: Adaptativo Situacional',
        '327723': 'Estilo: Observador & Intervenção Pontual',
        default: 'Sujeito da Pesquisa'
      }
    },
    timeline: {
      title: 'Linha do Tempo das Sessões & Eventos de Conflito',
      subtitle: 'Mapeamento cronológico das sessões experimentais e gatilhos disparados pelo Facilitador',
      conditionTea: 'Sala TEA (Autismo)',
      conditionTdah: 'Sala TDAH (Déficit de Atenção)',
      conditionOther: 'Outro',
      duration: 'Duração',
      totalIntents: 'Total de Intenções',
      cadence: 'Cadência',
      actionsPerMin: 'ações/min',
      facilitator: 'Facilitador',
      triggersTitle: 'Gatilhos & Comandos Disparados pelo Facilitador nesta Sala ({count}):',
      targetStudent: 'Aluno: {student}',
      teacherActions: 'Ações do Professor:',
      noActionsRecorded: 'Nenhuma ação registrada',
      dateNotProvided: 'Data não informada',
      emptyState: 'Nenhuma sessão encontrada para os filtros selecionados.',
      conflicts: {
        StartRoom: 'Início da Sessão (StartRoom)',
        EndRoom: 'Fim da Sessão (EndRoom)',
        TakeMaterialAll: 'Gatilho: Aluno Tomando Material de Todos (Disputa)',
        StandUpConflict: 'Gatilho: Aluno Levantando / Confronto em Pé',
        ResetSingleStudent: 'Reset Comportamental do Aluno',
        TextToSpeech: 'Comunicação Facilitador (TTS)'
      }
    },
    table: {
      title: 'Base de Dados Tabular das Sessões',
      showingCount: 'Mostrando {count} registros filtrados',
      searchPlaceholder: 'Buscar por ID, sala, facilitador...',
      allConditions: 'Todas as Condições',
      onlyTea: 'Apenas TEA',
      onlyTdah: 'Apenas TDAH',
      exportCsv: 'Exportar CSV',
      exportJson: 'Exportar JSON',
      colSession: 'Sessão',
      colParticipant: 'Participante',
      colCondition: 'Condição',
      colRoom: 'Sala de Simulação',
      colDuration: 'Duração',
      colActions: 'Ações',
      colRate: 'Taxa/min',
      colStatus: 'Validação',
      colAction: 'Detalhes',
      facilitatorLabel: 'Facilitador: {name}',
      validBadge: 'Válido',
      discardedBadge: 'Descartado',
      hideBtn: 'Ocultar',
      detailsBtn: 'Detalhes',
      detailTitle: 'Detalhamento das Ações do Professor nesta Sessão:',
      dimDistribution: 'Distribuição por Dimensão:',
      dimReinforcement: 'Reforço',
      dimMediation: 'Mediação',
      dimDiscipline: 'Disciplina',
      dimDynamics: 'Dinâmica',
      dimRituals: 'Rituais',
      specificIntents: 'Intenções Específicas:',
      noIntentsRecorded: 'Nenhuma intenção pedagógica registrada (0).',
      emptyState: 'Nenhuma sessão encontrada para os critérios de busca.'
    },
    audit: {
      methodologyBadge: 'Critério de Rigor Metodológico',
      regexBadge: 'Regex: /^\\d+$/',
      title: 'Auditoria de Dados & Controle de Validação',
      description: 'Para garantir a validade científica da pesquisa em Realidade Virtual, foram segregados os dados reais de simulação dos registros de teste de desenvolvimento. Apenas sujeitos com identificadores numéricos no campo nome constituem a amostra experimental válida.',
      validSubjectsBox: 'Sujeitos Válidos Identificados',
      pairedSessionsBox: 'Sessões Experimentais Válidas',
      pairedSessionsSub: '{tea} TEA + {tdah} TDAH ({intents} intenções)',
      nominalUsersBox: 'Usuários Nominais Descartados',
      nominalUsersSub: 'Contas da equipe e desenvolvedores',
      discardedSessionsBox: 'Sessões Descartadas',
      discardedSessionsSub: 'Sessões piloto / 0 intenções',
      discardedTableTitle: 'Sessões Descartadas (Piloto & Testes)',
      discardedTableSubtitle: 'Registros excluídos do cálculo das métricas científicas',
      colSession: 'Sessão',
      colUserParticipant: 'Usuário / Participante',
      colDuration: 'Duração',
      colIntents: 'Intenções',
      colDiscardReason: 'Motivo do Descarte',
      reasons: {
        test_zero_intents: 'Sessão de teste (0 intenções) com desenvolvedor',
        nominal_user: 'Usuário nominal (não-numérico)'
      },
      hardwareTitle: 'Hardware de VR & Dispositivos Registrados',
      hardwareSubtitle: 'Headsets mapeados nas instituições de pesquisa',
      registryPrefix: 'Registro: {date} - {institution}',
      controlStationLenovo: 'Lenovo 83F1 (Estação de Controle)',
      usersInventoryTitle: 'Inventário Completo de Usuários Cadastrados',
      usersInventorySubtitle: 'Auditoria de todas as {count} contas presentes no arquivo JSON',
      colShortId: 'ID Curto',
      colRegisteredName: 'Nome no Cadastro',
      colEmail: 'E-mail',
      colFormat: 'Formato',
      colLinkedSessions: 'Sessões Vinculadas',
      colResearchStatus: 'Status na Pesquisa',
      unnamed: 'Não informado',
      numericFormat: 'Numérico',
      nominalFormat: 'Nominal / Texto',
      statuses: {
        valid_with_sessions: 'Válido (Com Sessões)',
        numeric_no_session: 'Numérico (Sem Sessão)',
        discarded_nominal: 'Descartado (Usuário Nominal/Teste)'
      }
    },
    csv: {
      defaultFilename: 'didascalias_dados_filtrados.csv',
      jsonFilename: 'didascalias_dados_filtrados.json',
      tableFilename: 'didascalias_export_pesquisa.csv',
      tableJsonFilename: 'didascalias_export_pesquisa.json',
      headers: {
        sessionId: 'Sessao_ID',
        condition: 'Condicao_Experimental',
        participantCode: 'Participante_Codigo',
        participantId: 'Participante_ID',
        email: 'Email',
        durationSec: 'Duracao_Segundos',
        durationMin: 'Duracao_Minutos',
        totalIntents: 'Total_Intencoes',
        ratePerMin: 'Taxa_Intencoes_Minuto',
        roomName: 'Sala_Nome',
        facilitator: 'Facilitador',
        startDate: 'Data_Inicio',
        dimReinforcement: 'Dim_Reforco_Apoio',
        dimMediation: 'Dim_Mediacao_Conflito',
        dimDiscipline: 'Dim_Gestao_Disciplinar',
        dimDynamics: 'Dim_Dinamica_Aula',
        dimRituals: 'Dim_Rituais_Sociais'
      }
    }
  },
  es: {
    app: {
      pageTitle: 'Didascálias Analytics - Análisis Pedagógico en Realidad Virtual',
      brandName: 'Didascálias',
      brandBadge: 'VR Analytics'
    },
    nav: {
      sectionAnalysis: 'Análisis de Datos',
      sectionGovernance: 'Datos y Gobernanza',
      comparison: 'Comparativo TEA × TDAH',
      intents: 'Qué Intents se Usaron',
      profiles: 'Perfil por Docente',
      timeline: 'Línea de Tiempo VR',
      table: 'Tabla de Datos y CSV',
      audit: 'Auditoría y Descartes',
      expandMenu: 'Expandir menú',
      collapseMenu: 'Contraer menú',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú',
      validSample: 'Muestra Activa',
      sampleStatus: '{participants} doc. • {sessions} sesiones'
    },
    topbar: {
      titles: {
        comparison: 'Comparativo Experimental: Aula TEA vs TDAH',
        intents: 'Detalle de las 25 Intenciones Docentes',
        profiles: 'Perfil Pedagógico Individual por Docente',
        timeline: 'Línea de Tiempo de Sesiones y Conflictos',
        table: 'Base de Datos Tabular de las Simulaciones',
        audit: 'Auditoría Metodológica y Descartes'
      },
      exportBtn: 'Exportar',
      exportCsv: 'Hoja CSV (Excel y SPSS)',
      exportJson: 'Dataset Filtrado (JSON)',
      exportPdf: 'Imprimir / Guardar PDF',
      uploadJson: 'Subir JSON',
      uploadTitle: 'Cargar otro archivo JSON',
      uploadError: 'Error al interpretar el archivo JSON: {message}',
      themeLight: 'Modo Claro',
      themeDark: 'Modo Oscuro',
      languageLabel: 'Idioma'
    },
    filters: {
      mobileToggle: 'Filtros',
      activeCount: '{count} activo(s)',
      professor: 'Docente',
      allProfessors: 'Todos los Docentes ({count})',
      professorOption: 'Doc. {code} ({intents} acciones)',
      condition: 'Condición',
      allConditions: 'Todas',
      tea: 'TEA',
      tdah: 'TDAH',
      dimension: 'Dimensión',
      allDimensions: 'Todas las Dimensiones',
      onlyNumeric: 'Solo IDs Numéricos',
      clear: 'Limpiar Filtros'
    },
    kpi: {
      validSubjects: 'Sujetos Válidos',
      noSubjects: 'Ningún sujeto filtrado',
      vrSessions: 'Sesiones en VR',
      teaShort: 'TEA',
      tdahShort: 'TDAH',
      pedagogicalActions: 'Acciones Pedagógicas',
      simulationTime: 'Tiempo en Simulación',
      meanPerSession: 'Media: {min} min / sesión',
      actionCadence: 'Cadencia de Acciones',
      perMin: '/min',
      cleanSample: 'Muestra Limpia',
      validCount: '{count} Válidas',
      discardedCount: '{count} Descartadas'
    },
    comparison: {
      disciplineTitle: 'Gestión Disciplinaria / Límites',
      disciplineHint: 'Expulsión y límites',
      mediationTitle: 'Mediación y Conflictos',
      mediationHint: 'Disputa de materiales',
      avgTimeTitle: 'Tiempo Medio en Aula',
      avgTimeHint: 'Comparación de duración media',
      reinforcementTitle: 'Refuerzo y Apoyo',
      reinforcementHint: 'Elogios y estímulo',
      vs: 'vs',
      balanced: 'Equilibrado',
      moreInTea: '+{pct}% en TEA',
      moreInTdah: '+{pct}% en TDAH',
      longerInTdah: '+{pct}% más largo en TDAH',
      longerInTea: '+{pct}% más largo en TEA',
      noData: 'Sin datos en el filtro actual',
      divergenceTitle: '¿Qué Intents Marcaron la Diferencia entre TEA y TDAH?',
      divergenceSubtitle: 'Acciones individuales que ocurrieron de forma exclusiva entre ambas aulas en el filtro actual',
      exclusiveTeaHeader: 'Acciones Exclusivas de TEA (Solo en TEA)',
      exclusiveTdahHeader: 'Acciones Exclusivas de TDAH (Solo en TDAH)',
      noExclusiveTea: 'No hay acciones exclusivas de TEA para este filtro.',
      noExclusiveTdah: 'No hay acciones exclusivas de TDAH para este filtro.',
      occurrenceSingular: 'ocurrencia',
      occurrencePlural: 'ocurrencias',
      radarTitle: 'Polígono de Dimensiones Pedagógicas',
      radarSubtitle: 'Superposición del perfil conductual medio',
      barsTitle: 'Intervenciones por Docente (TEA vs TDAH)',
      barsSubtitle: 'Comparativo pareado de los docentes en ambas aulas',
      teaDatasetLabel: 'Aula TEA (Autismo)',
      tdahDatasetLabel: 'Aula TDAH (Hiperactividad)',
      teaIntentsLabel: 'Intenciones en TEA',
      tdahIntentsLabel: 'Intenciones en TDAH',
      profPrefix: 'Doc. {code}'
    },
    intents: {
      bannerTitle: 'Detalle Completo de las 25 Intenciones Docentes',
      bannerDesc: 'Comparación cuantitativa directa de cada acción pedagógica ejecutada en las simulaciones en Realidad Virtual.',
      allActions: 'Todas las Acciones',
      occurrences: '{count} ocurrencias',
      exclusiveTea: 'Exclusivas de TEA',
      exclusiveTeaSub: 'Acciones presentes solo en TEA',
      exclusiveTdah: 'Exclusivas de TDAH',
      exclusiveTdahSub: 'Acciones presentes solo en TDAH',
      presentInBoth: 'Presentes en Ambas',
      presentInBothSub: 'Compartidas entre aulas',
      tableTitle: 'Tabla Comparativa Intent por Intent',
      listedCount: '{count} acciones listadas',
      searchPlaceholder: 'Filtrar por nombre o descripción...',
      colAction: 'Acción / Intent Docente',
      colDimension: 'Dimensión Conductual',
      colDistribution: 'Distribución Visual (TEA vs TDAH)',
      colQtyTea: 'Cant. TEA',
      colQtyTdah: 'Cant. TDAH',
      colTotal: 'Total',
      colClassification: 'Clasificación en el Estudio',
      onlyTeaBadge: 'Solo en TEA',
      onlyTdahBadge: 'Solo en TDAH',
      bothBadge: 'Presente en Ambas',
      unusedBadge: 'No Utilizada',
      emptyState: 'No se encontró ninguna intención para este filtro.'
    },
    profiles: {
      selectTeacher: 'Seleccione el Docente para Visualización Individual:',
      teacherTitle: 'Docente {code}',
      actionsAndTime: '{intents} acciones • {min} min',
      validSubjectBadge: 'Sujeto Válido del Estudio',
      facilitatorAndEmail: 'Facilitador: {facilitator} | Correo: {email}',
      totalActions: 'Total de Acciones',
      immersiveTime: 'Tiempo Inmersivo',
      avgCadence: 'Cadencia Media',
      teaSessionBadge: 'Sesión en Aula TEA',
      tdahSessionBadge: 'Sesión en Aula TDAH',
      noSessionRecorded: 'Sin sesión registrada en este filtro',
      actionsInTea: 'Acciones en TEA',
      actionsInTdah: 'Acciones en TDAH',
      actionsPerMin: 'Acciones / Minuto',
      actionsUsedInRoom: 'Acciones Utilizadas en esta Aula ({count} tipos):',
      comparisonTitle: 'Comparación Directa: ¿Qué Intents Utilizó el Docente {code}?',
      comparisonSubtitle: 'Tabla de contraste directo entre las acciones realizadas en el Aula TEA vs Aula TDAH por este docente',
      colIntent: 'Acción / Intent',
      colInTea: 'En Aula TEA',
      colInTdah: 'En Aula TDAH',
      colTotal: 'Total',
      colDifference: 'Diferencia Conductual',
      exclusiveTeaDiff: 'Exclusivo TEA (+{count})',
      exclusiveTdahDiff: 'Exclusivo TDAH (+{count})',
      balancedDiff: 'Equilibrado ({count})',
      moreTeaDiff: '+{count} en TEA',
      moreTdahDiff: '+{count} en TDAH',
      emptyParticipants: 'Ningún docente coincide con los filtros seleccionados.',
      archetypes: {
        '157722': 'Estilo: Alta Intervención y Directivo',
        '157730': 'Estilo: Estructurante y Límites Firmes',
        '327727': 'Estilo: Adaptativo Situacional',
        '327723': 'Estilo: Observador e Intervención Puntual',
        default: 'Sujeto del Estudio'
      }
    },
    timeline: {
      title: 'Línea de Tiempo de Sesiones y Eventos de Conflicto',
      subtitle: 'Mapeo cronológico de las sesiones experimentales y disparadores ejecutados por el Facilitador',
      conditionTea: 'Aula TEA (Autismo)',
      conditionTdah: 'Aula TDAH (Déficit de Atención)',
      conditionOther: 'Otro',
      duration: 'Duración',
      totalIntents: 'Total de Intenciones',
      cadence: 'Cadencia',
      actionsPerMin: 'acciones/min',
      facilitator: 'Facilitador',
      triggersTitle: 'Disparadores y Comandos Ejecutados por el Facilitador en esta Aula ({count}):',
      targetStudent: 'Alumno: {student}',
      teacherActions: 'Acciones del Docente:',
      noActionsRecorded: 'Ninguna acción registrada',
      dateNotProvided: 'Fecha no informada',
      emptyState: 'No se encontró ninguna sesión para los filtros seleccionados.',
      conflicts: {
        StartRoom: 'Inicio de Sesión (StartRoom)',
        EndRoom: 'Fin de Sesión (EndRoom)',
        TakeMaterialAll: 'Disparador: Alumno Quitando Material a Todos (Disputa)',
        StandUpConflict: 'Disparador: Alumno Levantándose / Confrontación de Pie',
        ResetSingleStudent: 'Reinicio Conductual del Alumno',
        TextToSpeech: 'Comunicación del Facilitador (TTS)'
      }
    },
    table: {
      title: 'Base de Datos Tabular de las Sesiones',
      showingCount: 'Mostrando {count} registros filtrados',
      searchPlaceholder: 'Buscar por ID, aula, facilitador...',
      allConditions: 'Todas las Condiciones',
      onlyTea: 'Solo TEA',
      onlyTdah: 'Solo TDAH',
      exportCsv: 'Exportar CSV',
      exportJson: 'Exportar JSON',
      colSession: 'Sesión',
      colParticipant: 'Participante',
      colCondition: 'Condición',
      colRoom: 'Aula de Simulación',
      colDuration: 'Duración',
      colActions: 'Acciones',
      colRate: 'Tasa/min',
      colStatus: 'Validación',
      colAction: 'Detalles',
      facilitatorLabel: 'Facilitador: {name}',
      validBadge: 'Válido',
      discardedBadge: 'Descartado',
      hideBtn: 'Ocultar',
      detailsBtn: 'Detalles',
      detailTitle: 'Detalle de las Acciones del Docente en esta Sesión:',
      dimDistribution: 'Distribución por Dimensión:',
      dimReinforcement: 'Refuerzo',
      dimMediation: 'Mediación',
      dimDiscipline: 'Disciplina',
      dimDynamics: 'Dinámica',
      dimRituals: 'Rituales',
      specificIntents: 'Intenciones Específicas:',
      noIntentsRecorded: 'Ninguna intención pedagógica registrada (0).',
      emptyState: 'No se encontró ninguna sesión para los criterios de búsqueda.'
    },
    audit: {
      methodologyBadge: 'Criterio de Rigor Metodológico',
      regexBadge: 'Regex: /^\\d+$/',
      title: 'Auditoría de Datos y Control de Validación',
      description: 'Para garantizar la validez científica de la investigación en Realidad Virtual, se segregaron los datos reales de simulación de los registros de prueba de desarrollo. Solo los sujetos con identificadores numéricos en el campo nombre constituyen la muestra experimental válida.',
      validSubjectsBox: 'Sujetos Válidos Identificados',
      pairedSessionsBox: 'Sesiones Experimentales Válidas',
      pairedSessionsSub: '{tea} TEA + {tdah} TDAH ({intents} intenciones)',
      nominalUsersBox: 'Usuarios Nominales Descartados',
      nominalUsersSub: 'Cuentas del equipo y desarrolladores',
      discardedSessionsBox: 'Sesiones Descartadas',
      discardedSessionsSub: 'Sesiones piloto / 0 intenciones',
      discardedTableTitle: 'Sesiones Descartadas (Piloto y Pruebas)',
      discardedTableSubtitle: 'Registros excluidos del cálculo de las métricas científicas',
      colSession: 'Sesión',
      colUserParticipant: 'Usuario / Participante',
      colDuration: 'Duración',
      colIntents: 'Intenciones',
      colDiscardReason: 'Motivo del Descarte',
      reasons: {
        test_zero_intents: 'Sesión de prueba (0 intenciones) con desarrollador',
        nominal_user: 'Usuario nominal (no numérico)'
      },
      hardwareTitle: 'Hardware de VR y Dispositivos Registrados',
      hardwareSubtitle: 'Visores mapeados en las instituciones de investigación',
      registryPrefix: 'Registro: {date} - {institution}',
      controlStationLenovo: 'Lenovo 83F1 (Estación de Control)',
      usersInventoryTitle: 'Inventario Completo de Usuarios Registrados',
      usersInventorySubtitle: 'Auditoría de las {count} cuentas presentes en el archivo JSON',
      colShortId: 'ID Corto',
      colRegisteredName: 'Nombre en el Registro',
      colEmail: 'Correo',
      colFormat: 'Formato',
      colLinkedSessions: 'Sesiones Vinculadas',
      colResearchStatus: 'Estado en el Estudio',
      unnamed: 'No informado',
      numericFormat: 'Numérico',
      nominalFormat: 'Nominal / Texto',
      statuses: {
        valid_with_sessions: 'Válido (Con Sesiones)',
        numeric_no_session: 'Numérico (Sin Sesión)',
        discarded_nominal: 'Descartado (Usuario Nominal/Prueba)'
      }
    },
    csv: {
      defaultFilename: 'didascalias_datos_filtrados.csv',
      jsonFilename: 'didascalias_datos_filtrados.json',
      tableFilename: 'didascalias_export_investigacion.csv',
      tableJsonFilename: 'didascalias_export_investigacion.json',
      headers: {
        sessionId: 'Sesion_ID',
        condition: 'Condicion_Experimental',
        participantCode: 'Participante_Codigo',
        participantId: 'Participante_ID',
        email: 'Correo',
        durationSec: 'Duracion_Segundos',
        durationMin: 'Duracion_Minutos',
        totalIntents: 'Total_Intenciones',
        ratePerMin: 'Tasa_Intenciones_Minuto',
        roomName: 'Aula_Nombre',
        facilitator: 'Facilitador',
        startDate: 'Fecha_Inicio',
        dimReinforcement: 'Dim_Refuerzo_Apoyo',
        dimMediation: 'Dim_Mediacion_Conflicto',
        dimDiscipline: 'Dim_Gestion_Disciplinaria',
        dimDynamics: 'Dim_Dinamica_Aula',
        dimRituals: 'Dim_Rituales_Sociales'
      }
    }
  }
};

function applyDocumentLocale(lang) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang === 'es' ? 'es-ES' : 'pt-BR';
    document.title = MESSAGES[lang]?.app?.pageTitle || MESSAGES.pt.app.pageTitle;
  }
}

applyDocumentLocale(locale.value);

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function setLocale(lang) {
  if (!SUPPORTED_LOCALES.includes(lang)) return;
  locale.value = lang;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }
  applyDocumentLocale(lang);
}

export function t(key, params = {}) {
  const currentPack = MESSAGES[locale.value] || MESSAGES.pt;
  let value = resolveKey(currentPack, key);
  if (value === undefined) {
    value = resolveKey(MESSAGES.pt, key);
  }
  if (typeof value !== 'string') {
    return key;
  }
  return value.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : `{${k}}`));
}

export function formatDateTime(isoString) {
  if (!isoString) return t('timeline.dateNotProvided');
  try {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleString(locale.value === 'es' ? 'es-ES' : 'pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short'
    });
  } catch {
    return isoString;
  }
}

export function useI18n() {
  return {
    locale,
    setLocale,
    t,
    formatDateTime
  };
}
