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

// Menu do topo em telas menores: abre no botão e fecha ao escolher um item, com Esc ou clicando fora.
(function () {
  const botao = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  if (!botao || !menu) return;
  function abrir(sim) {
    menu.classList.toggle("aberto", sim);
    botao.setAttribute("aria-expanded", String(sim));
    botao.setAttribute("aria-label", sim ? "Fechar menu" : "Abrir menu");
  }
  botao.addEventListener("click", function () { abrir(!menu.classList.contains("aberto")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) abrir(false); });
  document.addEventListener("click", function (e) { if (!e.target.closest("header")) abrir(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") abrir(false); });
})();
