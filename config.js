// Налаштування сайту за замовчуванням: усі, хто відкриває посилання, одразу бачать графіки черг.
// publicTopic — публічний канал графіків (public.topic у svitlo.properties на ноутбуці).
// publicKey — публічний ключ підпису (signing-key.pub з ноутбука): додаток приймає з публічного
// каналу лише повідомлення, підписані відповідним приватним ключем.
window.SVITLO_CONFIG = {
  server: "https://ntfy.sh",
  publicTopic: "svitlo-zakarpattia-cherhy",
  publicKey: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEi4J6VticPxOEpzRYjSXnHJ0O/6Pmmqm2LbtafrpDtQ+fPhuuxBWV4DiZX83LbEWorGZq4z3GlnyNhgzDC/5J4w=="
};
