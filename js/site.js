// ============================================================
// LINK DOS BOTÕES "Garantir Vaga" e "Quero Dominar o OpenTelemetry".
// Por enquanto: formulário da pré-lista do curso (Google Forms).
// Quando as vendas abrirem, troque pelo link do checkout da Hotmart.
// Se o valor não começar com https://, os botões levam à seção de preço.
// ============================================================
const LINK_COMPRA = "https://docs.google.com/forms/d/e/1FAIpQLScZ8le1P6u7MSOpT0EDIFvapNOMSpcMpUh1C85qStDi93vwzg/viewform";

// Aplica o link de compra a todos os botões marcados com "js-compra".
if (LINK_COMPRA.startsWith("https://")) {
  document.querySelectorAll(".js-compra").forEach(function (a) {
    a.href = LINK_COMPRA;
    a.target = "_blank";
    a.rel = "noopener";
  });
}
