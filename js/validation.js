
/* ==========================
   MÁSCARA DE TELEFONE
========================== */

const inputTel = document.getElementById("telefone");

if (inputTel) {
    inputTel.addEventListener("input", (event) => {
        const digits = event.target.value.replace(/\D/g, "").slice(0, 11);
        if (digits.length <= 2) {
            event.target.value = digits ? "(" + digits : "";
            return;
        }

        const localNumber = digits.slice(2);
        const splitAt = digits.length === 11 ? 5 : 4;
        const prefix = "(" + digits.slice(0, 2) + ") " + localNumber.slice(0, splitAt);
        const suffix = localNumber.slice(splitAt);
        event.target.value = suffix ? prefix + "-" + suffix : prefix;
    });
}

const formulario = document.getElementById("quizForm");

if (formulario) {
    const result = document.getElementById("result");
    const photoName = document.getElementById("photo-name");
    const removePhoto = document.getElementById("photo-remove");
    const fields = formulario.elements;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const rules = [
        { id: "question1", controls: [fields.question1], check: () => fields.question1.value.trim() ? "" : "Informe seu nome completo." },
        { id: "question2", controls: [fields.question2], check: () => {
            const email = fields.question2.value.trim();
            if (!email) return "Informe seu e-mail.";
            return emailPattern.test(email) && fields.question2.validity.valid ? "" : "Digite um e-mail válido, como nome@exemplo.com.";
        } },
        { id: "telefone", controls: [fields.telefone], check: () => {
            const digits = fields.telefone.value.replace(/\D/g, "");
            if (!digits) return "Informe seu telefone com DDD.";
            return digits.length >= 10 && digits.length <= 11 ? "" : "Digite um telefone com DDD e 10 ou 11 dígitos.";
        } },
        { id: "motivo", controls: [...fields.question4], check: () => fields.question4.value ? "" : "Selecione uma motivação para o contato." },
        { id: "interesses", controls: [...fields.question5], check: () => [...fields.question5].some(option => option.checked) ? "" : "Selecione pelo menos uma área de interesse." },
        { id: "question6", controls: [fields.question6], check: () => fields.question6.value ? "" : "Selecione a unidade escolar." },
        { id: "date", controls: [fields.date], check: () => fields.date.value && fields.date.validity.valid ? "" : "Informe uma data válida para a reunião." },
        { id: "photo", controls: [fields.photo], check: () => {
            const file = fields.photo.files[0];
            if (!file) return "Anexe uma foto de identificação.";
            return file.type.startsWith("image/") ? "" : "Selecione um arquivo de imagem.";
        } }
    ];
    let submitted = false;

    function validate(rule) {
        const message = rule.check();
        const error = document.getElementById(rule.id + "-error");
        error.textContent = message;
        error.hidden = !message;
        for (const control of rule.controls) {
            if (message) {
                control.setAttribute("aria-invalid", "true");
            } else {
                control.removeAttribute("aria-invalid");
            }
        }
        return !message;
    }

    function updatePhoto() {
        const file = fields.photo.files[0];
        photoName.textContent = file ? file.name : "";
        removePhoto.hidden = !file;
    }

    for (const rule of rules) {
        for (const control of rule.controls) {
            if (rule.controls.length > 1) {
                control.setAttribute("aria-describedby", rule.id + "-hint " + rule.id + "-error");
            }
            control.addEventListener("input", () => {
                result.textContent = "";
                delete result.dataset.state;
                if (submitted || control.hasAttribute("aria-invalid")) validate(rule);
            });
            if (rule.controls.length === 1 && control.matches('input:not([type="file"])')) {
                control.addEventListener("blur", () => {
                    if (control.value || submitted) validate(rule);
                });
            }
        }
    }

    fields.photo.addEventListener("change", () => {
        updatePhoto();
        validate(rules.find(rule => rule.id === "photo"));
    });
    removePhoto.addEventListener("click", () => {
        fields.photo.value = "";
        fields.photo.focus();
        updatePhoto();
        fields.photo.dispatchEvent(new Event("input", { bubbles: true }));
    });

    formulario.addEventListener("submit", event => {
        event.preventDefault();
        submitted = true;
        const invalid = rules.filter(rule => !validate(rule));
        if (invalid.length) {
            result.dataset.state = "invalid";
            result.textContent = "Revise os campos destacados antes de continuar.";
            invalid[0].controls[0].focus();
            return;
        }

        result.dataset.state = "unavailable";
        result.textContent = "Campos validados. O envio está indisponível neste site.";
    });

    formulario.noValidate = true;
    formulario.querySelector('button[type="submit"]').disabled = false;
    updatePhoto();
}
