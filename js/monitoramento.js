// Monitoramento da página com Grafana Faro (acessos, performance, erros e session replay).
// As bibliotecas ficam em js/vendor, em versão fixa, sem depender de CDN externa.
// A URL do coletor é pública por natureza: a proteção é a lista de origens
// permitidas (CORS) configurada no Grafana Cloud.
(function () {
  "use strict";
  // Só envia dados do site publicado, nunca de cópias ou testes locais.
  var dominios = ["cursodeopentelemetry.com.br", "www.cursodeopentelemetry.com.br"];
  if (dominios.indexOf(location.hostname) === -1) return;

  var sdk = window.GrafanaFaroWebSdk;
  if (!sdk) return;

  // Uma falha no monitoramento não pode afetar a página.
  try {
    var faro = sdk.initializeFaro({
      url: "https://faro-collector-prod-sa-east-1.grafana.net/collect/0ec180e87b5240de2ac323e27f05e08c",
      app: { name: "Otel - Do Zero a Implementação", version: "1.0.0", environment: "production" }
    });
    if (faro && window.GrafanaFaroWebTracing) {
      faro.instrumentations.add(new window.GrafanaFaroWebTracing.TracingInstrumentation());
    }
    // Session replay: grava navegação, cliques e rolagem para reprodução no Grafana.
    if (faro && window.GrafanaFaroInstrumentationReplay) {
      faro.instrumentations.add(new window.GrafanaFaroInstrumentationReplay.ReplayInstrumentation({
        samplingRate: 1, // fração das sessões gravadas: 1 = 100%, 0.2 = 20%, 0 = desliga
        maskAllInputs: true, // nada do que for digitado é gravado
        maskTextSelector: ".grafana-mask", // use esta classe para esconder um texto
        blockSelector: '.grafana-block, input[type="hidden"]', // ... ou um bloco inteiro
        ignoreSelector: ".grafana-ignore"
      }));
    }
  } catch (e) {
    console.warn("Monitoramento indisponível:", e);
  }
})();
