// Página da gestão atual. Todo o conteúdo vem de dados/gestao.js.
import { gestao } from "../dados/gestao.js";
import { url } from "../site.js";

const pessoa = ({ nome, apelido, funcao }) => {
  // Apelido só aparece quando acrescenta algo ao primeiro nome.
  const extra = apelido && apelido !== nome.split(" ")[0] ? ` <span class="equipe__apelido">(${apelido})</span>` : "";
  return `<dd>${funcao ? `<span class="equipe__funcao">${funcao}</span>` : ""}<span>${nome}${extra}</span></dd>`;
};

// Carômetro: cada pessoa uma vez só, com todos os cargos dela, na ordem em que aparece na equipe.
function carometro({ equipe, fotos }) {
  const pessoas = new Map();
  for (const { cargos, foraDoCarometro } of equipe) {
    if (foraDoCarometro) continue;
    for (const { cargo, completo, pessoas: lista } of cargos) {
      for (const p of lista) {
        if (!pessoas.has(p.nome)) pessoas.set(p.nome, { ...p, cargos: [] });
        pessoas.get(p.nome).cargos.push(completo || cargo);
      }
    }
  }
  const cartoes = [...pessoas.values()].map(({ nome, apelido, cargos }) => {
    const partes = nome.split(" ");
    const iniciais = partes[0][0] + partes.at(-1)[0];
    const foto = fotos[nome]
      ? `<img class="carometro__foto" src="${url(fotos[nome])}" alt="Foto de ${nome}" width="600" height="600" loading="lazy">`
      : `<span class="carometro__foto" aria-hidden="true">${iniciais}</span>`;
    return `<li>${foto}<h3>${apelido || partes[0]}</h3><p>${nome}</p><p class="muted">${cargos.join(", ")}</p></li>`;
  });
  return `<section class="gestao__carometro"><h2>Carômetro</h2><ul class="carometro">${cartoes.join("")}</ul></section>`;
}

const grupo = ({ grupo, descricao, cargos }) => `
  <section class="gestao__bloco">
    <div>
      <h2>${grupo}</h2>
      ${descricao ? `<p class="muted">${descricao}</p>` : ""}
    </div>
    <dl class="equipe">
      ${cargos.map(({ cargo, pessoas }) => `<div><dt>${cargo}</dt>${pessoas.map(pessoa).join("")}</div>`).join("")}
    </dl>
  </section>`;

export default function paginaGestao(el) {
  const g = gestao;
  el.innerHTML = `
    <section class="gestao__intro">
      <img src="${url(g.logo)}" alt="Logo da gestão ${g.nome}: uma estrela-do-mar em pinceladas azuis" width="720" height="720">
      <div>
        <h2>${g.nome}</h2>
        ${g.apresentacao.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </section>

    ${carometro(g)}

    ${g.equipe.map(grupo).join("")}

    <section class="gestao__bloco">
      <h2>${g.ano} em destaque</h2>
      <ul class="destaques">
        ${g.destaques.map((d) => `<li><span class="destaques__quando">${d.quando}</span><h3>${d.titulo}</h3><p>${d.texto}</p></li>`).join("")}
      </ul>
    </section>

    <section class="gestao__bloco">
      <h2>Missão, visão e valores</h2>
      <div class="gestao__texto">
        <h3>Missão</h3><p>${g.missao}</p>
        <h3>Visão</h3><p>${g.visao}</p>
        <h3>Valores</h3><p>${g.valores.join(", ")}.</p>
      </div>
    </section>`;
}
