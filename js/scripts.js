/*VALIDAÇÃO DO FORMULÁRIO DE CONTATO*/

// Aguarda o DOM (conteúdo da página) carregar completamente
document.addEventListener("DOMContentLoaded", function () {

    // Seleciona o formulário pelo ID definido no HTML
    const form = document.getElementById("formContato");

    //Adiciona o evento de escuta para quando o usuário clicar em enviar 
    form.addEventListener("submit", function (event) {

        // Impede o comportamento padrão de recarregar a página antes da validação
        event.preventDefault();

        // Captura os valores dos campos removendo espaços em branco extras
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        //Verificação se todos os campos estão preenchidos
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos antes de enviar.");
            return;  
        }

        // Validação do formato do e-mail usando a expressão regular simples (regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Por favor, insira um endereço de e-mail válido (exemplo: usuario@dominio.com).");
            return; 
        }


        // Exibe uma mensagem de confirmação para o usuário
        alert("Mensagem enviada com sucesso! Obrigado pelo contato.");

        // Limpa os campos do formulário após o sucesso
        form.reset();
    });
});
