const formulario = document.getElementById("forms");

// Validação de formulário
function verificacaoFormulario() {
  const nome = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const telefone = document.getElementById("numeroInput").value.trim();
  const mensagem = document.getElementById("messageInput").value.trim();
  const preferencia = document.querySelector(
    'input[name="preferencia"]:checked',
  );

  let erros = [];

  // Validar se campos estão vazios
  if (nome === "") {
    erros.push("Nome é obrigatório.");
  }

  if (email === "") {
    erros.push("E-mail é obrigatório.");
  }

  if (telefone === "") {
    erros.push("Número de telefone é obrigatório.");
  }

  if (mensagem === "") {
    erros.push("Mensagem é obrigatória.");
  }

  if (!preferencia) {
    erros.push("Preferência é obrigatória.");
  }

  // Se há erros, exibir todos de uma vez
  if (erros.length > 0) {
    alert("Por favor, preencha os seguintes campos:\n\n" + erros.join("\n"));
    return false;
  }

  // Se tudo estiver correto, mostrar mensagem de sucesso
  alert(
    `Obrigado(a) ${nome} por entrar em contato conosco! Enviaremos um retorno em breve.`,
  );
  return true;
}

// Adicionar o event listener FORA da função para evitar duplicação
formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  verificacaoFormulario();
});
