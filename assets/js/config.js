// Configuração geral do site: nome, links e menu.
// Quase tudo que muda de uma gestão para outra está aqui.

export const site = {
  sigla: "CEN",
  nome: "Centro Acadêmico da Engenharia Naval e Oceânica",
  instituicao: "Escola Politécnica da USP",

  // Link da pasta compartilhada da Naval no Google Drive.
  // No Drive: botão direito na pasta > Compartilhar > "Qualquer pessoa com o link" > Copiar link.
  // Deixe "" enquanto não tiver o link: a página do Drive mostra um aviso no lugar do botão.
  drive: "https://drive.google.com/drive/folders/1Dr0uAWSzGJLsaeWPdo1eqtAxhg1XXCkZ",

  // Planilhas do Google que alimentam o site. A gestão edita a planilha e o site atualiza sozinho.
  //   id:  o trecho do link da planilha entre /d/ e /edit
  //   aba: nome da aba ("" = primeira aba)
  // A planilha precisa estar em Compartilhar > "Qualquer pessoa com o link: Leitor".
  planilhas: {
    eventos: { id: "1XpZrb60GKV9vTQNPPsmI_rd_51Xgh9oZNm1oUa9kvNY", aba: "" },
  },

  // Formulários do Google.
  forms: {
    cco: "https://forms.gle/VsF2szpZvXbdxQ4r9", // Comissão Contra Opressão (box da página inicial e menu)
    material: "", // contribuir com material para o Drive (página do Drive). Com "", o texto aparece sem link.
  },

  contato: {
    linktree: "https://linktr.ee/CENPOLIUSP", // botão no rodapé
    email: "",          // ex.: "cen@usp.br"
    instagram: "cenpoliusp",      // só o usuário, sem @. ex.: "cen.usp"
    whatsapp: "",       // número com DDI e DDD, só dígitos. ex.: "5511999999999" (usado nos pedidos da loja)
  },

  // Itens do menu, na ordem em que aparecem. `caminho` é relativo à raiz do site.
  menu: [
    { rotulo: "Início", caminho: "" },
    { rotulo: "Eventos", caminho: "eventos/" },
    { rotulo: "Avaliações", caminho: "provas/" },
    { rotulo: "Produtos", caminho: "produtos/" },
    { rotulo: "Drive", caminho: "drive/" },
    { rotulo: "Gestão", caminho: "gestao/" },
  ],
};
