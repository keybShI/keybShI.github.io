'use strict';

document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // МОБИЛЬНОЕ МЕНЮ (бургер + раскрытие подменю)
    // ==========================================
    var burgerBtn = document.getElementById('burgerBtn');
    var mainNav = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', function () {
            var isOpen = mainNav.classList.toggle('is-open');
            burgerBtn.classList.toggle('is-open', isOpen);
            burgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        // Клик по пункту с подменю раскрывает его на мобильном
        var toggles = mainNav.querySelectorAll('.has-dropdown > .dropdown-toggle');
        Array.prototype.forEach.call(toggles, function (toggle) {
            toggle.addEventListener('click', function (event) {
                if (window.innerWidth < 768) {
                    event.preventDefault();
                    toggle.parentNode.classList.toggle('is-open');
                }
            });
        });

        // Закрытие меню при клике по обычной ссылке
        var links = mainNav.querySelectorAll('a:not(.dropdown-toggle)');
        Array.prototype.forEach.call(links, function (link) {
            link.addEventListener('click', function () {
                mainNav.classList.remove('is-open');
                burgerBtn.classList.remove('is-open');
                burgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ==========================================
    // ВЫПАДАЮЩЕЕ МЕНЮ НА ДЕСКТОПЕ (с задержкой закрытия)
    // ==========================================
    var dropdownItems = document.querySelectorAll('.has-dropdown');

    Array.prototype.forEach.call(dropdownItems, function (item) {
        var closeTimer = null;

        item.addEventListener('mouseenter', function () {
            if (window.innerWidth >= 768) {
                if (closeTimer) {
                    clearTimeout(closeTimer);
                    closeTimer = null;
                }
                item.classList.add('is-open');
            }
        });

        item.addEventListener('mouseleave', function () {
            if (window.innerWidth >= 768) {
                closeTimer = setTimeout(function () {
                    item.classList.remove('is-open');
                }, 250);
            }
        });
    });

    // ==========================================
    // ФОРМА ОБРАТНОЙ СВЯЗИ (fetch → Formcarry)
    // ==========================================
    var form = document.getElementById('contactForm');
    var statusEl = document.getElementById('formStatus');
    var FORM_CARRIER_URL = 'https://formcarry.com/s/SvDWJsbuF9c';

    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var nameEl = document.getElementById('name');
            var emailEl = document.getElementById('email');
            var phoneEl = document.getElementById('phone');
            var messageEl = document.getElementById('message');
            var consentEl = document.getElementById('consent');

            var nameRegex = /^[А-Яа-яЁёA-Za-z\s\-]+$/;
            var phoneRegex = /^[0-9\+\-\(\)\s]+$/;

            if (!nameEl || !nameRegex.test(nameEl.value.trim())) {
                showStatus('Введите корректное имя (только буквы).', 'error');
                if (nameEl) { nameEl.focus(); }
                return;
            }
            if (!emailEl || !emailEl.checkValidity()) {
                showStatus('Введите корректный email.', 'error');
                if (emailEl) { emailEl.focus(); }
                return;
            }
            if (!phoneEl || !phoneRegex.test(phoneEl.value.trim())) {
                showStatus('Введите корректный телефон (только цифры и знаки +, -, (, )).', 'error');
                if (phoneEl) { phoneEl.focus(); }
                return;
            }
            if (!messageEl || messageEl.value.trim() === '') {
                showStatus('Введите сообщение.', 'error');
                if (messageEl) { messageEl.focus(); }
                return;
            }
            if (!consentEl || !consentEl.checked) {
                showStatus('Необходимо согласие с обработкой персональных данных.', 'error');
                return;
            }

            var btn = form.querySelector('button[type="submit"]');
            if (btn) { btn.disabled = true; }
            showStatus('Отправка...', '');

            var payload = {
                name: nameEl.value.trim(),
                email: emailEl.value.trim(),
                phone: phoneEl.value.trim(),
                message: messageEl.value.trim()
            };

            fetch(FORM_CARRIER_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            })
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Ошибка сервера: ' + response.status);
                    }
                    return response.json();
                })
                .then(function () {
                    showStatus('Сообщение успешно отправлено!', 'success');
                    form.reset();
                })
                .catch(function (error) {
                    showStatus('Ошибка отправки: ' + error.message, 'error');
                })
                .then(function () {
                    if (btn) { btn.disabled = false; }
                });
        });
    }

    function showStatus(text, type) {
        if (!statusEl) { return; }
        statusEl.textContent = text;
        statusEl.className = 'form-status' + (type ? ' ' + type : '');
    }

});

// ==========================================
// СЛАЙДЕР (Slick)
// ==========================================
window.addEventListener('load', function () {
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.slick) {
        window.jQuery('.slider').slick({
            infinite: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }
});