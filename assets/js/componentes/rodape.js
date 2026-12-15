// Rodapé: nome do centro acadêmico e o botão do Linktree (config.js > contato.linktree),
// que já reúne as redes e os outros links do CEN.
import { site } from "../config.js";

export default function rodape(el) {
  const { linktree } = site.contato;

  el.outerHTML = `
    <footer class="rodape">
      <div class="container rodape__grade">
        <div><strong>${site.sigla}</strong> · ${site.nome}<br>${site.instituicao}</div>
        ${linktree ? `<a class="rodape__linktree" href="${linktree}" target="_blank" rel="noopener">Linktree do CEN ↗</a>` : ""}
      </div>
    </footer>`;
}
