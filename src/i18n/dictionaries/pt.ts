import { en, type Dictionary } from "./en";

/**
 * Portuguese (Brazil). FIV, coleta de óvulos, transferência de embriões,
 * injeção de gatilho (trigger). Privacy Policy and Terms are shown in English
 * (binding version); only the notice above them is translated.
 */
export const pt: Dictionary = {
  common: {
    brand: "Cove",
    downloadOnAppStore: "Baixar na App Store",
    downloadOnThe: "Baixar na",
    appStore: "App Store",
    googlePlayAlt: "Disponível no Google Play",
    download: "Baixar",
    availableNow: "Disponível para iPhone e Android · Download grátis",
    availableNowPlain: "Disponível para iPhone e Android. Download grátis.",
    freeToStart: "Download grátis",
    encryptedNote: "Criptografado em trânsito e em repouso. Seus dados de tratamento nunca são vendidos nem usados para anúncios.",
    followAlong: "Acompanhe",
  },

  nav: {
    home: "Início",
    breadcrumb: "Navegação estrutural",
    features: "Recursos",
    howItWorks: "Como funciona",
    timeline: "Linha do tempo",
    privacy: "Privacidade",
    blog: "Blog",
    faq: "Perguntas frequentes",
    support: "Suporte",
    terms: "Termos",
    deleteAccount: "Excluir conta",
    affiliate: "Afiliados",
    contact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    primary: "Principal",
    mobile: "Celular",
  },

  footer: {
    disclaimer:
      "O Cove IVF é uma ferramenta de organização, não um dispositivo médico. Não oferece aconselhamento médico, diagnóstico nem tratamento. Siga sempre as orientações da sua clínica.",
    copyright: "© 2026 Cove IVF",
    tagline: "Um porto calmo para o seu ciclo.",
  },

  languageSwitcher: {
    label: "Idioma",
    choose: "Escolher idioma",
  },

  social: {
    instagram: "Cove no Instagram",
    tiktok: "Cove no TikTok",
    email: "Enviar e-mail para a Cove",
  },

  meta: {
    home: {
      title: "Cove IVF — App de medicação e ciclo de FIV para iOS e Android",
      description:
        "O app calmo para acompanhar todo o seu ciclo de FIV. Fotografe seu protocolo para ter a lista exata de medicamentos, mudanças de dose e lembretes discretos. iPhone e Android.",
    },
    features: {
      title: "Controle de medicação e lembretes de FIV | Cove IVF",
      description:
        "Organize a agenda de medicamentos da FIV, lembretes de dose, locais de injeção e registros da clínica. Leia seu protocolo, revise cada item e mantenha o plano em um só lugar.",
      ogDescription:
        "Fotografe o protocolo, confira os remédios da noite, proteja a injeção de gatilho e guarde o resto do ciclo em um só lugar criptografado.",
    },
    faq: {
      title: "Perguntas frequentes — Cove IVF",
      description:
        "Respostas sobre o que é o Cove IVF, como ele acompanha medicamentos e injeções da FIV, preços, disponibilidade no Android, privacidade e a diferença para apps de fertilidade.",
    },
    support: {
      title: "Suporte — Cove IVF",
      description: "Ajuda com o Cove IVF. Contato com o suporte, perguntas frequentes e controles da conta.",
      ogDescription: "Dúvidas, sugestões ou problemas com o app? Lemos todas as mensagens.",
    },
    deleteAccount: {
      title: "Excluir sua conta Cove — Cove IVF",
      description:
        "Como excluir permanentemente sua conta Cove IVF e todos os dados associados, pelo app ou por e-mail ao suporte.",
      ogDescription: "Exclua permanentemente sua conta Cove IVF e todos os dados associados a qualquer momento.",
    },
    affiliate: {
      title: "Afiliados Cove — Cove IVF",
      description:
        "Programa de afiliados Cove: 20% do Cove Pro pago com o seu código. Os códigos são emitidos manualmente. Inscreva-se por e-mail.",
      ogDescription: "20% do Cove Pro pago com o seu código. Os códigos são enviados por e-mail após análise.",
    },
    privacy: {
      title: "Política de Privacidade — Cove IVF",
      description: "Como o Cove IVF coleta, usa e protege suas informações.",
      ogDescription: "Política de privacidade do app e do site Cove IVF.",
    },
    terms: {
      title: "Termos de Serviço — Cove IVF",
      description: "Os termos que regem o uso do app e do site Cove IVF.",
      ogDescription: "O Cove IVF é uma ferramenta de organização, não um dispositivo médico. Leia os termos.",
    },
    blog: {
      title: "Blog — Cove IVF",
      description: "Notas sobre ciclos de FIV, controle de medicação e um tratamento mais tranquilo.",
    },
  },

  home: {
    hero: {
      eyebrow: "App de FIV · iPhone e Android",
      heading: "O app calmo para controlar medicação e injeções da FIV.",
      body: "Para o ciclo inteiro: agenda de medicamentos, lembretes de injeção, consultas e anotações juntos. Fotografe a folha da clínica, revise o rascunho e confirme os detalhes antes de salvar.",
      badge: "iPhone e Android · feito para ciclos de FIV",
      todayAlt:
        "Tela Hoje do Cove IVF mostrando os medicamentos da noite, um anel de progresso e a próxima dose",
    },
    trust: [
      "Criado com pacientes de FIV.",
      "Pensado a partir de protocolos reais de clínicas.",
      "Criptografado em trânsito e em repouso.",
    ],
    allFeatures: {
      heading: "Todos os recursos, listados.",
      body: "Leitor de protocolo, alarme do gatilho, calendário, registros, diário, Adicionar com IA e mais.",
      cta: "Ver todos os recursos",
    },
    privacy: {
      heading: "Privacidade, em detalhes.",
      intro: "Privacidade não é um recurso acrescentado depois. É assim que construímos o Cove desde o primeiro dia.",
      items: [
        { title: "Feito para ser criptografado", body: "Seus dados são criptografados em trânsito e em repouso." },
        {
          title: "Nunca vendidos para publicidade",
          body: "Seus dados de tratamento nunca são vendidos nem compartilhados para publicidade.",
        },
        {
          title: "Sem anúncios no Cove",
          body: "O Cove não tem anúncios no app. O AppsFlyer mede a atividade de dispositivos e campanhas; ele não recebe seus medicamentos, exames nem diário. Veja suas opções na política de privacidade.",
        },
        { title: "Você no controle", body: "Você pode apagar seus dados permanentemente, a qualquer momento, com um toque." },
        {
          title: "Discreto por design",
          body: "Você pode ocultar os nomes dos medicamentos nos lembretes da tela de bloqueio em Ajustes → Notificações. Os lembretes detalhados vêm ativados por padrão.",
        },
      ],
    },
    faqHeading: "Perguntas",
    faq: [
      {
        q: "Isso é aconselhamento médico?",
        a: "Não. O Cove é um organizador. Ele nunca sugere, ajusta nem interpreta doses e nunca prevê resultados. Tudo o que é médico, quem decide é a sua clínica.",
      },
      {
        q: "O que acontece com a foto que eu tiro?",
        a: "Ela é processada para ler sua agenda e depois descartada. Sua agenda fica armazenada com criptografia, em trânsito e em repouso.",
      },
      { q: "Em quais plataformas o Cove está disponível?", a: "O Cove está disponível para iPhone e Android." },
    ],
    downloadCta: {
      heading: "Um porto calmo para o seu ciclo está pronto.",
    },
  },

  chapters: {
    life: {
      heading: "A FIV já é difícil o bastante. Organizar tudo não deveria ser.",
      body: "Um ciclo não é rotina. É uma pilha de detalhes específicos que mudam o tempo todo, e todos importam.",
      situations: [
        "A clínica mudou a dose de hoje.",
        "Três medicamentos esta noite.",
        "Monitoramento às 7h30.",
        "Gatilho às 20h em ponto.",
        "Qual medicamento foi preparado primeiro?",
        "Esperando o resultado da fertilização amanhã.",
      ],
      snippetMonitoring: "Exame de sangue · ultrassom",
      snippetTrigger: "Faltam 36 h para a coleta",
      snippetPending: "Dia 1 · aguardando",
    },
    chapterLabel: "Capítulo",
    medication: {
      eyebrow: "Plano de medicação da FIV",
      headline: "Saiba exatamente o que o seu plano de medicação pede esta noite.",
      body: "Os remédios da noite, em ordem, com uma conferência tranquila antes de começar a preparar. O plano inteiro junto, e não espalhado entre um PDF, um portal e uma conversa no WhatsApp.",
      alt: "Controle de medicação do Cove IVF mostrando o histórico de injeções com local, dose e horário de cada medicamento",
    },
    scanner: {
      eyebrow: "Leitor de protocolo",
      headline: "Fotografe a folha da clínica e revise o rascunho.",
      body: "O Cove transforma a foto do protocolo em itens de rascunho. Compare cada medicamento, dose, unidade, data e horário com as orientações da clínica, corrija os erros e confirme antes de salvar. O leitor não prescreve nem valida um tratamento.",
      alt: "Tela do leitor de protocolo do Cove pedindo para fotografar a folha de medicação da clínica",
    },
    verification: {
      eyebrow: "Conferência de dose",
      headline: "Quando a clínica muda o plano, atualize sua agenda.",
      body: "Atualize o valor uma vez, depois de conferir com a folha da clínica. O Cove substitui o valor no cartão desta noite, no lembrete de amanhã e no registro.",
      alt: "Tela de conferência de dose do Cove pedindo para checar cada medicamento lido com a folha da clínica",
    },
    trigger: {
      eyebrow: "Lembrete da injeção de gatilho",
      headline: "Uma contagem regressiva para o seu gatilho.",
      body: "Veja a contagem regressiva e confirme quando tiver aplicado a injeção. A entrega depende das permissões de notificação e dos ajustes do aparelho; configure sempre um alarme reserva separado. Você pode ocultar os nomes dos medicamentos em Ajustes → Notificações.",
      alt: "Tela do lembrete de gatilho do Cove com contagem regressiva e botão de confirmação Já apliquei",
    },
    timeline: {
      eyebrow: "Linha do tempo do ciclo",
      headline: "Saiba sempre em que ponto do ciclo você está.",
      body: "Uma visão tranquila da etapa do tratamento, do preparo à recuperação. Escolha a etapa de hoje, e o Cove leva o resto do plano com você.",
      alt: "Linha do tempo do ciclo no Cove IVF mostrando as etapas do preparo à recuperação, com a etapa atual destacada",
    },
    withoutWith: {
      eyebrow: "A diferença",
      heading: "Um ciclo espalhado em dez lugares, ou em um só.",
      withoutLabel: "Sem o Cove",
      withoutTitle: "Espalhado. Inquieto.",
      withLabel: "Com o Cove",
      withTitle: "Calmo. Único. Organizado.",
      messy: [
        "Planilha de doses no Excel",
        "Página de notas no Notion",
        "PDF do protocolo da clínica",
        "Login do portal da clínica",
        "Alertas do calendário",
        "Alarmes do celular chamados 'remédios'",
        "Conversa no WhatsApp com a enfermeira",
        "Print da folha do protocolo",
        '"Qual era a dose de hoje?"',
      ],
      calm: [
        "Um plano de tratamento conferido",
        "Uma agenda de medicamentos",
        "Uma linha do tempo de consultas",
        "Um lugar para mudanças de dose",
        "Um lugar para resultados",
        "Uma companhia tranquila",
      ],
    },
    community: {
      eyebrow: "De avaliações na App Store",
      heading: "Menos coisa para guardar na cabeça.",
      voices: [
        "Descreve menos carga de organização ao manter as tarefas de acompanhamento juntas.",
        "Valoriza ter medicamentos, consultas e gastos do ciclo em um só app.",
      ],
      closing: "A FIV já é muito. Mantê-la organizada não deveria ser.",
      note: "Resumos de duas avaliações públicas da App Store australiana, verificadas em 12 de outubro de 2026. Experiências individuais, não evidência clínica. Leia os originais abaixo.",
    },
  },

  features: {
    hero: {
      eyebrow: "Cove IVF",
      heading: "Tudo o que o Cove faz por um ciclo.",
      body: "Fotografe o protocolo, confira os remédios da noite, proteja o gatilho e guarde o resto em um só lugar criptografado.",
      howItWorks: "Como funciona",
    },
    jumpNavLabel: "Grupos de recursos",
    spotlight: {
      heading: "As três coisas pelas quais as pessoas abrem o Cove.",
      items: [
        {
          title: "Ler a folha",
          body: "Uma foto do protocolo da clínica vira um plano que dá para ler de verdade.",
          alt: "Leitor de protocolo do Cove pedindo para fotografar a folha de medicação da clínica",
        },
        {
          title: "Remédios da noite",
          body: "Cada medicamento, dose e horário em um cartão. Marque como feito depois de tomar.",
          alt: "Tela Hoje do Cove mostrando os medicamentos da noite",
        },
        {
          title: "Gatilho",
          body: "Uma contagem regressiva e um alarme que você confirma. Discreto na tela de bloqueio.",
          alt: "Lembrete de gatilho do Cove com contagem regressiva e confirmação",
        },
      ],
    },
    downloadHeading: "Um porto calmo para o seu ciclo está pronto.",
    questionsPrefix: "Dúvidas?",
    questionsLink: "Leia as perguntas frequentes",
    categories: {
      medications: {
        label: "Medicamentos",
        headline: "O plano desta noite, em um só lugar.",
        intro:
          "A folha da clínica é a fonte da verdade. O Cove a transforma em uma lista que você confere, marca como feita e atualiza quando a dose muda.",
        items: [
          {
            title: "Leitor de protocolo",
            body: "Fotografe a folha de medicação da clínica. O Cove lê os medicamentos, doses e horários e espera você confirmar cada valor.",
          },
          {
            title: "Conferência de dose",
            body: "Nada é agendado até você conferir com a sua própria folha. Edite qualquer valor à mão ou tire a foto de novo.",
          },
          {
            title: "Remédios da noite",
            body: "Exatamente o que tomar, em que dose e a que horas. Marque cada um como feito. A manhã seguinte fica visível sem lotar a noite.",
          },
          {
            title: "Lembretes de dose",
            body: "Um lembrete dispara no horário que você definiu. Doses esquecidas ficam em Hoje até você marcá-las como tomadas. Nunca somem em silêncio.",
          },
          {
            title: "Mudanças no meio do ciclo",
            body: "Quando o monitoramento muda um número, atualize uma vez. O cartão da noite, os próximos lembretes e o registro acompanham.",
          },
          {
            title: "Entrada manual",
            body: "Prefere digitar? Adicione um medicamento você mesma: nome, dose, unidade, início, fim e horários do dia.",
          },
          {
            title: "Locais de injeção",
            body: "Ao marcar uma injeção como feita, toque onde aplicou. Os locais recentes ficam no diagrama, então o próximo não é um palpite.",
          },
          {
            title: "Estoque de medicamentos",
            body: "Estoque opcional em cada medicamento: quanto ainda resta e para quantas noites dá.",
          },
        ],
      },
      trigger: {
        label: "Gatilho e alertas",
        headline: "A injeção que não pode ser um talvez.",
        intro:
          "Mantenha visível o horário que a clínica passou. As notificações dependem dos ajustes e permissões do celular; use um alarme reserva independente.",
        items: [
          {
            title: "Alarme do gatilho",
            body: "Contagem regressiva e lembretes para a injeção de gatilho agendada. No Android, pode aparecer um alarme em tela cheia quando permitido; no iOS são notificações, que não ignoram o modo silencioso. Configure um alarme reserva separado.",
          },
          {
            title: "Continua ativo se você pausar",
            body: "Pausar um ciclo interrompe os lembretes de rotina. O lembrete do gatilho no Cove continua agendado. Configure também um alarme reserva no celular.",
          },
          {
            title: "Notificações discretas",
            body: "Os lembretes podem ocultar o nome dos medicamentos na tela de bloqueio. Ative isso em Ajustes, para que uma olhada não revele seu ciclo.",
          },
          {
            title: "Próximos itens",
            body: "Doses e consultas em uma única lista, para ver o que vem a seguir sem abrir cada tela.",
          },
          {
            title: "Lembretes de consulta",
            body: "Escolha com quanta antecedência o Cove deve avisar antes de uma consulta. A clínica e o horário ficam no cartão.",
          },
        ],
      },
      cycle: {
        label: "Ciclo e calendário",
        headline: "Onde você está e o que vem depois.",
        intro:
          "Um ciclo é mais do que os remédios da noite. O Cove mantém a etapa, o calendário e as consultas ao lado do mesmo plano.",
        items: [
          {
            title: "Etapas do tratamento",
            body: "Do preparo à recuperação. Escolha a etapa que combina com hoje. O Cove a usa para mostrar onde você está, não para mudar seu protocolo.",
          },
          {
            title: "Calendário do ciclo",
            body: "Medicamentos e consultas em um calendário, aberto pela barra superior. Toque em um dia para ver o que estava previsto.",
          },
          {
            title: "Consultas",
            body: "Cada ultrassom e consulta de monitoramento, com a clínica e o horário. Adicione anotações depois que sair.",
          },
          {
            title: "Pausar um ciclo",
            body: "Pare os lembretes de rotina sem apagar seu histórico. Retome quando estiver pronta.",
          },
          {
            title: "Mais de um ciclo",
            body: "Os ciclos anteriores ficam na sua conta, então uma segunda ou terceira tentativa não começa do zero.",
          },
          {
            title: "Diário",
            body: "Um registro de como foi o dia: humor, corpo e uma nota, se quiser. Pule qualquer dia. Exporte um PDF para você.",
          },
          {
            title: "Hidratação",
            body: "Um registro diário de copos na tela Hoje, para ver a sequência sem outro app.",
          },
        ],
      },
      records: {
        label: "Registros",
        headline: "O que a clínica te disse, em ordem.",
        intro:
          "O Cove guarda o que você registra. Ele nunca dá nota a um resultado, nunca prevê um desfecho e nunca diz o que um número significa.",
        items: [
          {
            title: "Consultas de monitoramento",
            body: "Exames de sangue, ultrassom e contagem de folículos depois de cada consulta. Um histórico para reler, não um gráfico que te interpreta.",
          },
          {
            title: "PDFs de exames de sangue",
            body: "Envie um laudo. O Cove faz um rascunho dos números para você revisar. Nada é salvo até você confirmar.",
          },
          {
            title: "Resultados de exames",
            body: "Beta hCG, estradiol, progesterona e o resto do painel, com a data e a unidade que a clínica usou.",
          },
          {
            title: "Linha do tempo dos embriões",
            body: "Como cada embrião se desenvolve, dia a dia, em uma linha clara. Fertilizado, blastocisto, congelado, transferido: os eventos que te informaram.",
          },
          {
            title: "Histórico de procedimentos",
            body: "Coletas, transferências, gatilho e outros procedimentos, em ordem de data.",
          },
          {
            title: "Funil da fertilização",
            body: "Óvulos coletados, maduros, fertilizados, embriões. Os números que a clínica te passou, em uma pilha tranquila.",
          },
          {
            title: "Custos do ciclo",
            body: "Clínica, medicamentos e o que o plano de saúde cobriu. Uma moeda por ciclo, em Registros.",
          },
        ],
      },
      capture: {
        label: "Adicionar com IA",
        headline: "Fale, fotografe ou digite.",
        intro:
          "O Cove pode criar o rascunho de um medicamento ou de uma consulta a partir de uma foto, um áudio ou um texto. Você sempre revisa o rascunho. Só conta depois que você salva.",
        items: [
          {
            title: "Câmera",
            body: "Tire ou escolha uma foto de um medicamento. O Cove cria um rascunho com nome, dose e horário para você conferir.",
          },
          {
            title: "Voz",
            body: "Segure para gravar o que quer adicionar: um medicamento ou uma consulta. O Cove transforma a gravação em rascunho.",
          },
          { title: "Texto", body: "Digite ou cole uma mensagem. A mesma etapa de revisão da câmera e da voz." },
          {
            title: "Você confirma primeiro",
            body: "Rascunhos nunca são a agenda. Confirme ou corrija cada campo antes de qualquer coisa ser salva.",
          },
        ],
      },
      privacy: {
        label: "Privacidade",
        headline: "Feito para continuar seu.",
        intro:
          "Dados de saúde são criptografados em trânsito e em repouso. O Cove não os vende, não os compartilha para publicidade e não mostra anúncios no app.",
        items: [
          {
            title: "Criptografado em trânsito e em repouso",
            body: "Sua agenda e seus registros ficam armazenados com criptografia. As fotos da folha do protocolo são processadas para ler o plano e depois descartadas.",
          },
          {
            title: "Nunca vendidos para publicidade",
            body: "Não vendemos seus dados de tratamento. Não os compartilhamos com anunciantes. Dados de saúde não são usados para segmentar anúncios.",
          },
          {
            title: "Apague tudo",
            body: "Ajustes, depois Excluir conta. Ciclos, medicamentos, doses, consultas, diário, registros e PDFs enviados são apagados permanentemente.",
          },
          {
            title: "iPhone e Android",
            body: "Disponível para iPhone e Android. Recursos e comportamento das notificações podem variar por plataforma e versão; confira a página da loja.",
          },
        ],
      },
    },
  },

  faqPage: {
    eyebrow: "Cove IVF",
    heading: "Perguntas frequentes",
    intro: "Respostas diretas sobre o que o Cove IVF registra, quais tratamentos ele atende, quanto custa e o que ele não faz.",
    items: [
      {
        q: "O que é o Cove IVF e para quem ele é?",
        a: "O Cove IVF é um app que transforma a folha de medicação da sua clínica em lembretes confirmados de dose e da injeção de gatilho para FIV, IIU (inseminação), congelamento de óvulos e transferência de embriões congelados (TEC). É para quem está em tratamento de fertilidade orientado por uma clínica. Ele também reúne locais de injeção, consultas, exames de sangue, notícias dos embriões, custos e anotações. Não é um app de menstruação, ovulação ou tentativa natural.",
      },
      {
        q: "Qual é o melhor app para controlar as injeções da FIV?",
        a: "Depende do que você precisa acompanhar, mas se a sua maior preocupação é acertar cada injeção na hora certa, o Cove IVF foi feito exatamente para isso. Você adiciona a folha de medicação da clínica uma vez, confirma linha por linha, e o Cove lembra cada dose até você marcá-la como feita. Ele tem um lembrete de gatilho que se repete, um mapa do corpo para os locais de injeção e uma lista dos medicamentos que você tem em casa. Está disponível para iPhone e Android.",
      },
      {
        q: "Existe um app que lê a folha do meu protocolo de FIV?",
        a: "Sim. No Cove IVF você pode fotografar a folha de medicação ou de protocolo da clínica, digitar ou falar em voz alta. O Cove transforma isso em um rascunho de agenda e mostra cada linha para você conferir com a folha antes de salvar. A leitura automática pode errar, então a folha da clínica é sempre a fonte da verdade. A foto não é guardada depois do processamento.",
      },
      {
        q: "O Cove IVF funciona para congelamento de óvulos, IIU ou transferência de embriões congelados (TEC)?",
        a: "Sim. O Cove IVF atende FIV (incluindo ICSI), IIU, congelamento de óvulos e transferência de embriões congelados. Serve para qualquer tratamento em que a clínica passe uma agenda de medicamentos, consultas e resultados de monitoramento. Recursos de embriões, como o relatório da coleta aos embriões e a linha do tempo dos embriões, aparecem quando o seu tratamento inclui essas etapas.",
      },
      {
        q: "Ele controla os medicamentos e as injeções da FIV?",
        a: "Sim. Você tem uma lista diária de medicamentos com um lembrete para cada dose, um texto genérico opcional na tela de bloqueio que esconde o nome dos medicamentos, um mapa do corpo para os locais de injeção e uma lista dos medicamentos em casa. O lembrete do gatilho se repete até você confirmar. No iPhone, é uma notificação sensível ao tempo, não um alerta crítico, então não ignora o modo silencioso; no Android, pode aparecer em tela cheia. Configure também um alarme reserva para o gatilho. Quando a clínica muda uma dose, você atualiza uma vez e os próximos lembretes acompanham.",
      },
      {
        q: "O que mais o Cove IVF registra?",
        a: "Consultas; exames de sangue e ultrassons (E2, LH, P4, FSH, endométrio e folículos) como a clínica informa; um relatório da coleta aos embriões e uma linha do tempo dia a dia dos embriões; custos do tratamento; um diário e o consumo de água; e uma contagem regressiva para o beta com um exercício de respiração de 1 minuto. O Modo Parceiro permite compartilhar só a fase e as consultas que você escolher. O Cycle Pal é um chat opcional, um a um, com outra usuária que fala o seu idioma, iniciado só quando as duas aceitam.",
      },
      {
        q: "O Cove IVF é gratuito?",
        a: "O download do Cove IVF é gratuito, e os recursos exigem uma assinatura: US$ 12,99 por mês ou US$ 29,99 a cada 6 meses (em dólares; os preços locais podem variar por país), com 3 dias de teste grátis para novas assinantes elegíveis. Os preços são os mesmos no iPhone e no Android. Você pode cancelar quando quiser nas assinaturas da App Store ou do Google Play.",
      },
      {
        q: "O Cove IVF dá aconselhamento médico?",
        a: "Não. O Cove IVF é um organizador, não um dispositivo médico. Ele não faz diagnósticos, não prevê resultados e nunca sugere, calcula ou altera uma dose. Mostra os resultados de exames e de embriões exatamente como a clínica informa, sem rotulá-los como bons ou ruins. Todas as decisões médicas são da sua clínica.",
      },
      {
        q: "O Cove IVF está no Android?",
        a: "Sim. O Cove IVF está disponível para iPhone (App Store) e Android (Google Play), com os mesmos recursos, preços e idiomas.",
      },
      {
        q: "Em quais idiomas o Cove IVF está disponível?",
        a: "No iPhone e no Android, o app está disponível em inglês, árabe, alemão, francês, espanhol, hebraico, japonês, português e chinês simplificado.",
      },
      {
        q: "Qual é a diferença entre o Cove IVF e o Embie, o Embraya ou o Berry?",
        a: "Todos eles ajudam pessoas em tratamento de fertilidade, e os recursos mudam com frequência, então confira a página atual de cada app na loja. O foco do Cove IVF: ler a folha de medicação da clínica por foto, texto ou voz, com confirmação linha por linha; um lembrete de gatilho que se repete até você confirmar; mostrar resultados sem cores de bom/ruim nem previsões; um Modo Parceiro que compartilha só o que você escolhe; e um app em nove idiomas, incluindo árabe e hebraico. Se você quer um fórum de comunidade ou atendimento conectado à clínica, outro app pode servir melhor.",
      },
      {
        q: "Meus dados ficam protegidos?",
        a: "Seus dados de tratamento são criptografados em trânsito e em repouso, nunca são vendidos e nunca são compartilhados para publicidade. Não há anúncios no app. O Cove usa uma ferramenta de medição (AppsFlyer) que coleta dados de dispositivo e campanha para saber quais campanhas geram instalações; ela não recebe seus medicamentos, exames nem diário. As fotos da folha de medicação são processadas e não são guardadas. As mensagens do Cycle Pal não têm criptografia de ponta a ponta. Você pode excluir permanentemente sua conta e seus dados dentro do app. Veja os detalhes na política de privacidade.",
      },
      {
        q: "Qual é a diferença para um app de fertilidade geral, como Flo ou Premom?",
        a: "Apps de fertilidade gerais, como Flo ou Premom, preveem a ovulação e o período fértil para quem tenta engravidar naturalmente. Quando você está em tratamento, quem define a agenda é a clínica. O Cove IVF foi feito para isso: um plano orientado pela clínica, com vários medicamentos, horários exatos, locais de injeção, consultas e resultados de monitoramento que mudam conforme a clínica ajusta o plano. Se você não está em tratamento, um app geral é a melhor ferramenta.",
      },
    ],
  },

  support: {
    eyebrow: "Ajuda e contato",
    heading: "Suporte do Cove IVF",
    intro: "Dúvidas, sugestões ou problemas com o app? Lemos todas as mensagens.",
    emailLabel: "E-mail",
    emailUs: "Envie um e-mail",
    faqHeading: "Perguntas frequentes",
    faq: [
      {
        q: "Isso é aconselhamento médico?",
        a: "Não. O Cove é um organizador. Ele nunca sugere, ajusta nem interpreta doses e nunca prevê resultados. Tudo o que é médico, quem decide é a sua clínica.",
      },
      {
        q: "O que acontece com a foto que eu tiro?",
        a: "Ela é processada para ler sua agenda e depois descartada. Sua agenda fica armazenada com criptografia, em trânsito e em repouso.",
      },
      {
        q: "Em quais plataformas o Cove está disponível?",
        a: "O Cove IVF está disponível para iPhone e Android.",
      },
      {
        q: "Como apago meus dados?",
        a: "Abra os Ajustes no app e toque em Apagar tudo. É imediato e permanente.",
      },
      {
        q: "O leitor entendeu errado a minha folha. O que eu faço?",
        a: "Você pode editar qualquer valor à mão ou tirar a foto de novo. Confira sempre com a folha da clínica.",
      },
      {
        q: "Como restauro minha compra?",
        a: "Em um aparelho novo, abra o app e toque em Restaurar compra nos Ajustes.",
      },
    ],
    form: {
      name: "Nome",
      email: "E-mail",
      message: "Mensagem",
      send: "Enviar mensagem",
    },
    privacyLink: "Política de Privacidade",
    termsLink: "Termos",
  },

  deleteAccount: {
    eyebrow: "Jurídico",
    heading: "Excluir sua conta Cove",
    intro: "Você pode excluir permanentemente sua conta Cove IVF e todos os dados associados a qualquer momento.",
    fromAppLead: "Para excluir sua conta pelo app:",
    steps: [
      "Abra o app Cove.",
      "Vá em Ajustes.",
      "Toque em 'Excluir conta' na zona de perigo.",
      "Confirme digitando DELETE.",
    ],
    whatDeletedLabel: "O que é apagado:",
    whatDeletedBody:
      " Isso remove permanentemente sua conta e os dados associados: ciclos, medicamentos, doses, consultas, registros de injeção, entradas do diário, PDFs de exames enviados e seu perfil. A Apple ou o Google podem manter um registro da própria assinatura. Esta ação não pode ser desfeita.",
    noAccessPrefix: "Se você não consegue acessar o app: envie um e-mail para ",
    noAccessSuffix: " a partir do endereço associado à sua conta, e nós excluiremos sua conta e seus dados por você.",
  },

  affiliate: {
    eyebrow: "Parcerias",
    heading: "Afiliados Cove",
    whoHeading: "Para quem é",
    whoBody: "Pessoas em um ciclo de FIV e criadoras que vão usar o app em um ciclo real.",
    commissionHeading: "Comissão",
    commissionBody: "20% do Cove Pro pago com o seu código.",
    cookieHeading: "Cookie",
    cookieBody: "90 dias.",
    howHeading: "Como funciona hoje",
    howBody:
      "Os códigos são emitidos manualmente. Os pagamentos são compras no app da Apple mais RevenueCat, não Stripe, então ainda não há painel automático. Se fecharmos a parceria, você recebe um código por e-mail depois da análise.",
    measureHeading: "O que medimos",
    measureBody: "Código ativado → 7 dias de uso → pagamento. Não visualizações, nem número de seguidores.",
    trialHeading: "Teste com influenciadoras",
    trialBody:
      "Combinamos antes uma meta de 200 mil ou 300 mil visualizações. Se você atingir a meta, você recebe. O código de afiliado de 20% fica ativo o tempo todo. Depois do primeiro mês: continuar, aumentar o valor por visualização ou encerrar.",
    submittedBody: "Enviaremos um e-mail se fecharmos a parceria. Não publique um link do Cove até receber um código.",
    form: {
      applyHeading: "Inscrever-se",
      applyIntro: "Vamos analisar à mão. Não publique um link do Cove até receber um código.",
      name: "Nome",
      email: "E-mail",
      handle: "Perfil no Instagram ou TikTok",
      inCycle: "Está em um ciclo de FIV agora?",
      yes: "Sim",
      no: "Não",
      creator: "Criadora de conteúdo?",
      expectedPlatform: "Plataforma prevista",
      expectedPlatformPlaceholder: "Instagram, TikTok ou ambos",
      viewTarget: "Meta de visualizações",
      noViewTarget: "sem meta de visualizações",
      anythingElse: "Algo mais",
      sending: "Enviando…",
      apply: "Inscrever-se",
      errorGeneric: "Não foi possível enviar. Tente de novo.",
    },
  },

  blog: {
    eyebrow: "Cove IVF",
    heading: "Blog",
    intro: "Notas sobre ciclos de FIV, controle de medicação e um tratamento mais tranquilo.",
    empty: "Nada publicado ainda. Volte em breve.",
  },

  legalNotice:
    "Esta página é exibida em inglês. A versão em inglês é a que vale. Dúvidas: coveivf@gmail.com.",

  privacy: en.privacy,
  terms: en.terms,
};
