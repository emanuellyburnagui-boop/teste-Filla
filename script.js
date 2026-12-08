// 1. Menu Mobile (abre e fecha no celular)
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fecha o menu ao clicar em um link no celular
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 2. Filtro das Abas na Vitrine (igual às categorias do site da doceria)
const tabButtons = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.card');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove classe 'active' de todos os botões
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Adiciona no botão clicado
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        cards.forEach(card => {
            if (category === 'todos' || card.getAttribute('data-category') === category) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
