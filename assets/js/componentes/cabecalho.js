// Cabeçalho fixo: logo à esquerda e as três barrinhas à direita.
// As barrinhas abrem um <dialog> em tela cheia com todas as abas (config.js > menu).
// O <dialog> já cuida do Esc e de manter o teclado dentro do menu.
import { site } from "../config.js";
import { url } from "../site.js";

export default function cabecalho(el) {
  const atual = location.pathname.replace(/index\.html$/, "");
  const itens = site.menu
    .map(({ rotulo, caminho }) => {
      const href = url(caminho);
      const ativo = new URL(href).pathname === atual;
      return `<li><a href="${href}"${ativo ? ' aria-current="page"' : ""}>${rotulo}</a></li>`;
    });
  if (site.forms?.cco) {
    itens.push(`<li><a href="${site.forms.cco}" target="_blank" rel="noopener">Forms da CCO ↗</a></li>`);
  }

  const marca = `
    <a class="cabecalho__marca" href="${url("")}">
      <img src="${url("assets/img/logo-cen.png")}" alt="" width="44" height="44">
      <span>${site.sigla} · Naval USP</span>
    </a>`;

  el.outerHTML = `
    <header class="cabecalho">
      <div class="container cabecalho__barra">
        ${marca}
        <button class="barrinhas" type="button" aria-label="Abrir menu" aria-haspopup="dialog"><span></span><span></span><span></span></button>
      </div>
      <dialog class="menu" aria-label="Menu">
        <div class="container cabecalho__barra">
          ${marca}
          <button class="barrinhas barrinhas--fechar" type="button" aria-label="Fechar menu" autofocus><span></span><span></span></button>
        </div>
        <nav aria-label="Principal"><ul class="menu__lista">${itens.join("")}</ul></nav>
      </dialog>
    </header>`;

  const menu = document.querySelector("dialog.menu");
  document.querySelector(".barrinhas").addEventListener("click", () => menu.showModal());
  menu.querySelector(".barrinhas--fechar").addEventListener("click", () => menu.close());
  // Fecha ao escolher uma aba (importa quando o link abre em outra guia).
  menu.querySelector("ul").addEventListener("click", (ev) => ev.target.closest("a") && menu.close());
}
