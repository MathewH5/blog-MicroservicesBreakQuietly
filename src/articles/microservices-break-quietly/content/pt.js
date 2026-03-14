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
    smallChangeTitle: "Quando a mudança parece pequena demais para dar errado",

    smallChangeIntro: `
    Quase nenhuma quebra em sistemas distribuídos começa com a sensação de desastre.
    <br><br>
    Na maioria das vezes, tudo começa com uma mudança que parece simples, localizada e até inocente.
    `,

    smallChangeSteps: [
    {
        title: "1. A alteração parece pequena",
        text: "Um campo é renomeado, um valor muda de significado, uma propriedade passa a ser opcional ou um formato de resposta é ajustado."
    },
    {
        title: "2. O serviço continua funcionando",
        text: "Os testes locais passam, a API sobe normalmente e, do ponto de vista do time produtor, nada parece quebrado."
    },
    {
        title: "3. Os consumidores reagem em silêncio",
        text: "Alguns falham imediatamente. Outros continuam rodando, mas passam a interpretar dados incorretamente ou a tomar decisões erradas."
    },
    {
        title: "4. O problema aparece longe da origem",
        text: "O erro surge em outro serviço, em um dashboard, em um job assíncrono ou até em uma experiência do usuário final."
    }
    ],

    smallChangeConclusion: `
    Esse é um dos aspectos mais traiçoeiros das arquiteturas distribuídas: o ponto onde a mudança é feita raramente é o mesmo ponto onde a falha aparece.
    `,

    smallChangeQuote: `
    Em microserviços, mudanças pequenas não são perigosas apenas pelo que alteram — mas por tudo o que assumimos que não seria afetado.
    `,
}