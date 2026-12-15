// Ajudantes de texto usados pelos componentes.

// Todo texto digitado por pessoas passa por aqui antes de virar HTML.
export const escapar = (t = "") =>
  String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// "Camiseta do CEN" -> "camiseta-do-cen" (para usar em endereços).
export const apelidoUrl = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
