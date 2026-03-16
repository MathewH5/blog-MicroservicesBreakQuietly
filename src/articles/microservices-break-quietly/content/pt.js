export default {
    title1: "Microserviços",
    title2: "quebram",
    title3: "em silêncio",
    subtitle: "Como pequenas mudanças de contrato podem derrubar sistemas distribuídos",

    intro: `<span style="color:white;font-weight:500">Arquiteturas de microserviços</span> surgiram com uma promessa muito atraente: <br><br>
    permitir que equipes desenvolvam, implantem e escalem partes do sistema de forma independente.
    <br><br>
    Em teoria, cada serviço é responsável por um domínio específico e se comunica com outros serviços por meio de APIs ou eventos. Isso <span style="color:white;font-weight:500">reduz dependências</span> diretas entre times e torna possível evoluir sistemas grandes com maior autonomia.
    <br><br>
    Na prática, porém, microserviços introduzem um novo tipo de desafio: a evolução segura dos contratos entre serviços.
    <br><br>
    Quando dois serviços se comunicam, eles passam a depender de um conjunto de suposições compartilhadas
    <br>
    — estrutura de payloads, tipos de dados, nomes de campos, comportamento da API e até o significado das informações trocadas.

    <br><br>

    Essas suposições formam um <span style="color:white;font-weight:500">contrato de comunicação.</span>

    <br><br>

    E quando esse contrato muda sem que todos os consumidores estejam preparados para a mudança, surgem falhas que podem se propagar por todo o sistema.
    <br><br><br><br>`,
    
    problemTitle: "Um exemplo simples que ilustra o problema",
    problemText: `<br>Considere um serviço que retorna informações de usuário:<br><br>`,

    problemText2: `<br>Um desenvolvedor decide melhorar a consistência do nome do campo:<br><br>`,
    
    exampleText: `<br>
    <p>Essa mudança pode parecer trivial.</p>
    <br>
    <p>Os testes do serviço passam.<br>
    O código compila normalmente.<br>
    O deploy é realizado sem erros.</p>
    <br>
    <p>Mas outro serviço — que consome esse endpoint — estava esperando o campo <span style="color:#f92672;font-weight:500">userName</span>.</p>
    <br>
    <p>Quando a resposta muda para <span style="color:lightgreen;font-weight:500">name</span>, esse serviço pode falhar ao desserializar o payload ou simplesmente deixar de funcionar corretamente.</p>
    <br>
    <p>O erro não aparece no momento da mudança.</p>
    <br>
    <p>Ele aparece quando um consumidor tenta utilizar o contrato antigo.</p>
    <br>
    <p>Esse é o tipo de problema que torna sistemas distribuídos mais difíceis de evoluir do que aplicações monolíticas.</p><br>`,

    invisibleCouplingTitle: "O acoplamento invisível",

    invisibleCouplingIntro: `
    Um dos maiores equívocos sobre microserviços é acreditar que eles eliminam o acoplamento entre partes do sistema.
    <br><br>
    Eles não eliminam. Apenas deslocam esse acoplamento para outro lugar.
    `,

    invisibleCouplingMonolithTitle: "No monólito",
    invisibleCouplingMonolithText: `
    O acoplamento costuma aparecer de forma mais explícita, entre classes, módulos e bibliotecas.
    <br><br>
    As dependências estão mais próximas, mais visíveis e geralmente mais fáceis de rastrear.
    `,

    invisibleCouplingDistributedTitle: "Nos sistemas distribuídos",
    invisibleCouplingDistributedText: `
    O acoplamento passa a acontecer por meio de contratos de comunicação.
    <br><br>
    Um serviço pode depender profundamente de outro sem compartilhar a mesma base de código.
    `,

    invisibleCouplingListTitle: "Esse contrato pode incluir dependências como:",
    invisibleCouplingItems: [
    "formato do endpoint",
    "estrutura do JSON",
    "nomes de campos",
    "tipos de dados",
    "campos obrigatórios ou opcionais",
    "significado dos valores retornados"
    ],
    invisibleCouplingHighlight: `
    O ponto mais perigoso é que essas dependências muitas vezes não aparecem de forma clara no serviço que expõe a API — elas ficam espalhadas no código dos consumidores.
    `,
    unknownConsumersTitle: "O problema dos consumidores desconhecidos",

    unknownConsumersIntro: `
    Em sistemas pequenos, normalmente sabemos com clareza quais componentes consomem uma determinada API.
    <br><br>
    Em sistemas maiores, essa visibilidade começa a desaparecer.
    `,

    unknownConsumersGridTitle: "Um mesmo endpoint pode ser consumido por:",
    unknownConsumersItems: [
    "outros microserviços",
    "aplicações frontend",
    "aplicativos mobile",
    "pipelines de dados",
    "jobs assíncronos",
    "integrações externas"
    ],

    unknownConsumersText: `
    À medida que o sistema cresce, esse número tende a aumentar — e, com ele, cresce também a dificuldade de mapear todas as dependências reais.
    <br><br>
    Nem sempre o time responsável por um serviço tem visibilidade completa de quem depende daquele contrato.
    `,

    unknownConsumersWarning: `
    É aí que mora o risco: uma mudança aparentemente simples pode quebrar fluxos, integrações ou processos que nem sequer estavam no radar da equipe.
        `,
    unknownConsumersDetails: [

    "Outros microserviços frequentemente dependem diretamente da API para executar partes do seu próprio fluxo de negócio. Quando um contrato muda — como o formato do payload ou o nome de um campo — esses serviços podem começar a falhar silenciosamente ou produzir resultados incorretos.",

    "Aplicações frontend dependem da estrutura do JSON retornado pela API para renderizar dados na interface. Uma alteração aparentemente simples, como remover um campo ou mudar seu tipo, pode quebrar componentes da interface ou causar erros inesperados no navegador.",

    "Aplicativos mobile utilizam a API para sincronizar dados e executar funcionalidades do aplicativo. Como versões antigas do app podem continuar em uso por muito tempo, mudanças no contrato podem impactar usuários que ainda estão utilizando versões anteriores do aplicativo.",

    "Pipelines de dados consomem APIs para coletar informações que alimentam sistemas analíticos ou processos de ETL. Alterações no formato da resposta podem quebrar transformações de dados ou gerar inconsistências em relatórios e dashboards.",

    "Jobs assíncronos e workers em background podem depender da API para executar tarefas programadas ou processar filas de mensagens. Quando um contrato muda, esses processos podem falhar silenciosamente, tornando o problema difícil de detectar rapidamente.",

    "Integrações externas utilizam a API como parte de sistemas de terceiros ou parcerias comerciais. Mudanças incompatíveis podem quebrar essas integrações, causando falhas em fluxos de negócio que estão fora do controle direto da equipe que mantém o serviço."

    ],
    distributedDifficultyTitle: "Por que isso se torna mais difícil em sistemas distribuídos",

    distributedDifficultyIntro: `
    Em arquiteturas modernas, a resposta para uma única ação do usuário raramente depende de um único sistema.
    <br><br>
    Entre a requisição inicial e o resultado final, costuma existir uma cadeia de componentes intermediários, cada um com suas próprias responsabilidades, contratos e pontos de falha.
    `,

    distributedDifficultyFlowTitle: "Clique em cada etapa da cadeia:",

    distributedDifficultyFlow: [
    {
        name: "Client",
        short: "origem da ação",
        role: "É onde a interação começa: um clique, um envio de formulário, uma compra ou qualquer outra ação iniciada pelo usuário.",
        risk: "Mudanças em payload, headers, autenticação ou formato esperado podem impedir que a requisição saia corretamente da ponta.",
        impact: "O problema já nasce na borda do sistema, com erro aparente para o usuário ou comportamento inconsistente."
    },
    {
        name: "API Gateway",
        short: "entrada do ecossistema",
        role: "Centraliza entrada, roteamento, autenticação, rate limiting e outras preocupações transversais.",
        risk: "Um contrato alterado pode quebrar validações, regras de roteamento, headers exigidos ou transformação de requisições.",
        impact: "A chamada pode falhar antes de chegar ao serviço de negócio, dificultando identificar a origem real."
    },
    {
        name: "Auth Service",
        short: "validação de identidade",
        role: "Valida tokens, permissões e contexto de acesso para liberar a continuidade do fluxo.",
        risk: "Mudanças em claims, estrutura de token ou regras esperadas por outros serviços criam incompatibilidades sutis.",
        impact: "Fluxos inteiros podem ser bloqueados mesmo quando a lógica principal parece correta."
    },
    {
        name: "Order Service",
        short: "regra de negócio",
        role: "Processa a intenção principal do usuário e coordena parte relevante das regras do domínio.",
        risk: "Aqui, contratos mudados afetam entrada, saída, eventos publicados e integração com serviços adjacentes.",
        impact: "O sistema pode continuar funcionando parcialmente, mas com interpretações erradas ou decisões incorretas."
    },
    {
        name: "Payment Service",
        short: "transação sensível",
        role: "Lida com pagamento, confirmação financeira e integração com provedores externos.",
        risk: "Qualquer mudança em campos monetários, status ou confirmação de transação pode gerar efeitos graves.",
        impact: "Cobranças falham, estados ficam divergentes ou o usuário vê um resultado diferente do que realmente ocorreu."
    },
    {
        name: "Queue",
        short: "processamento desacoplado",
        role: "Permite que parte do trabalho continue de forma assíncrona, desacoplando etapas da execução imediata.",
        risk: "Mudanças em schema de eventos ou no significado dos campos podem não quebrar imediatamente, mas corromper consumidores posteriores.",
        impact: "O problema fica silencioso e só aparece depois, longe do ponto onde a alteração foi feita."
    },
    {
        name: "Worker",
        short: "execução em segundo plano",
        role: "Consome eventos ou tarefas e executa ações posteriores, como conciliação, envio de notificações ou atualizações.",
        risk: "Se o worker espera um contrato antigo, ele pode falhar ou processar dados errados sem visibilidade imediata.",
        impact: "A cadeia parece saudável no começo, mas falha em etapas secundárias importantes."
    },
    {
        name: "Database",
        short: "estado persistido",
        role: "Consolida o resultado final em armazenamento persistente, materializando o estado da operação.",
        risk: "Mudanças anteriores podem gravar dados errados, incompletos ou inconsistentes.",
        impact: "O erro deixa de ser só operacional e passa a afetar o estado real do sistema."
    }
    ],

    distributedDifficultyExtrasTitle: "Além disso, muitas arquiteturas também incluem:",
    distributedDifficultyExtras: [
    "caches distribuídos",
    "sistemas de mensageria",
    "integrações externas",
    "pipelines de processamento assíncrono"
    ],

    distributedDifficultyConclusion: `
    Em muitos casos, uma única ação do usuário pode acionar múltiplos serviços, eventos e dependências indiretas.
    <br><br>
    Quando um contrato muda, o impacto não fica restrito ao ponto onde a mudança foi feita — ele pode se espalhar por toda essa cadeia.
    `,
    contractChangesTitle: "Tipos de mudanças em contratos",

    contractChangesIntro: `
    Nem todas as mudanças em um contrato produzem o mesmo impacto.
    <br><br>
    Algumas são relativamente seguras, enquanto outras podem quebrar consumidores imediatamente.
    `,

    compatibleChangesTitle: "Mudanças compatíveis",

    compatibleChangesText: `
    Mudanças compatíveis são aquelas que não afetam consumidores existentes.
    <br><br>
    Por exemplo, adicionar um campo opcional em uma resposta da API.
    <br><br>
    Consumidores antigos que não conhecem esse novo campo simplesmente o ignoram.
    <br><br>
    Esse tipo de mudança é considerado <span style="color:white;font-weight:500">compatível com versões anteriores</span>.
    `,

    breakingChangesTitle: "Mudanças incompatíveis",

    breakingChangesText: `
    Algumas mudanças quebram consumidores imediatamente.
    <br><br>
    Por exemplo:
    `,

    breakingChangesList: [
    "remover um campo",
    "renomear um campo",
    "alterar o tipo de um campo",
    "tornar obrigatório um campo que antes era opcional"
    ],

    breakingChangesConclusion: `
    Se um consumidor depende desses elementos, a mudança pode causar falhas no sistema.
    `,

    semanticChangesTitle: "Mudanças semânticas",

    semanticChangesText: `
    Existe ainda um tipo de mudança mais difícil de detectar: mudanças de significado.
    <br><br>
    Considere o seguinte exemplo:
    `,

    semanticChangesConclusion: `
    A estrutura do contrato permanece a mesma, mas o significado mudou.
    <br><br>
    Essas mudanças podem causar <span style="color:white;font-weight:500">erros silenciosos</span> que só são descobertos muito tempo depois.
    `,

    strategiesTitle: "Estratégias para evoluir contratos com segurança",

    strategiesIntro: `
    Com o tempo, várias práticas surgiram para lidar com a evolução de contratos em sistemas distribuídos.
    `,

    strategyCompatibleTitle: "Evolução compatível",

    strategyCompatibleText: `
    Uma estratégia comum é evitar mudanças incompatíveis sempre que possível.
    <br><br>
    Em vez de renomear um campo diretamente, uma abordagem mais segura é introduzir o novo campo e manter o antigo temporariamente.
    <br><br>
    Depois que todos os consumidores migrarem para o novo campo, o antigo pode ser removido.
    <br><br>
    Esse processo é conhecido como <span style="color:white;font-weight:500">depreciação gradual</span>.
    `,

    strategyVersioningTitle: "Versionamento de APIs",

    strategyVersioningText: `
    Outra abordagem é criar novas versões da API quando mudanças incompatíveis são necessárias.
    <br><br>
    Isso permite introduzir mudanças sem quebrar consumidores existentes.
    <br><br>
    Por outro lado, manter múltiplas versões da API aumenta a complexidade operacional.
    `,

    strategyContractTestsTitle: "Testes de contrato",

    strategyContractTestsText: `
    Uma abordagem cada vez mais popular é o uso de <span style="color:white;font-weight:500">Consumer-Driven Contract Testing</span>.
    <br><br>
    Nesse modelo, consumidores definem explicitamente quais expectativas possuem em relação ao serviço.
    <br><br>
    Ferramentas como Pact automatizam esse processo e podem impedir que mudanças incompatíveis sejam implantadas.
    `,

    strategySchemaRegistryTitle: "Schema Registry em arquiteturas orientadas a eventos",

    strategySchemaRegistryText: `
    Em sistemas baseados em eventos, ferramentas como Schema Registry garantem compatibilidade entre produtores e consumidores.
    <br><br>
    Antes que um novo schema seja publicado, ele é validado contra versões anteriores para garantir que consumidores existentes continuem funcionando.
    `,

    cultureTitle: "Cultura e responsabilidade compartilhada",

    cultureText: `
    Ferramentas ajudam, mas não resolvem o problema sozinhas.
    <br><br>
    A evolução segura de contratos também depende de cultura organizacional.
    <br><br>
    Equipes precisam reconhecer que contratos entre serviços são parte da infraestrutura do sistema.
    <br><br>
    Eles não são apenas um detalhe de implementação.
    `,

    conclusionTitle: "Por que contratos merecem tanta atenção",

    conclusionText: `
    Microserviços permitem construir sistemas altamente escaláveis e evolutivos.
    <br><br>
    Equipes podem trabalhar de forma independente, serviços podem ser implantados separadamente e novas funcionalidades podem ser adicionadas sem a necessidade de modificar toda a aplicação.
    <br><br>
    Mas essa flexibilidade vem acompanhada de novos desafios.
    <br><br>
    Em sistemas distribuídos, pequenas mudanças podem gerar impactos inesperados.
    <br><br>
    Um simples ajuste em um campo, um tipo alterado ou uma mudança de significado pode afetar consumidores espalhados por diferentes partes da arquitetura.
    <br><br>
    Esses problemas raramente aparecem no momento da mudança.
    <br><br>
    Eles aparecem depois — quando outro serviço tenta utilizar um contrato que já não é mais o mesmo.
    <br><br>
    Por isso, contratos entre serviços são mais do que detalhes de implementação.
    <br><br>
    Eles são parte da <span style="color:white;font-weight:500">infraestrutura invisível</span> que mantém sistemas distribuídos funcionando.
    <br><br>
    Evoluí-los com segurança exige <span style="color:white;font-weight:500">disciplina de engenharia</span>, visibilidade sobre consumidores e práticas que reduzam o risco de breaking changes.
    <br><br>
    Grandes empresas que operam arquiteturas complexas investem fortemente nesse problema.
    `,
    //industryCasesTitle: "Casos reais da indústria",

    industryCases: [

    {
    logo: "netflix",
    description: `
    A Netflix utiliza extensivamente <span style="color:white;font-weight:500">contract testing</span> e 
    <span style="color:white;font-weight:500">schema validation</span> para garantir compatibilidade entre serviços.

    <br><br>

    Essas práticas permitem evoluir centenas de microserviços sem quebrar consumidores existentes.
    `
    },

    {
    logo: "uber",
    description: `
    A Uber desenvolveu ferramentas internas para <span style="color:white;font-weight:500">mapear dependências entre serviços</span>.

    <br><br>

    Esses sistemas ajudam a detectar consumidores antes de mudanças de contrato e evitar 
    <span style="color:white;font-weight:500">breaking changes</span> em produção.
    `
    }
    ],

    finalTitle: `Essas práticas mostram que, em sistemas distribuídos, evoluir contratos não é apenas um detalhe técnico — é uma <span style="color:white;font-weight:500">responsabilidade compartilhada entre equipes</span>.
    <br><br>
    Porque, no fim das contas, às vezes tudo o que basta para iniciar um incidente difícil de diagnosticar é algo aparentemente trivial:
    <br><br>
    <span style="color:white;font-weight:500">mudar o nome de um campo.</span>
    `,
}