// Agenda: lista itens com data, agrupados por mês, com filtros
// e a caixinha "Mostrar o que já passou".
// Usada em duas páginas:
//   <div data-componente="agenda" data-fonte="eventos"></div>   (Calendário de eventos)
//   <div data-componente="agenda" data-fonte="provas"></div>    (Calendário de avaliações)

import { carregarEventos } from "../dados/eventos.js";
import { provas } from "../dados/provas.js";
import { materias } from "../dados/materias.js";
import { normalizar } from "../planilha.js";
import { escapar } from "../texto.js";
import { lerData, diasAte, nomeMes, diaSemana, situacao } from "../datas.js";

// Matérias de um semestre ("1" a "10"); sem semestre, as de todos.
const materiasDe = (semestre) =>
  Object.entries(materias)
    .filter(([s]) => !semestre || s === semestre)
    .flatMap(([s, lista]) => lista.map((m) => ({ ...m, semestre: s })));
const mesmaSigla = (a, b) => normalizar(a) === normalizar(b);
const nomeMateria = (sigla) => materiasDe().find((m) => mesmaSigla(m.sigla, sigla))?.nome;

// Cada fonte diz de onde vêm os itens (carregar), como filtrar e como escrever cada item.
// Cada filtro vira uma lista suspensa:
//   opcoes(escolhas): as opções { valor, texto, grupo? }. `escolhas` traz o valor dos filtros
//                     anteriores, para uma lista depender da outra (semestre → matéria).
//   passa(item, valor): se o item aparece quando `valor` está escolhido.
// `carregar` é sempre assíncrona: eventos vêm da planilha (internet); provas ainda vêm do
// arquivo, mas embrulhadas numa função async para a agenda tratar as duas fontes igual.
const FONTES = {
  eventos: {
    carregar: carregarEventos,
    // Texto da planilha é digitado por pessoas: sempre escapar antes de virar HTML.
    // Para criar um tipo novo, acrescente aqui e use o mesmo nome na planilha.
    // Evento sem tipo, ou com tipo fora da lista, só aparece em "Todos os tipos".
    filtros: [{
      rotulo: "Tipo de evento",
      todos: "Todos os tipos",
      opcoes: () => ["Acadêmico", "Integração", "Festa"].map((t) => ({ valor: t, texto: t })),
      // normalizar: "festa", "Festa" e "FESTA " na planilha contam como o mesmo tipo.
      passa: (e, tipo) => normalizar(e.tipo || "") === normalizar(tipo),
    }],
    titulo: (e) => escapar(e.titulo),
    meta: (e) => escapar([e.hora, e.local].filter(Boolean).join(" · ")),
    vazio: "Nenhum evento marcado por enquanto. Fique de olho no Instagram!",
    vazioFiltro: "Nenhum evento deste tipo por enquanto.",
  },
  provas: {
    carregar: async () => provas,
    filtros: [
      {
        rotulo: "Semestre",
        todos: "Todos os semestres",
        opcoes: () => Object.keys(materias).map((s) => ({ valor: s, texto: `${s}º semestre` })),
        passa: (p, semestre) => materiasDe(semestre).some((m) => mesmaSigla(m.sigla, p.sigla)),
      },
      {
        rotulo: "Matéria",
        todos: "Todas as matérias",
        opcoes: ([semestre]) => materiasDe(semestre).map((m) => ({
          valor: m.sigla,
          texto: `${m.sigla} · ${m.nome}`,
          grupo: semestre ? "" : `${m.semestre}º semestre`,
        })),
        passa: (p, sigla) => mesmaSigla(p.sigla, sigla),
      },
    ],
    titulo: (p) => `<span class="agenda__sigla">${escapar(p.sigla)}</span> ${escapar([p.avaliacao, nomeMateria(p.sigla)].filter(Boolean).join(" · "))}`,
    meta: (p) => escapar([p.hora, p.sala].filter(Boolean).join(" · ")),
    vazio: "Nenhuma avaliação marcada daqui para a frente.",
    vazioFiltro: "Nenhuma avaliação encontrada com esses filtros.",
    semDados: "As datas das avaliações ainda não foram cadastradas. Volte em breve.",
  },
};

export default async function agenda(el, { fonte = "eventos" }) {
  const cfg = FONTES[fonte];

  // Os dados podem demorar ou falhar: mostramos "carregando" e, se der errado, um aviso.
  el.innerHTML = `<p class="agenda__meta" role="status">Carregando agenda…</p>`;
  let itens;
  try {
    itens = await cfg.carregar();
  } catch (erro) {
    console.error(`Não foi possível carregar ${fonte}:`, erro);
    el.innerHTML = `<div class="agenda__vazio" role="alert">Não foi possível carregar a agenda agora.
      Tente recarregar a página daqui a pouco.</div>`;
    return;
  }

  // Ordem cronológica: data e, no mesmo dia, hora (numeric: "7h30" vem antes de "13h10").
  const todos = itens
    .map((item) => ({ ...item, _data: lerData(item.data) }))
    .sort((a, b) => a._data - b._data || (a.hora || "").localeCompare(b.hora || "", "pt-BR", { numeric: true }));

  // Os controles são montados uma vez; só a lista é refeita a cada mudança (assim o foco não se perde).
  el.innerHTML = `
    <div class="filtros">
      <div class="filtros__listas">
        ${cfg.filtros.map((f) => `<label class="filtros__tipo">${f.rotulo}<select></select></label>`).join("")}
      </div>
      <label class="filtros__passados"><input type="checkbox"> Mostrar o que já passou</label>
    </div>
    <div aria-live="polite"></div>`;
  const selecoes = [...el.querySelectorAll("select")];
  const passados = el.querySelector("input");
  const lista = el.querySelector("[aria-live]");

  // Refaz as opções dos filtros a partir do número `inicio`. A escolha continua valendo se
  // ainda existir na lista nova; senão, volta para "todos". Lista sem opções fica desligada.
  function montarOpcoes(inicio) {
    for (let n = inicio; n < selecoes.length; n++) {
      const opcoes = cfg.filtros[n].opcoes(selecoes.slice(0, n).map((s) => s.value));
      const atual = selecoes[n].value;
      const grupos = new Map();
      for (const o of opcoes) {
        const grupo = o.grupo || "";
        grupos.set(grupo, (grupos.get(grupo) || "") + `<option value="${escapar(o.valor)}">${escapar(o.texto)}</option>`);
      }
      selecoes[n].innerHTML = `<option value="">${cfg.filtros[n].todos}</option>` +
        [...grupos].map(([g, html]) => (g ? `<optgroup label="${escapar(g)}">${html}</optgroup>` : html)).join("");
      selecoes[n].value = opcoes.some((o) => o.valor === atual) ? atual : "";
      selecoes[n].disabled = !opcoes.length;
    }
  }

  function desenhar() {
    const visiveis = todos.filter((i) =>
      cfg.filtros.every((f, n) => !selecoes[n].value || f.passa(i, selecoes[n].value)) &&
      (passados.checked || diasAte(i._data) >= 0));

    // Agrupa por mês mantendo a ordem cronológica.
    const meses = new Map();
    for (const i of visiveis) {
      const chave = nomeMes(i._data);
      if (!meses.has(chave)) meses.set(chave, []);
      meses.get(chave).push(i);
    }
    const blocos = [...meses]
      .map(([mes, itens]) => `<h2 class="agenda__mes">${mes}</h2>
        <ul class="agenda__lista">${itens.map((i) => linha(i, cfg)).join("")}</ul>`)
      .join("");

    const aviso = !todos.length && cfg.semDados ? cfg.semDados
      : selecoes.some((s) => s.value) ? cfg.vazioFiltro : cfg.vazio;
    lista.innerHTML = blocos || `<div class="agenda__vazio">${aviso}</div>`;
  }

  el.addEventListener("change", ({ target }) => {
    const n = selecoes.indexOf(target);
    if (n >= 0) montarOpcoes(n + 1);
    desenhar();
  });
  montarOpcoes(0);
  desenhar();
}

function linha(item, cfg) {
  const dias = diasAte(item._data);
  const etiqueta = situacao(dias);
  // Só aceita links http(s): um "javascript:..." digitado na planilha não vira link.
  const link = /^https?:\/\//i.test(item.link || "") ? ` <a href="${escapar(item.link)}" rel="noopener">mais informações</a>` : "";
  return `
    <li class="agenda__item${dias < 0 ? " agenda__item--passado" : ""}">
      <div class="agenda__data" aria-hidden="true">
        <span class="agenda__dia">${item._data.getDate()}</span>
        <span class="agenda__semana">${diaSemana(item._data)}</span>
      </div>
      <div>
        <p class="agenda__titulo">${cfg.titulo(item)}
          ${etiqueta ? `<span class="etiqueta etiqueta--${etiqueta.classe}">${etiqueta.texto}</span>` : ""}</p>
        <p class="agenda__meta"><span class="sr-only">${item._data.toLocaleDateString("pt-BR")} · </span>${cfg.meta(item)}</p>
        ${item.descricao || link ? `<p class="agenda__desc">${escapar(item.descricao || "")}${link}</p>` : ""}
      </div>
    </li>`;
}
