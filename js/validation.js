
/* ==========================
   MÁSCARA DE TELEFONE
========================== */

const inputTel = document.getElementById("telefone");

if (inputTel) {
    inputTel.addEventListener("input", (event) => {
        let valor = event.target.value.replace(/\D/g, "");

        // Limita a 11 dígitos
        valor = valor.slice(0, 11);

        if (valor.length > 0) {
            valor = "(" + valor;
        }

        if (valor.length > 3) {
            valor = valor.slice(0, 3) + ") " + valor.slice(3);
        }

        if (valor.length > 10) {
            valor = valor.slice(0, 10) + "-" + valor.slice(10);
        } else if (valor.length > 9) {
            valor = valor.slice(0, 9) + "-" + valor.slice(9);
        }

        event.target.value = valor;
    });
}

/* ==========================
   VALIDAÇÃO DO FORMULÁRIO
========================== */

const formulario = document.getElementById("quizForm");

if (formulario) {
    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = document.getElementById("question1").value.trim();
        const email = document.getElementById("question2").value.trim();
        const telefone = document.getElementById("telefone").value;

        const motivo = document.querySelector(
            'input[name="question4"]:checked'
        );

        const interesses = document.querySelectorAll(
            'input[name="question5"]:checked'
        );

        const unidade = document.getElementById("question6").value;
        const data = document.getElementById("date").value;
        const foto = document.getElementById("photo").files[0];

        // Verifica campos obrigatórios
        if (
            !nome ||
            !email ||
            !telefone ||
            !motivo ||
            interesses.length === 0 ||
            !unidade ||
            !data ||
            !foto
        ) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        // Valida o e-mail
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValido.test(email)) {
            alert("Digite um e-mail válido.");
            return;
        }

        // Valida telefone com 10 ou 11 dígitos
        const numerosTelefone = telefone.replace(/\D/g, "");

        if (numerosTelefone.length < 10) {
            alert("Digite um telefone válido.");
            return;
        }

        // Sucesso!
        alert("Formulário preenchido com sucesso!");

        // Limpa os campos
        formulario.reset();
    });
}
