function abrirCarta() {
  const carta = document.getElementById("tela-carta");
  trocarTela("tela-carta");
  
  // Força o scroll voltar para o início (caso a pessoa tenha voltado e entrado de novo)
  setTimeout(() => {
    carta.scrollTo({ left: 0, behavior: 'smooth' });
  }, 100);
}

function recusar() {
  trocarTela("tela-nao");
}

function voltar() {
  trocarTela("tela-inicial");
}

function trocarTela(id) {
  // Remove a classe ativa de todas as telas
  document.querySelectorAll(".tela").forEach(tela => {
    tela.classList.remove("ativa");
  });

  // Adiciona na tela desejada
  const telaAlvo = document.getElementById(id);
  telaAlvo.classList.add("ativa");
}