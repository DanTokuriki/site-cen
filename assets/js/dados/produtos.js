// PRODUTOS DO CEN
//
//   nome:      nome do produto, sem repetir (obrigatório)
//   preco:     número, em reais. Use ponto para centavos: 59.9 (obrigatório)
//   fotos:     lista de { arquivo, legenda }. A primeira é a capa; todas aparecem na tela do produto.
//              arquivo: caminho a partir da raiz, ex.: "assets/img/produtos/camiseta.jpg"
//              legenda: o que a foto mostra, ex.: "Costas"
//              Use fotos quadradas (1000 × 1000 px). Sem foto, aparece a logo do CEN.
//   descricao: uma frase (opcional)
//   medidas:   tabela de medidas, em centímetros, uma linha por tamanho (opcional):
//              { tamanho: "P", largura: 0, comprimento: 0, manga: 0 }
//              Uma medida que nenhum tamanho tem não vira coluna.
//   novo:      true mostra o selo "novo" (opcional)
//   exemplo:   true mostra o selo "exemplo" e avisa que o produto não está à venda (opcional)
//   esgotado:  true deixa o cartão cinza e tira o botão (opcional)

export const produtos = [
  // EXEMPLO: preço, medidas e imagens são inventados. Apagar quando entrar o primeiro produto de verdade.
  {
    nome: "Camiseta do CEN (exemplo)",
    preco: 50,
    descricao: "Preta, com a caveira do CEN no peito.",
    fotos: [
      { arquivo: "assets/img/produtos/exemplo-camiseta.svg", legenda: "Frente" },
      { arquivo: "assets/img/produtos/exemplo-camiseta-costas.svg", legenda: "Costas" },
      { arquivo: "assets/img/produtos/exemplo-camiseta-detalhe.svg", legenda: "Detalhe da estampa" },
    ],
    medidas: [
      { tamanho: "P", largura: 50, comprimento: 70, manga: 20 },
      { tamanho: "M", largura: 53, comprimento: 72, manga: 21 },
      { tamanho: "G", largura: 56, comprimento: 74, manga: 22 },
      { tamanho: "GG", largura: 60, comprimento: 76, manga: 23 },
    ],
    exemplo: true,
  },
];
