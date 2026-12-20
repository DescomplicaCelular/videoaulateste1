// ===== EDITE AQUI =====
// Número do WhatsApp do suporte, com 55 + DDD + número (só dígitos). Ex.: "5588999999999"
const WHATSAPP_NUMERO = "5500000000000";
const WHATSAPP_MENSAGEM = "Olá! Preciso de ajuda com as aulas do Descomplica Celular.";

// Ordem das aulas. O primeiro item é o vídeo de boas-vindas.
const AULAS = [
  { titulo: "Boas-vindas", capa: "capas/boas-vindas.jpg", id: "ZmhjyHPEEuk" },
  { titulo: "Aumentar as letras do celular", capa: "capas/01.jpg", id: "kdi6P9YRlz0" },
  { titulo: "Mudar o toque do celular", capa: "capas/02.jpg", id: "42pnnFlyDW4" },
  { titulo: "Como copiar, colar e recortar", capa: "capas/03.jpg", id: "TClJ86tHHFA" },
  { titulo: "Luz de fundo", capa: "capas/04.jpg", id: "hSCw6-4LLUQ" },
  { titulo: "Recado na tela de bloqueio", capa: "capas/05.jpg", id: "YbhCVRHaol0" },
  { titulo: "Temas do WhatsApp", capa: "capas/06.jpg", id: "E9GvSELoFCA" },
  { titulo: "Como descobrir senhas salvas", capa: "capas/07.jpg", id: "dJsSVEtC2Bk" },
  { titulo: "Recuperar fotos na lixeira", capa: "capas/08.jpg", id: "de6UYcA3Zcc" },
  { titulo: "Como ocultar aplicativos", capa: "capas/09.jpg", id: "zorsI_b7U_4" },
  { titulo: "Como fazer figurinha para WhatsApp", capa: "capas/10.jpg", id: "28ZeXhii6yc" }
];

const $ = (s) => document.querySelector(s);
const grade = $("#grade");

AULAS.slice(1).forEach((a, n) => {
  const b = document.createElement("button");
  b.className = "card";
  b.dataset.i = n + 1;
  b.innerHTML = `<img src="${a.capa}" alt="${a.titulo}" loading="lazy"><span class="num">Aula ${n + 1}</span>`;
  grade.appendChild(b);
});

function abrir(i) {
  const a = AULAS[i];
  $("#titulo").textContent = i === 0 ? a.titulo : `Aula ${i}: ${a.titulo}`;
  $("#player").src = `https://www.youtube-nocookie.com/embed/${a.id}?rel=0&autoplay=1`;
  $("#abrir").href = `https://youtu.be/${a.id}`;
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#fechar").focus();
}
function fechar() {
  $("#modal").hidden = true;
  $("#player").src = "";
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const c = e.target.closest(".card");
  if (c) abrir(+c.dataset.i);
  else if (e.target === $("#modal")) fechar();
});
$("#fechar").addEventListener("click", fechar);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
$("#suporte").href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
