// A sintaxe $(function() { ... }); é o atalho do jQuery para "esperar o documento carregar"
// É o equivalente ao document.addEventListener('DOMContentLoaded', ...);

$(function() {

    // --- FUNCIONALIDADE 1: EFEITO DO HEADER AO ROLAR (com jQuery) ---
    $(window).on('scroll', function() {
        // O método .toggleClass() do jQuery adiciona ou remove a classe automaticamente
        $('.header').toggleClass('scrolled', $(window).scrollTop() > 50);
    });
    // Lembre-se de ter este estilo no seu CSS para o efeito funcionar:
    // .header.scrolled { background-color: rgba(26, 26, 26, 0.9); }


    // --- FUNCIONALIDADE 2: FILTRO DO CARDÁPIO (com jQuery) ---
    $('.filter-btn').on('click', function() {
        // Remove a classe 'active' de todos os botões e adiciona ao que foi clicado
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        // Pega o valor do filtro do botão clicado (ex: "salgado", "doce")
        const filter = $(this).data('filter');

        // Esconde todos os itens do cardápio com um efeito suave (fadeOut)
        $('.menu-item').fadeOut(200);

        // Mostra apenas os itens que correspondem ao filtro com um efeito suave (fadeIn)
        if (filter === 'todos') {
            $('.menu-item').fadeIn(200);
        } else {
            // Seleciona apenas os itens com o data-category correspondente
            $(`.menu-item[data-category="${filter}"]`).fadeIn(400);
        }
    });


    // --- FUNCIONALIDADE 3: BOTÃO VOLTAR AO TOPO (com jQuery) ---
    const backToTopButton = $('.back-to-top');

    $(window).on('scroll', function() {
        // Mostra ou esconde o botão baseado na posição do scroll
        if ($(window).scrollTop() > 300) {
            backToTopButton.addClass('show');
        } else {
            backToTopButton.removeClass('show');
        }
    });

    backToTopButton.on('click', function(e) {
        e.preventDefault(); // Previne o comportamento padrão do link
        
        // Anima a rolagem da página para o topo de forma suave
        $('html, body').animate({ scrollTop: 0 }, 'slow');
    });

});



// Substitua a função de validação de formulário por esta
$('#contact-form').on('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    $('.error-message').text('');
    
    const name = $('#name').val();
    if (name.trim() === '') {
        $('#name').next('.error-message').text('Por favor, preencha seu nome.');
        isValid = false;
    }

    const message = $('#message').val();
    if (message.trim() === '') {
        $('#message').next('.error-message').text('Por favor, escreva uma mensagem.');
        isValid = false;
    }

    if (isValid) {
        // Mostra a notificação toast
        const toast = $('#toast-notification');
        toast.addClass('show');

        // Esconde a notificação após 4 segundos
        setTimeout(function() {
            toast.removeClass('show');
        }, 4000);

        $('#contact-form')[0].reset();
    }
});



// Inicializa a biblioteca de animação ao rolar
AOS.init();