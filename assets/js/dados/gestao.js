// GESTÃO ATUAL DO CEN
// Trocar este arquivo a cada gestão nova. Fonte: Carta Programa da Chapa Stella Maris (2027).
//
//   logo:         caminho da imagem a partir da raiz (PNG com fundo transparente)
//   apresentacao: um texto por parágrafo
//   destaques:    quando, titulo e texto
//   equipe:       grupos; cada grupo tem cargos, e cada cargo tem uma lista de pessoas.
//                 `funcao` é opcional ("Titular", "Suplente"). `completo` é o nome do cargo no carômetro.
//   fotos:        carômetro. Nome igual ao da equipe + caminho da foto (quadrada, 600 × 600 px, em
//                 assets/img/gestao/). Quem não tem foto aparece com as iniciais.

export const gestao = {
  nome: "Stella Maris",
  ano: 2027,
  logo: "assets/img/logo-stella-maris.png",

  apresentacao: [
    "A Stella Maris nasce do desejo de dar continuidade ao trabalho construído pelas gestões anteriores do CEN e, ao mesmo tempo, de levar o Centro Acadêmico a um novo patamar.",
    "O nome significa “Estrela do Mar”, em latim, e faz referência à estrela que, por séculos, guiou os navegantes em alto-mar. Assim como ela, queremos ser uma referência para os alunos da Naval ao longo de toda a graduação.",
  ],

  fotos: {
    // "Nome Completo": "assets/img/gestao/nome.jpg",
  },

  equipe: [
    {
      grupo: "Alta gestão",
      cargos: [
        { cargo: "Presidência", pessoas: [{ nome: "Marília Martins Troppmair", apelido: "Mari" }] },
        { cargo: "Vice-presidência", pessoas: [{ nome: "Guilherme Santos Souza", apelido: "Gui" }, { nome: "Livia de Souza Machado", apelido: "Lili" }] },
        { cargo: "Tesouraria", pessoas: [{ nome: "Dan Tokuriki Nakagawa", apelido: "Dan" }] },
        { cargo: "Secretaria", pessoas: [{ nome: "João Vitor Gonzaga", apelido: "Gonzaguinha" }] },
        { cargo: "Diretoria Geral", pessoas: [{ nome: "Paolo Lourenço Mazetti", apelido: "Paolo" }, { nome: "Dan Tokuriki Nakagawa", apelido: "Dan" }, { nome: "João Vitor Gonzaga", apelido: "Gonzaguinha" }] },
        { cargo: "Comissão Contra Opressão (CCO)", pessoas: [{ nome: "Paolo Lourenço Mazetti", apelido: "Paolo" }, { nome: "Dan Tokuriki Nakagawa", apelido: "Dan" }] },
        { cargo: "Gestão de Pessoas (GP)", pessoas: [{ nome: "Marília Martins Troppmair", apelido: "Mari" }, { nome: "Guilherme Santos Souza", apelido: "Gui" }] },
      ],
    },
    {
      grupo: "Diretorias",
      cargos: [
        { cargo: "Acadêmica", completo: "Diretoria Acadêmica", pessoas: [{ nome: "Helena Bernardi", apelido: "Helena" }] },
        { cargo: "Artes e Produtos", completo: "Diretoria de Artes e Produtos", pessoas: [{ nome: "Manuela Paglione", apelido: "Manu" }, { nome: "Gustavo Chaves", apelido: "Chaves" }, { nome: "David Yuji", apelido: "David" }] },
        { cargo: "Comunicação", completo: "Diretoria de Comunicação", pessoas: [{ nome: "Enzo Yudi", apelido: "Yudi" }] },
        { cargo: "Eventos", completo: "Diretoria de Eventos", pessoas: [{ nome: "Enzo Yudi", apelido: "Yudi" }] },
        { cargo: "Financeira", completo: "Diretoria Financeira", pessoas: [{ nome: "Gustavo Chaves", apelido: "Chaves" }, { nome: "Manuela Paglione", apelido: "Manu" }, { nome: "Mariana Borges", apelido: "Sonic" }] },
        { cargo: "Infraestrutura", completo: "Diretoria de Infraestrutura", pessoas: [{ nome: "Helena Bernardi", apelido: "Helena" }, { nome: "Enzo Yudi", apelido: "Yudi" }] },
        { cargo: "Social", completo: "Diretoria Social", pessoas: [{ nome: "Mariana Balta", apelido: "Mariana" }] },
      ],
    },
    {
      grupo: "Representantes Discentes",
      foraDoCarometro: true, // os cargos de RD aparecem só na lista
      descricao: "Fazem a ponte entre alunos e professores e levam as demandas dos estudantes aos órgãos colegiados.",
      cargos: [
        { cargo: "CAEMMEN", pessoas: [{ nome: "Paolo Lourenço Mazetti", apelido: "Paolo", funcao: "Titular" }, { nome: "Enzo Yudi", apelido: "Yudi", funcao: "Suplente" }] },
        { cargo: "CoC PNV", pessoas: [{ nome: "Guilherme Santos Souza", apelido: "Gui", funcao: "Titular" }, { nome: "João Vitor Gonzaga", apelido: "Gonzaguinha", funcao: "Suplente" }] },
        { cargo: "Conselho do PNV", pessoas: [{ nome: "Marília Martins Troppmair", apelido: "Mari", funcao: "Titular" }, { nome: "Dan Tokuriki Nakagawa", apelido: "Dan", funcao: "Suplente" }] },
        { cargo: "Comissão de Graduação", pessoas: [{ nome: "Guilherme Santos Souza", apelido: "Gui", funcao: "Titular" }, { nome: "Livia de Souza Machado", apelido: "Lili", funcao: "Suplente" }] },
      ],
    },
  ],

  destaques: [
    { quando: "Recepção 2027", titulo: "IntegraPoli com trilhas", texto: "Uma trilha própria para cada curso e mais atividades de integração entre as engenharias. O formato depende da comissão organizadora." },
    { quando: "Maio de 2027", titulo: "SENO", texto: "Semana de Engenharia Naval e Oceânica: minicursos, palestras e visitas técnicas, com feira de estágios e painel com ex-alunos." },
    { quando: "Novembro de 2027", titulo: "ENAV na Poli", texto: "A Naval da Poli sedia o Encontro Nacional dos Estudantes de Engenharia Naval, organizado pela gestão." },
    { quando: "Nova diretoria", titulo: "Infraestrutura", texto: "Não só conservar, mas melhorar e ampliar o espaço e os recursos do CEN." },
  ],

  missao: "Garantir a realização das atividades típicas de Centro Acadêmico, otimizando e ampliando o que já funciona, e levar as demandas dos estudantes aos demais órgãos da universidade.",
  visao: "Tornar o CEN uma entidade representativa e presente na vida dos alunos, disponível para acolhê-los e ajudá-los da melhor maneira possível.",
  valores: ["Transparência", "Amizade", "Responsabilidade", "Respeito", "Empatia", "Companheirismo", "União"],
};
