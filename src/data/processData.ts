export type MainView = 'map-old' | 'map-new' | 'flowcharts' | 'compare';
export type NewScenario = 'ok' | 'fix' | 'exp';
export type BrandMode = 'stillos' | 'mack';

export type FlowchartId = 'old' | 'reg' | 'rev';
export type RegPathMode = 'ok' | 'fix' | 'blk';
export type RevPathMode = 'ok' | 'fix' | 'exp';

export interface MapStop {
  id: number;
  x: string;
  y: string;
  bx: string;
  by: string;
  label: string;
  stepText: string;
  ownerTag: string;
  tone: 'neutral' | 'warn' | 'danger' | 'ok';
  title: string;
  description: string;
  footerLeft: string;
  footerRight: string;
  progressPct: number;
}

export const OLD_MAP_STOPS: MapStop[] = [
  {
    id: 1,
    x: '9.8%',
    y: '63%',
    bx: '13%',
    by: '9%',
    label: 'Forms & Excel',
    stepText: 'Parada 1 de 5',
    ownerTag: 'Operação',
    tone: 'neutral',
    title: 'Coleta no Google Forms & Excel',
    description:
      'As respostas chegam fora do sistema. A equipe exporta para Excel, leva ao servidor local, limpa os dados e separa a base de relatórios da base das fichas.',
    footerLeft: 'Etapas 01–03',
    footerRight: 'Sem trava por contrato',
    progressPct: 20,
  },
  {
    id: 2,
    x: '29.5%',
    y: '31%',
    bx: '32%',
    by: '47%',
    label: 'Banco de Dados (BD)',
    stepText: 'Parada 2 de 5',
    ownerTag: 'Manipulação BD',
    tone: 'warn',
    title: 'Intervenções Diretas no Banco de Dados',
    description:
      'Dados são importados manualmente em tabela temporária, extraídos via VIEW/SELECT e reimportados diretamente para TAB_FICHAS_IDENTIFICACAO.',
    footerLeft: 'Etapas 04–07',
    footerRight: 'Alto manuseio direto em BD',
    progressPct: 40,
  },
  {
    id: 3,
    x: '50.4%',
    y: '66%',
    bx: '35%',
    by: '9%',
    label: 'JSON & FastStone',
    stepText: 'Parada 3 de 5',
    ownerTag: 'PC Local',
    tone: 'neutral',
    title: 'JSON, Download & FastStone Photo Resizer',
    description:
      'Exporta planilhas auxiliares, converte Excel em JSON, roda baixaFotos2023Heic e redimensiona todas as imagens em lote em ferramenta local.',
    footerLeft: 'Etapas 08–10',
    footerRight: 'Ferramentas locais isoladas',
    progressPct: 65,
  },
  {
    id: 4,
    x: '71.4%',
    y: '31%',
    bx: '52%',
    by: '47%',
    label: 'Carga Única (TI)',
    stepText: 'Parada 4 de 5',
    ownerTag: 'Código via TI',
    tone: 'warn',
    title: 'Visual Studio 2019 & Carga Única pelo TI',
    description:
      'Fichas geradas localmente e script imp_formando.php rodado manualmente via código pelo TI — apenas 1 vez ao final do lote para não duplicar/triplicar registros.',
    footerLeft: 'Etapas 11–13',
    footerRight: 'Portão de lote único',
    progressPct: 85,
  },
  {
    id: 5,
    x: '90.2%',
    y: '63%',
    bx: '56%',
    by: '9%',
    label: 'Sistema da Foto',
    stepText: 'Parada 5 de 5',
    ownerTag: 'Fim do Lote',
    tone: 'ok',
    title: 'Formandos Disponíveis no Sistema da Foto',
    description:
      'Somente após concluir todas as 13 etapas manuais e fechar o lote inteiro é que as fichas ficavam disponíveis no Sistema da Foto.',
    footerLeft: 'Resultado Final',
    footerRight: 'Liberação apenas ao fim',
    progressPct: 100,
  },
];

export interface NewMapStop extends MapStop {
  slaTitle: string;
  slaDesc: string;
  slaStatus: string;
  slaTone: 'ok' | 'warn' | 'danger';
}

export function getNewMapStop(
  stepId: number,
  scenario: NewScenario,
  brand: BrandMode
): NewMapStop {
  const brandLabel = brand === 'mack' ? 'Mackenzie (Final F)' : 'Stillos';

  const stops: Record<number, NewMapStop> = {
    1: {
      id: 1,
      x: '9.8%',
      y: '63%',
      bx: '13%',
      by: '9%',
      label: brand === 'mack' ? 'Link (Mackenzie)' : 'Link (Stillos)',
      stepText: 'Parada 1 de 5',
      ownerTag: 'Sem Senha',
      tone: 'ok',
      title: 'Gerencial Fotos & Link da Turma',
      description:
        'A gestão libera o link por produção e contrato. O formando acessa sem senha, confirma o contrato e informa dados, consentimento e foto.',
      footerLeft: 'Marca dinâmica automática',
      footerRight: `Marca: ${brandLabel}`,
      progressPct: 20,
      slaTitle: 'Entrada Guiada',
      slaDesc: 'Links delimitam exatamente os contratos liberados pelo Gerencial.',
      slaStatus: brandLabel,
      slaTone: 'ok',
    },
    2: {
      id: 2,
      x: '29.5%',
      y: '31%',
      bx: '32%',
      by: '47%',
      label: 'Validação Portal',
      stepText: 'Parada 2 de 5',
      ownerTag: 'Validação',
      tone: 'ok',
      title: 'Validação Imediata no Envio',
      description:
        'Antes de gravar, o portal valida obrigatoriedade dos campos, formato da foto e unicidade do CPF por contrato, bloqueando erro na origem.',
      footerLeft: 'Bloqueia erro na entrada',
      footerRight: `Marca: ${brandLabel}`,
      progressPct: 40,
      slaTitle: 'Qualidade dos Dados',
      slaDesc: 'Nenhuma planilha de limpeza posterior é necessária.',
      slaStatus: 'Validado',
      slaTone: 'ok',
    },
    3: {
      id: 3,
      x: '50.4%',
      y: '66%',
      bx: '35%',
      by: '9%',
      label: 'stillos3 + Foto',
      stepText: 'Parada 3 de 5',
      ownerTag: 'Automático',
      tone: 'ok',
      title: 'Gravação Direta no stillos3 + Pasta Privada',
      description:
        'Cria ficha, endereço e dados com a sequência oficial do Gerencial, salva a imagem em pasta privada e notifica a equipe. Zero intervenção do TI.',
      footerLeft: 'Substitui carga manual & BD',
      footerRight: 'stillos3 em tempo real',
      progressPct: 65,
      slaTitle: 'Integração Contínua',
      slaDesc: 'Fim da espera de fechamento de lote e de scripts manuais do TI.',
      slaStatus: 'stillos3 integrado',
      slaTone: 'ok',
    },
    4: {
      id: 4,
      x: '71.4%',
      y: '31%',
      bx: '51%',
      by: '47%',
      label: 'Conferência (15s)',
      stepText: 'Parada 4 de 5',
      ownerTag: 'Análise Humana',
      tone: 'neutral',
      title: 'Fila por Contrato & Conferência (15s)',
      description:
        'A aba Formandos consulta atualizações a cada 15s. A equipe analisa a foto mantendo acesso simultâneo aos demais formandos do contrato.',
      footerLeft: 'Decisão humana preservada',
      footerRight: 'Radar automático 15s',
      progressPct: 85,
      slaTitle: 'Monitoramento Contínuo',
      slaDesc: 'Notificação automática na chegada de inscrições ou trocas de foto.',
      slaStatus: 'Radar 15s',
      slaTone: 'ok',
    },
  };

  if (stepId <= 4) {
    return stops[stepId];
  }

  if (scenario === 'ok') {
    return {
      id: 5,
      x: '90.2%',
      y: '63%',
      bx: '56%',
      by: '9%',
      label: 'Emissão (2 / A4)',
      stepText: 'Parada 5 de 5',
      ownerTag: 'Aprovada',
      tone: 'ok',
      title: 'Ficha Aprovada & Emissão em Massa (A4)',
      description:
        'Portal registra aprovação, envia e-mail ao formando e libera emissão em massa (2 fichas por folha A4) + exportação organizada de fotos por contrato.',
      footerLeft: 'Pronto para produção',
      footerRight: '2 fichas / folha A4',
      progressPct: 100,
      slaTitle: 'Produção Liberada',
      slaDesc: 'Zero scripts, zero FastStone e zero Visual Studio.',
      slaStatus: '2 Fichas / A4',
      slaTone: 'ok',
    };
  }

  if (scenario === 'fix') {
    return {
      id: 5,
      x: '71.4%',
      y: '31%',
      bx: '53%',
      by: '9%',
      label: 'Troca Foto (1h)',
      stepText: 'Parada 5 de 5 (Correção)',
      ownerTag: 'Prazo 1h',
      tone: 'warn',
      title: 'Reenvio de Foto no Prazo (Mesma Ficha)',
      description:
        'Foto reprovada envia e-mail com logo Stillos e link válido por 1h. Ao reenviar no prazo, substitui a foto na mesma ficha e avisa "Nova foto recebida".',
      footerLeft: 'Retorna à fila sem duplicar',
      footerRight: 'Mesma ficha original',
      progressPct: 100,
      slaTitle: 'Reenvio Vinculado',
      slaDesc: 'Cadastro original no stillos3 é mantido intacto sem duplicidade.',
      slaStatus: 'Foto atualizada',
      slaTone: 'ok',
    };
  }

  return {
    id: 5,
    x: '90.2%',
    y: '63%',
    bx: '55%',
    by: '9%',
    label: 'Prazo Expirado',
    stepText: 'Parada 5 de 5 (Expirado)',
    ownerTag: 'Expirado (>1h)',
    tone: 'danger',
    title: 'Prazo de 1 Hora Expirado',
    description:
      'Se o formando não enviar a nova foto dentro de 1 hora, o link fica inválido, a rotina cancela o cadastro pendente e ele solicita um novo acesso.',
    footerLeft: 'Governança de links',
    footerRight: 'Cadastro pendente cancelado',
    progressPct: 100,
    slaTitle: 'Link Invalidado',
    slaDesc: 'Segurança e limpeza automática de pendências vencidas.',
    slaStatus: 'Cancelado (>1h)',
    slaTone: 'danger',
  };
}

/* =========================================================================
   FLOWCHARTS DATA (ALL 3 COMPLETE FLOWCHARTS)
========================================================================= */

export interface FlowNodeDef {
  id: string;
  num: string;
  tag: string;
  tagTone: 'neutral' | 'ti' | 'dec' | 'ok' | 'err';
  variant: 'default' | 'decision' | 'success' | 'warn' | 'danger';
  title: string;
  subtitle: string;
  codeToken?: string;
  balloonNum: string;
  balloonTitle: string;
  balloonText: string;
  balloonFoot: string;
  branchNote?: { label: string; text: string };
}

export interface FlowEdgeDef {
  from: string;
  to: string;
  label?: string;
  kind?: 'default' | 'yes' | 'no';
  curveHint?: 'curve-top' | 'curve-left';
}

export const OLD_FLOW_NODES: FlowNodeDef[] = [
  {
    id: 'old-n1',
    num: '01',
    tag: 'Formulário',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Coletar no Google Forms',
    subtitle: 'Receber as respostas do formulário externo.',
    balloonNum: 'Etapa 01 / 13',
    balloonTitle: 'Coleta no Google Forms',
    balloonText:
      'Os formandos respondiam a um formulário isolado, sem vínculo com o contrato no Gerencial Fotos e sem validação automática de CPF.',
    balloonFoot: 'Dados soltos fora do sistema',
  },
  {
    id: 'old-n2',
    num: '02',
    tag: 'Excel',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Importar dados em Excel',
    subtitle: 'Levar planilha para o servidor local.',
    balloonNum: 'Etapa 02 / 13',
    balloonTitle: 'Importar Dados em Excel',
    balloonText:
      'A equipe precisava baixar as respostas em planilha e levá-las manualmente para o servidor local antes de iniciar o tratamento.',
    balloonFoot: 'Transporte manual de arquivos',
  },
  {
    id: 'old-n3',
    num: '03',
    tag: 'Manual',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Tratar e limpar os dados',
    subtitle: 'Separar o relatório da base para fichas.',
    balloonNum: 'Etapa 03 / 13',
    balloonTitle: 'Tratar e Limpar os Dados',
    balloonText:
      'Ajuste manual em Excel para corrigir inconsistências e separar a base de relatórios da base que geraria as fichas.',
    balloonFoot: 'Trabalho manual em planilhas',
  },
  {
    id: 'old-n4',
    num: '04',
    tag: 'BD Direto',
    tagTone: 'ti',
    variant: 'warn',
    title: 'Alimentar tabela temporária',
    subtitle: 'Importar manualmente a base das fichas.',
    balloonNum: 'Etapa 04 / 13',
    balloonTitle: 'Alimentar Tabela Temporária',
    balloonText:
      'Os dados tratados eram importados manualmente para uma tabela temporária no banco de dados.',
    balloonFoot: 'Manipulação direta no banco',
  },
  {
    id: 'old-n5',
    num: '05',
    tag: 'BD Direto',
    tagTone: 'ti',
    variant: 'warn',
    title: 'Extrair e reimportar',
    subtitle: 'VIEW/SELECT →',
    codeToken: 'TAB_FICHAS_IDENTIFICACAO',
    balloonNum: 'Etapa 05 / 13',
    balloonTitle: 'Extrair e Reimportar (TAB_FICHAS)',
    balloonText:
      'Execução de VIEW ou SELECT direto no banco e reimportação manual para TAB_FICHAS_IDENTIFICACAO.',
    balloonFoot: 'Alto manuseio direto em BD',
  },
  {
    id: 'old-n6',
    num: '06',
    tag: 'Excel',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Exportar a seleção',
    subtitle: 'Gerar Excel dos formandos para',
    codeToken: 'imp_php',
    balloonNum: 'Etapa 06 / 13',
    balloonTitle: 'Exportar a Seleção (imp_php)',
    balloonText:
      'Geração de uma nova planilha Excel com os formandos selecionados para alimentar o script de importação.',
    balloonFoot: 'Nova planilha intermediária',
  },
  {
    id: 'old-n7',
    num: '07',
    tag: 'Excel',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Exportar Excel de fotos',
    subtitle: 'Gerar versão com nome ou sem nome.',
    balloonNum: 'Etapa 07 / 13',
    balloonTitle: 'Exportar o Excel de Fotos',
    balloonText:
      'Criação de versão específica do Excel contendo as referências de fotos (com ou sem nome).',
    balloonFoot: 'Fluxo paralelo para imagens',
  },
  {
    id: 'old-n8',
    num: '08',
    tag: 'Conversão',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Converter Excel em JSON',
    subtitle: 'Preparar entrada do programa de download.',
    balloonNum: 'Etapa 08 / 13',
    balloonTitle: 'Converter Excel em JSON',
    balloonText:
      'Transformação manual da planilha de fotos em formato JSON para servir de entrada ao utilitário de download.',
    balloonFoot: 'Preparação técnica de entrada',
  },
  {
    id: 'old-n9',
    num: '09',
    tag: 'Utilitário',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Baixar as fotos',
    subtitle: 'Executar',
    codeToken: 'baixaFotos2023Heic',
    balloonNum: 'Etapa 09 / 13',
    balloonTitle: 'Baixar as Fotos (baixaFotos2023Heic)',
    balloonText:
      'Execução local do programa baixaFotos2023Heic para baixar os arquivos de imagem enviados pelos formandos.',
    balloonFoot: 'Ferramenta local de download',
  },
  {
    id: 'old-n10',
    num: '10',
    tag: 'Local',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Converter e redimensionar',
    subtitle: 'Tratar fotos no',
    codeToken: 'FastStone Photo Resizer',
    balloonNum: 'Etapa 10 / 13',
    balloonTitle: 'Converter e Redimensionar (FastStone)',
    balloonText:
      'Tratamento em lote das imagens no FastStone Photo Resizer para adequar formato e dimensões antes de gerar as fichas.',
    balloonFoot: 'Processamento manual de imagens',
  },
  {
    id: 'old-n11',
    num: '11',
    tag: 'VS 2019',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Criar as fichas',
    subtitle: 'Gerar as fichas no',
    codeToken: 'Visual Studio 2019',
    balloonNum: 'Etapa 11 / 13',
    balloonTitle: 'Criar as Fichas (Visual Studio 2019)',
    balloonText:
      'Compilação e execução do gerador de fichas no Visual Studio 2019 utilizando a base e as imagens tratadas localmente.',
    balloonFoot: 'Dependência de IDE local',
  },
  {
    id: 'old-n12',
    num: '12',
    tag: 'Trava Lote',
    tagTone: 'ti',
    variant: 'warn',
    title: 'Controlar a carga final',
    subtitle: 'Aguardar lote completo e validar se já foi importado.',
    balloonNum: 'Etapa 12 / 13',
    balloonTitle: 'Controlar a Carga Final',
    balloonText:
      'Como não havia trava contra duplicidade, era necessário aguardar o fechamento completo do lote e conferir se já não fora importado.',
    balloonFoot: 'Retenção até o fim do lote',
  },
  {
    id: 'old-n13',
    num: '13',
    tag: 'TI via Código',
    tagTone: 'err',
    variant: 'danger',
    title: 'Importar no Sistema da Foto',
    subtitle: 'TI roda 1 única vez no final:',
    codeToken: 'imp_formando.php',
    balloonNum: 'Etapa 13 / 13',
    balloonTitle: 'Carga Única via Código pelo TI',
    balloonText:
      'O TI executava manualmente imp_formando.php via código uma única vez ao final, pois reexecutar duplicava ou triplicava formandos.',
    balloonFoot: 'Gargalo técnico e de prazo',
  },
  {
    id: 'old-n14',
    num: 'FIM',
    tag: 'Resultado',
    tagTone: 'ok',
    variant: 'success',
    title: 'Fichas disponíveis no Sistema',
    subtitle: 'Formandos liberados apenas após o lote único.',
    balloonNum: 'Resultado',
    balloonTitle: 'Disponível no Sistema da Foto',
    balloonText:
      'Somente após todas as 13 etapas e a execução única do TI os formandos ficavam disponíveis no Sistema da Foto.',
    balloonFoot: 'Fim do fluxo anterior',
  },
];

export const OLD_FLOW_EDGES: FlowEdgeDef[] = [
  { from: 'old-n1', to: 'old-n2' },
  { from: 'old-n2', to: 'old-n3' },
  { from: 'old-n3', to: 'old-n4' },
  { from: 'old-n4', to: 'old-n5' },
  { from: 'old-n5', to: 'old-n6' },
  { from: 'old-n6', to: 'old-n7' },
  { from: 'old-n7', to: 'old-n8' },
  { from: 'old-n8', to: 'old-n9' },
  { from: 'old-n9', to: 'old-n10' },
  { from: 'old-n10', to: 'old-n11' },
  { from: 'old-n11', to: 'old-n12' },
  { from: 'old-n12', to: 'old-n13' },
  { from: 'old-n13', to: 'old-n14' },
];

export const REG_FLOW_NODES: FlowNodeDef[] = [
  {
    id: 'reg-n1',
    num: '01',
    tag: 'Origem',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Gerencial Fotos',
    subtitle: 'Produção, contrato e sequência cadastrados.',
    balloonNum: 'Passo 01',
    balloonTitle: 'Gerencial Fotos (Origem)',
    balloonText:
      'A produção, o contrato e a sequência oficial já estão cadastrados no Gerencial Fotos, servindo de base segura para o portal.',
    balloonFoot: 'Dados mestres centralizados',
  },
  {
    id: 'reg-n2',
    num: '02',
    tag: 'Gestão',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Equipe de gestão',
    subtitle: 'Libera inscrições e compartilha o link da turma.',
    balloonNum: 'Passo 02',
    balloonTitle: 'Equipe de Gestão Libera Link',
    balloonText:
      'A gestão habilita as inscrições e compartilha o link específico da turma, que delimita exatamente os contratos liberados.',
    balloonFoot: 'Autonomia da gestão',
  },
  {
    id: 'reg-n3',
    num: '03',
    tag: 'Formando',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Formando abre o link',
    subtitle: 'Acesso sem senha (Final F = Mackenzie; demais = Stillos).',
    balloonNum: 'Passo 03',
    balloonTitle: 'Formando Abre o Link sem Senha',
    balloonText:
      'O formando acessa sem precisar criar senha. Contratos terminados em F exibem a marca Mackenzie; os demais exibem a marca Stillos.',
    balloonFoot: 'Marca dinâmica por contrato',
  },
  {
    id: 'reg-n4',
    num: 'DECISÃO',
    tag: 'Acesso',
    tagTone: 'dec',
    variant: 'decision',
    title: 'Link válido e turma aberta?',
    subtitle: 'Verifica disponibilidade do link da turma.',
    branchNote: { label: 'Se Não:', text: 'Portal bloqueia o acesso' },
    balloonNum: 'Decisão 01',
    balloonTitle: 'Link Válido e Turma Aberta?',
    balloonText:
      'O portal checa instantaneamente se o link e a turma estão ativos. Caso estejam indisponíveis, o acesso é bloqueado imediatamente.',
    balloonFoot: 'Sim: segue · Não: bloqueia',
  },
  {
    id: 'reg-n5',
    num: '04',
    tag: 'Envio',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Preenchimento e envio',
    subtitle: 'Confirma contrato e informa dados, consentimento e foto.',
    balloonNum: 'Passo 04',
    balloonTitle: 'Preenchimento e Envio',
    balloonText:
      'O formando confirma o contrato, informa seus dados cadastrais, marca o consentimento e anexa a foto diretamente no portal.',
    balloonFoot: 'Experiência única integrada',
  },
  {
    id: 'reg-n6',
    num: 'DECISÃO',
    tag: 'Validação',
    tagTone: 'dec',
    variant: 'decision',
    title: 'Dados e foto válidos?',
    subtitle: 'Valida campos obrigatórios, foto e CPF por contrato.',
    balloonNum: 'Decisão 02',
    balloonTitle: 'Dados e Foto Válidos?',
    balloonText:
      'Valida campos obrigatórios, formato da foto e unicidade do CPF por contrato. Se houver erro, devolve para correção imediata antes de gravar.',
    balloonFoot: 'Sim: grava · Não: corrige envio',
  },
  {
    id: 'reg-n7',
    num: '05',
    tag: 'BD Automático',
    tagTone: 'ok',
    variant: 'success',
    title: 'Gravação no stillos3',
    subtitle: 'Cria ficha, endereço e dados com sequência do Gerencial.',
    balloonNum: 'Passo 05',
    balloonTitle: 'Gravação Direta no stillos3',
    balloonText:
      'Cria a ficha, endereço e dados complementares diretamente no stillos3 usando a sequência oficial do Gerencial — sem Excel, BD manual ou TI.',
    balloonFoot: 'Integração em tempo real',
  },
  {
    id: 'reg-n8',
    num: '06',
    tag: 'Seguro',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Armazenamento da foto',
    subtitle: 'Salva a imagem na pasta privada do portal.',
    balloonNum: 'Passo 06',
    balloonTitle: 'Armazenamento em Pasta Privada',
    balloonText:
      'A imagem enviada é salva com segurança na pasta privada do portal, vinculada diretamente à ficha gravada.',
    balloonFoot: 'Dispensa scripts de download',
  },
  {
    id: 'reg-n9',
    num: '07',
    tag: 'Fila Ativa',
    tagTone: 'ok',
    variant: 'success',
    title: 'Aguardando análise',
    subtitle: 'Coloca a ficha na fila e notifica a equipe da inscrição.',
    balloonNum: 'Passo 07',
    balloonTitle: 'Aguardando Análise na Fila',
    balloonText:
      'A ficha entra automaticamente na fila de conferência do contrato e a equipe é notificada da nova inscrição.',
    balloonFoot: 'Pronto para conferência humana',
  },
];

export const REG_FLOW_EDGES: FlowEdgeDef[] = [
  { from: 'reg-n1', to: 'reg-n2' },
  { from: 'reg-n2', to: 'reg-n3' },
  { from: 'reg-n3', to: 'reg-n4' },
  { from: 'reg-n4', to: 'reg-n5', label: 'Sim', kind: 'yes' },
  { from: 'reg-n5', to: 'reg-n6' },
  { from: 'reg-n6', to: 'reg-n5', label: 'Não: corrigir', kind: 'no', curveHint: 'curve-top' },
  { from: 'reg-n6', to: 'reg-n7', label: 'Sim', kind: 'yes' },
  { from: 'reg-n7', to: 'reg-n8' },
  { from: 'reg-n8', to: 'reg-n9' },
];

export const REV_FLOW_NODES: FlowNodeDef[] = [
  {
    id: 'rev-n1',
    num: '01',
    tag: 'Equipe',
    tagTone: 'neutral',
    variant: 'default',
    title: 'Equipe abre a ficha',
    subtitle: 'Lista do contrato e notificação dão acesso à conferência.',
    balloonNum: 'Passo 01',
    balloonTitle: 'Equipe Abre a Ficha',
    balloonText:
      'Pela lista do contrato ou notificação, a equipe abre a ficha. Com a aba Formandos aberta, a lista consulta atualizações a cada 15 segundos.',
    balloonFoot: 'Acesso aos demais do contrato',
  },
  {
    id: 'rev-n2',
    num: 'DECISÃO',
    tag: 'Humana',
    tagTone: 'dec',
    variant: 'decision',
    title: 'Foto aprovada?',
    subtitle: 'A equipe registra a decisão diretamente no portal.',
    balloonNum: 'Decisão 01',
    balloonTitle: 'Foto Aprovada? (Análise Humana)',
    balloonText:
      'A conferência continua com a equipe, que avalia a foto e registra a aprovação ou solicitação de nova foto diretamente no portal.',
    balloonFoot: 'Sim: aprova · Não: pede troca',
  },
  {
    id: 'rev-n3',
    num: '02A',
    tag: 'Aprovada',
    tagTone: 'ok',
    variant: 'success',
    title: 'Ficha aprovada',
    subtitle: 'Portal registra a aprovação e envia o e-mail ao formando.',
    balloonNum: 'Passo 02A',
    balloonTitle: 'Ficha Aprovada & E-mail',
    balloonText:
      'O portal registra a aprovação da foto e envia automaticamente o e-mail de confirmação ao formando.',
    balloonFoot: 'Etapa que libera a emissão',
  },
  {
    id: 'rev-n4',
    num: 'FIM',
    tag: 'Produção',
    tagTone: 'ok',
    variant: 'success',
    title: 'Disponível para produção',
    subtitle: 'Emissão em massa (2 fichas/folha A4) e exportação por contrato.',
    balloonNum: 'Resultado',
    balloonTitle: 'Disponível para Produção',
    balloonText:
      'Libera emissão em massa com duas fichas por folha A4 e exportação organizada das fotos por contrato.',
    balloonFoot: 'Saída final para produção',
  },
  {
    id: 'rev-n5',
    num: '02B',
    tag: 'Link 1 Hora',
    tagTone: 'ti',
    variant: 'warn',
    title: 'Nova foto solicitada',
    subtitle: 'E-mail Stillos com botão e URL. Link individual válido por 1h.',
    balloonNum: 'Passo 02B',
    balloonTitle: 'Nova Foto Solicitada (Link 1h)',
    balloonText:
      'Dispara e-mail com logo Stillos, botão e URL alternativa. O link individual tem validade de 1 hora para o formando enviar apenas a nova foto.',
    balloonFoot: 'Reenvio guiado e seguro',
  },
  {
    id: 'rev-n6',
    num: 'DECISÃO',
    tag: 'Prazo 1h',
    tagTone: 'dec',
    variant: 'decision',
    title: 'Nova foto enviada no prazo?',
    subtitle: 'A correção é vinculada à mesma ficha original.',
    balloonNum: 'Decisão 02',
    balloonTitle: 'Nova Foto Enviada no Prazo?',
    balloonText:
      'Verifica se o envio ocorreu dentro da janela de 1 hora. A correção fica vinculada exatamente à mesma ficha original.',
    balloonFoot: 'Sim: atualiza · Não: expira',
  },
  {
    id: 'rev-n7',
    num: 'RETORNO',
    tag: 'Mesma Ficha',
    tagTone: 'ok',
    variant: 'success',
    title: 'Aguardando análise',
    subtitle: 'Substitui foto na mesma ficha e envia aviso "Nova foto recebida".',
    balloonNum: 'Retorno',
    balloonTitle: 'Aguardando Análise (Atualizada)',
    balloonText:
      'Substitui a foto na mesma ficha sem duplicar o cadastro, atualiza o registro e envia à equipe o aviso "Nova foto recebida".',
    balloonFoot: 'Retorna para a fila da equipe',
  },
  {
    id: 'rev-n8',
    num: 'EXPIRADO',
    tag: 'Cancelado',
    tagTone: 'err',
    variant: 'danger',
    title: 'Prazo expirado',
    subtitle: 'Link inválido. Rotina cancela pendente; pede novo acesso.',
    balloonNum: 'Expirado',
    balloonTitle: 'Prazo Expirado (> 1 Hora)',
    balloonText:
      'O link torna-se inválido. A rotina cancela o cadastro pendente e o formando precisará solicitar um novo acesso.',
    balloonFoot: 'Governança de links temporários',
  },
];

export const REV_FLOW_EDGES: FlowEdgeDef[] = [
  { from: 'rev-n1', to: 'rev-n2' },
  { from: 'rev-n2', to: 'rev-n3', label: 'Sim', kind: 'yes' },
  { from: 'rev-n3', to: 'rev-n4' },
  { from: 'rev-n2', to: 'rev-n5', label: 'Não', kind: 'no' },
  { from: 'rev-n5', to: 'rev-n6' },
  { from: 'rev-n6', to: 'rev-n7', label: 'Sim', kind: 'yes' },
  { from: 'rev-n6', to: 'rev-n8', label: 'Não', kind: 'no' },
  { from: 'rev-n7', to: 'rev-n1', label: 'Nova foto', kind: 'yes', curveHint: 'curve-left' },
];
