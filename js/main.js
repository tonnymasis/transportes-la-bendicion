// Transportes La Bendición — JavaScript
(function () {
    'use strict';

    // =============================================
    // 1. ANIMACIONES AL HACER SCROLL (Paso 21)
    // =============================================
    document.body.classList.add('js-ready');

    var elementosAnimar = document.querySelectorAll('.animar');

    if ('IntersectionObserver' in window) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visible');
                    observador.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        elementosAnimar.forEach(function (el) {
            observador.observe(el);
        });
    } else {
        // Fallback: mostrar todo si no hay soporte
        elementosAnimar.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // =============================================
    // 2. MENÚ HAMBURGUESA (Paso 22)
    // =============================================
    var btnMenu = document.getElementById('btnMenu');
    var navMenu = document.getElementById('navMenu');

    if (btnMenu && navMenu) {
        btnMenu.addEventListener('click', function () {
            navMenu.classList.toggle('activo');
            btnMenu.classList.toggle('activo');

            // Accesibilidad: cambiar aria-label
            var abierto = navMenu.classList.contains('activo');
            btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
            btnMenu.setAttribute('aria-expanded', abierto);
        });

        // Cerrar menú al hacer clic en un enlace
        var enlaces = navMenu.querySelectorAll('.navbar__enlace');
        enlaces.forEach(function (enlace) {
            enlace.addEventListener('click', function () {
                navMenu.classList.remove('activo');
                btnMenu.classList.remove('activo');
                btnMenu.setAttribute('aria-label', 'Abrir menú');
                btnMenu.setAttribute('aria-expanded', false);
            });
        });
    }

    // Navbar: cambiar estilo al hacer scroll
    var navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar--scroll');
            } else {
                navbar.classList.remove('navbar--scroll');
            }
        });
    }

    // =============================================
    // 3. FORMULARIO → WHATSAPP (Paso 20)
    // =============================================
    var form = document.getElementById('formViaje');

    if (form) {
        // Fecha mínima: hoy
        var inputFecha = document.getElementById('fecha');
        if (inputFecha) {
            var hoy = new Date();
            var anio = hoy.getFullYear();
            var mes = String(hoy.getMonth() + 1).padStart(2, '0');
            var dia = String(hoy.getDate()).padStart(2, '0');
            inputFecha.setAttribute('min', anio + '-' + mes + '-' + dia);
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Recoger valores
            var nombre = document.getElementById('nombre').value.trim();
            var telefono = document.getElementById('telefono').value.trim();
            var servicio = document.getElementById('servicio').value;
            var origen = document.getElementById('origen').value.trim();
            var destino = document.getElementById('destino').value.trim();
            var fecha = document.getElementById('fecha').value;
            var hora = document.getElementById('hora').value;
            var pasajeros = document.getElementById('pasajeros').value.trim();
            var notas = document.getElementById('notas').value.trim();

            // Validar campos requeridos
            if (!nombre || !telefono || !servicio || !origen || !destino || !fecha || !hora) {
                mostrarAlerta('Por favor complete todos los campos obligatorios (*)');
                return;
            }

            // Formatear fecha legible
            var partesFecha = fecha.split('-');
            var fechaLegible = partesFecha[2] + '/' + partesFecha[1] + '/' + partesFecha[0];

            // Formatear hora legible (12h)
            var partesHora = hora.split(':');
            var h = parseInt(partesHora[0], 10);
            var ampm = h >= 12 ? 'PM' : 'AM';
            var h12 = h % 12 || 12;
            var horaLegible = h12 + ':' + partesHora[1] + ' ' + ampm;

            // Construir mensaje
            var mensaje = '🚗 *SOLICITUD DE VIAJE*\n';
            mensaje += '_Transportes La Bendición_\n';
            mensaje += '━━━━━━━━━━━━━━━━━━\n\n';
            mensaje += '👤 *Nombre:* ' + nombre + '\n';
            mensaje += '📞 *Teléfono:* ' + telefono + '\n';
            mensaje += '🔧 *Servicio:* ' + servicio + '\n\n';
            mensaje += '📍 *Origen:* ' + origen + '\n';
            mensaje += '🏁 *Destino:* ' + destino + '\n\n';
            mensaje += '📅 *Fecha:* ' + fechaLegible + '\n';
            mensaje += '🕐 *Hora:* ' + horaLegible + '\n';

            if (pasajeros) {
                mensaje += '\n👥 *Pasajeros/Carga:* ' + pasajeros + '\n';
            }

            if (notas) {
                mensaje += '\n📝 *Notas:* ' + notas + '\n';
            }

            mensaje += '\n━━━━━━━━━━━━━━━━━━\n';
            mensaje += '✅ Enviado desde la web';

            // Abrir WhatsApp
            var url = 'https://wa.me/50685777271?text=' + encodeURIComponent(mensaje);
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    }

    // =============================================
    // 4. ALERTA PERSONALIZADA
    // =============================================
    function mostrarAlerta(texto) {
        // Remover alerta anterior si existe
        var anteriorAlerta = document.querySelector('.alerta-form');
        if (anteriorAlerta) anteriorAlerta.remove();

        var alerta = document.createElement('div');
        alerta.className = 'alerta-form';
        alerta.textContent = texto;
        alerta.style.cssText =
            'background:#fee2e2;color:#991b1b;padding:0.875rem 1.25rem;' +
            'border-radius:8px;border-left:4px solid #ef4444;margin-bottom:1rem;' +
            'font-size:0.875rem;font-weight:500;animation:fadeIn .3s ease;';

        form.insertBefore(alerta, form.firstChild);

        setTimeout(function () {
            alerta.style.opacity = '0';
            alerta.style.transition = 'opacity 0.3s ease';
            setTimeout(function () { alerta.remove(); }, 300);
        }, 4000);
    }

    // =============================================
    // 5. SMOOTH SCROLL PARA ENLACES INTERNOS
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
        enlace.addEventListener('click', function (e) {
            var destino = document.querySelector(this.getAttribute('href'));
            if (destino) {
                e.preventDefault();
                var offsetTop = destino.offsetTop - 70; // Altura del navbar
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

})();
