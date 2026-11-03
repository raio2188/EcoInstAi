
const sections = document.querySelectorAll(
    ".hero, #sobre, #funcionalidades"
);

const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        // Descobre qual seção está visível
        const id = entry.target.id || "inicio";

        // Remove a seleção de todos os links
        navLinks.forEach(link => {
            link.classList.remove("active");
        });

        // Seleciona o link correspondente
        const activeLink = document.querySelector(
            `.nav-links a[href$="#${id}"]`
        );

        if (activeLink) {
            activeLink.classList.add("active");
        }
    });
}, {
    rootMargin: "-30% 0px -50% 0px",
    threshold: 0
});

sections.forEach(section => {
    observer.observe(section);
});
