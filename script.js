document.addEventListener('DOMContentLoaded', () => {
    // 1. Efeito de scroll no Header
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Controle do Menu Mobile
    const navMenu = document.getElementById('nav-menu');
    const openMenu = document.getElementById('open-menu');
    const closeMenu = document.getElementById('close-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    openMenu.addEventListener('click', () => {
        navMenu.classList.add('active');
    });

    closeMenu.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 3. Integração do Formulário de Agendamento com o WhatsApp
    const whatsappForm = document.getElementById('whatsapp-form');
    
    whatsappForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // ALTERE AQUI O NÚMERO DO WHATSAPP DO SALÃO (com DDI 55 e DDD)
        const telefoneSalao = '5511999999999';

        const nome = document.getElementById('nome').value.trim();
        const servico = document.getElementById('servico').value;
        const dia = document.getElementById('dia').value.trim();

        const mensagem = `Olá, equipe *Milano Hair Estúdio*! Gostaria de solicitar um agendamento:\n\n` +
                         `*Nome:* ${nome}\n` +
                         `*Serviço:* ${servico}\n` +
                         `*Preferência:* ${dia}\n\n` +
                         `Aguardo confirmação de disponibilidade!`;

        const urlWhatsApp = `https://wa.me/${telefoneSalao}?text=${encodeURIComponent(mensagem)}`;
        
        window.open(urlWhatsApp, '_blank');
    });
});