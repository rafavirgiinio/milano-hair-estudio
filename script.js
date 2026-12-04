// 1. Menu Mobile (Abrir e Fechar)
const navMenu = document.getElementById('nav-menu');
const openMenu = document.getElementById('open-menu');
const closeMenu = document.getElementById('close-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (openMenu) {
    openMenu.addEventListener('click', () => {
        navMenu.classList.add('active');
    });
}

if (closeMenu) {
    closeMenu.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 2. Filtro de Especialistas (Vitrine de Profissionais)
const filterButtons = document.querySelectorAll('.filter-btn');
const teamCards = document.querySelectorAll('.team-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove a classe ativa de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adiciona ao botão clicado
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        teamCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (filterValue === 'todos' || filterValue === cardCategory) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// 3. Envio do Formulário da Recepção para o WhatsApp
const whatsappForm = document.getElementById('whatsapp-form');

if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const servico = document.getElementById('servico').value;
        const dia = document.getElementById('dia').value.trim();

        const telefoneSalao = '5511953870589';

        const mensagem = `Olá! Gostaria de ajuda para agendar no *Milano Hair Estúdio*:%0A%0A` +
                         `*Nome:* ${nome}%0A` +
                         `*Serviço:* ${servico}%0A` +
                         `*Preferência de Dia/Turno:* ${dia}`;

        const urlWhatsApp = `https://wa.me/${telefoneSalao}?text=${mensagem}`;
        window.open(urlWhatsApp, '_blank');
    });
}