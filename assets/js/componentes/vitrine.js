// Vitrine dos produtos do CEN. Clicar num cartão abre a tela do produto (fotos, medidas e "Quero").
// O botão "Quero" abre o WhatsApp (ou o Instagram) com uma mensagem pronta.
// Não há pagamento online: a venda é combinada com a gestão.
//
// A tela aberta fica no endereço (produtos/#camiseta-do-cen): dá para mandar o link de um
// produto, e o "voltar" do celular fecha a tela em vez de sair da página.
import { produtos } from "../dados/produtos.js";
import { site } from "../config.js";
import { url } from "../site.js";
import { escapar, apelidoUrl } from "../texto.js";

const real = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const COLUNAS = { largura: "Largura", comprimento: "Comprimento", manga: "Manga" };

function linkPedido(produto) {
  const msg = `Olá, CEN! Tenho interesse em: ${produto.nome} (${real(produto.preco)}).`;
  const { whatsapp, instagram, email } = site.contato;
  if (whatsapp) return `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
  if (instagram) return `https://ig.me/m/${instagram}`;
  if (email) return `mailto:${email}?subject=${encodeURIComponent("Pedido: " + produto.nome)}&body=${encodeURIComponent(msg)}`;
  return null;
}

// Peças usadas tanto no cartão quanto na tela do produto.
const imagem = (foto, alt) => foto
  ? `<img src="${url(foto.arquivo)}" alt="${escapar(alt)}">`
  : `<img class="produto__logo" src="${url("assets/img/logo-cen.png")}" alt="">`;

const selo = (p) => p.esgotado
  ? `<span class="etiqueta etiqueta--passado produto__selo">esgotado</span>`
  : p.exemplo ? `<span class="etiqueta etiqueta--hoje produto__selo">exemplo</span>`
  : p.novo ? `<span class="etiqueta etiqueta--hoje produto__selo">novo</span>` : "";

const avisoExemplo = (p) => p.exemplo
  ? `<p class="aviso">Este é só um exemplo: o produto ainda não está à venda, e o preço e as medidas são ilustrativos.</p>` : "";

const botaoQuero = (p, classe = "") => {
  const pedido = linkPedido(p);
  return p.esgotado || !pedido ? "" : `<a class="botao ${classe}" href="${pedido}" target="_blank" rel="noopener">Quero</a>`;
};

function cartao(p) {
  return `
    <article class="produto${p.esgotado ? " produto--esgotado" : ""}">
      <div class="produto__foto">${imagem(p.fotos?.[0], "")}${selo(p)}</div>
      <div class="produto__corpo">
        <h2 class="produto__nome"><a href="#${apelidoUrl(p.nome)}" aria-haspopup="dialog">${escapar(p.nome)}</a></h2>
        <span class="produto__preco">${real(p.preco)}</span>
        ${p.descricao ? `<p class="muted">${escapar(p.descricao)}</p>` : ""}
        ${avisoExemplo(p)}
        <div class="produto__acoes">${botaoQuero(p)}<span class="produto__mais" aria-hidden="true">Ver detalhes</span></div>
      </div>
    </article>`;
}

function tabelaMedidas(medidas) {
  const colunas = Object.keys(COLUNAS).filter((c) => medidas.some((m) => m[c]));
  return `
    <h3>Tabela de medidas</h3>
    <table class="medidas">
      <thead><tr><th scope="col">Tamanho</th>${colunas.map((c) => `<th scope="col">${COLUNAS[c]}</th>`).join("")}</tr></thead>
      <tbody>${medidas.map((m) => `<tr><th scope="row">${escapar(m.tamanho)}</th>
        ${colunas.map((c) => `<td>${m[c] ? `${escapar(m[c])} cm` : "–"}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
    <p class="aviso">Os tamanhos disponíveis precisam ser consultados com a gestão antes do pedido.</p>`;
}

function detalhe(p) {
  const fotos = p.fotos || [];
  const alt = (f) => `${p.nome}: ${f.legenda}`;
  return `
    <button class="detalhe__fechar" type="button" aria-label="Fechar" autofocus>✕</button>
    <div class="detalhe__grade">
      <div class="detalhe__fotos">
        <div class="produto__foto">${imagem(fotos[0], fotos[0] ? alt(fotos[0]) : "")}${selo(p)}</div>
        ${fotos.length > 1 ? `<div class="detalhe__miniaturas">${fotos.map((f, n) => `
          <button type="button" data-foto="${n}" aria-pressed="${n === 0}" aria-label="Ver foto: ${escapar(f.legenda)}">
            <img src="${url(f.arquivo)}" alt=""></button>`).join("")}</div>` : ""}
      </div>
      <div class="detalhe__texto">
        <h2 id="detalhe-nome">${escapar(p.nome)}</h2>
        <p class="produto__preco">${real(p.preco)}</p>
        ${p.descricao ? `<p>${escapar(p.descricao)}</p>` : ""}
        ${avisoExemplo(p)}
        ${p.medidas?.length ? tabelaMedidas(p.medidas) : ""}
        ${botaoQuero(p, "botao--grande")}
      </div>
    </div>`;
}

export default function vitrine(el) {
  if (!produtos.length) {
    el.innerHTML = `<div class="agenda__vazio">A loja ainda está sendo montada. Em breve, os produtos do CEN aparecem aqui.</div>`;
    return;
  }
  el.innerHTML = `
    <div class="vitrine">${produtos.map(cartao).join("")}</div>
    ${linkPedido(produtos[0]) ? "" : `<p class="aviso">Para comprar, fale com a gestão do CEN.</p>`}
    <dialog class="detalhe" aria-labelledby="detalhe-nome"></dialog>`;

  const tela = el.querySelector("dialog");

  function seguirEndereco() {
    const produto = produtos.find((p) => `#${apelidoUrl(p.nome)}` === location.hash);
    if (!produto) return tela.close();
    tela.innerHTML = detalhe(produto);
    if (!tela.open) tela.showModal();
    tela.scrollTop = 0;

    const grande = tela.querySelector(".produto__foto img");
    tela.querySelectorAll("[data-foto]").forEach((botao, n, todos) => botao.addEventListener("click", () => {
      grande.src = url(produto.fotos[n].arquivo);
      grande.alt = `${produto.nome}: ${produto.fotos[n].legenda}`;
      todos.forEach((b) => b.setAttribute("aria-pressed", b === botao));
    }));
  }

  // Fecha no X, clicando fora ou com Esc (o <dialog> já cuida do Esc).
  tela.addEventListener("click", (ev) => {
    if (ev.target === tela || ev.target.closest(".detalhe__fechar")) tela.close();
  });
  // Ao fechar, tira o produto do endereço sem recarregar nem rolar a página.
  tela.addEventListener("close", () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  addEventListener("hashchange", seguirEndereco);
  seguirEndereco();
}
