// Liga um <a data-componente="link-forms" data-chave="cco"> ao link em config.js > forms.
// Assim o endereço fica num lugar só; sem link configurado, o elemento some
// (ou, com data-sem-link="texto", fica só o texto, sem link).
import { site } from "../config.js";

export default function linkForms(el, { chave, semLink }) {
  const link = site.forms?.[chave];
  if (!link) {
    if (semLink !== "texto") el.remove();
    return;
  }
  el.href = link;
  el.target = "_blank";
  el.rel = "noopener";
}
