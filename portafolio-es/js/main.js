$(function () {
    // Animación de revelado en el subtítulo profesional
    if (typeof baffle === 'function') {
        const profesion = baffle('.profesion');
        profesion.set({
            characters: '█▓▓ ░░>██ ▓█▓>▓ ▓<█ ░<▒░▓ █░<█ █▒> ▓░▓< ▒▓░░',
            speed: 90
        });
        profesion.start();
        profesion.reveal(3000);
    }

    // Animación de escritura tipo terminal en la sección "Sobre mí"
    if ($.fn.t && $('#tagline').length) {
        $('#tagline').t({
            beep: false,
            speed: 30,
            caret: '<span style="color:hotpink;">•</span>'
        });
    }

    // Filtrado de proyectos por categoría
    const $botonesFiltro = $('.filtro-btn');
    const $proyectos = $('.proyecto');
    const $contador = $('#proyectos-contador');

    if ($botonesFiltro.length && $proyectos.length) {
        $botonesFiltro.on('click', function () {
            const categoria = $(this).data('filter');

            $botonesFiltro.removeClass('activo').attr('aria-pressed', 'false');
            $(this).addClass('activo').attr('aria-pressed', 'true');

            let visibles = 0;
            $proyectos.each(function () {
                const $card = $(this);
                const catCard = $card.data('category');
                const mostrar = categoria === 'todos' || catCard === categoria;

                $card.toggleClass('oculto', !mostrar);
                if (!mostrar) {
                    $card.find('.toggle-proyecto').prop('checked', false);
                } else {
                    visibles++;
                }
            });

            if ($contador.length) {
                const esIngles = document.documentElement.lang === 'en';
                $contador.text(
                    esIngles
                        ? 'Showing ' + visibles + ' of ' + $proyectos.length + ' projects'
                        : 'Mostrando ' + visibles + ' de ' + $proyectos.length + ' proyectos'
                );
            }
        });
    }

    // Botón volver arriba
    const $botonArriba = $('#boton-arriba');
    $botonArriba.hide();

    $botonArriba.on('click', function () {
        $('body, html').animate({
            scrollTop: '0px'
        }, 300);
    });

    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 200) {
            $botonArriba.fadeIn(250);
        } else {
            $botonArriba.fadeOut(250);
        }
    });
});
