const inputTel = document.getElementById("telefone");

if (inputTel) {
    inputTel.addEventListener("input", (event) => {
        let valor = event.target.value;

        valor = valor.replace(/\D/g, "");

        if (valor.length > 0) {
            valor = "(" + valor;
        }
        if (valor.length > 3) {
            valor = valor.slice(0, 3) + ") " + valor.slice(3);
        }
        if (valor.length > 10) {
            valor = valor.slice(0, 10) + "-" + valor.slice(10, 15);
        } else if (valor.length > 9) {
            valor = valor.slice(0, 9) + "-" + valor.slice(9);
        }

        event.target.value = valor;
    });
}

document.getElementById('quizForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let question1 = document.getElementById('question1').value;
    let question2 = document.getElementById('question2').value;
    let question3 = document.getElementById('telefone').value;
    let question4 = document.querySelector('input[name="question4"]:checked');
    let hobbies = document.querySelectorAll('input[name="question5"]:checked');
    let question6 = document.getElementById('question6').value;
    let date = document.getElementById('date').value;
    let photo = document.getElementById('photo').files[0];

    if (!question1 || !question2 || !question3 || !question4 || hobbies.length === 0 || !question6 || !date || !photo) {
        alert('por favor, preencha todos os campos antes de enviar.');
        return;
    }

    let dateParts = date.split('-');
    let formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    let reader = new FileReader();
        
    reader.onload = function(event) {
        let photoUrl = event.target.result;

        let resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <h2>Suas Respostas</h2>
            <p><strong>Seu nome:</strong> ${question1}</p>
            <p><strong>Seu email:</strong> ${question2}</p>
            <p><strong>Seu telefone:</strong> ${question3}</p>
            <p><strong>Motivo de sua visita:</strong> ${question4.value}</p>
            <p><strong>Locais que quer visitar:</strong> ${Array.from(hobbies).map(hobby => hobby.value).join(', ')}</p>
            <p><strong>Unidade da visita:</strong> ${question6}</p>
            <p><strong>Data da Visita:</strong> ${formattedDate}</p>
            <p><strong>Foto do documento:</strong></p>
            <img src="${photoUrl}" alt="Sua foto" style="max-width: 100%; height: auto;">
        `;

        document.getElementById('quizForm').reset();
    };

    reader.readAsDataURL(photo);
    

});
