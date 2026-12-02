// Menu Mobile (Abrir e Fechar)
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

// Envio do Formulário de Agendamento para o WhatsApp
const whatsappForm = document.getElementById('whatsapp-form');

if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita que a página apenas recarregue

        // Captura os valores preenchidos pelo cliente
        const nome = document.getElementById('nome').value.trim();
        const servico = document.getElementById('servico').value;
        const dia = document.getElementById('dia').value.trim();

        // Número oficial do Milano Hair Estúdio (DDI + DDD + Número)
        const telefoneSalao = '5511953870589';

        // Monta a mensagem formatada
        const mensagem = `Olá! Gostaria de solicitar um agendamento no *Milano Hair Estúdio*:%0A%0A` +
                         `*Nome:* ${nome}%0A` +
                         `*Serviço:* ${servico}%0A` +
                         `*Preferência de Dia/Turno:* ${dia}`;

        // Gera o link da API do WhatsApp e abre em uma nova aba
        const urlWhatsApp = `https://wa.me/${telefoneSalao}?text=${mensagem}`;
        window.open(urlWhatsApp, '_blank');
    });
}