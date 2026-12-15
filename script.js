'use strict';

document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // ОГРАНИЧЕНИЕ ДАТЫ РОЖДЕНИЯ
    // ==========================================
    var birthdateInput = document.getElementById('birthdate');
    if (birthdateInput) {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        birthdateInput.setAttribute('max', yyyy + '-' + mm + '-' + dd);
    }

    // ==========================================
    // КОД ИЗ ЗАДАНИЯ 6 (Калькулятор техники)
    // ==========================================
    var prices = {
        '1': 30000,
        '2': 40000,
        '3': 50000
    };

    var optionsBlock = document.getElementById('optionsBlock');
    var propertyBlock = document.getElementById('propertyBlock');
    var serviceOption = document.getElementById('serviceOption');
    var serviceProperty = document.getElementById('serviceProperty');
    var quantity6 = document.getElementById('quantity6');
    var totalPriceEl = document.getElementById('totalPrice');

    function calculateServiceTotal() {
        var basePrice = 0;
        var extraPrice = 0;
        var qty = 1;
        var total = 0;
        var selectedRadio = document.querySelector('input[name="serviceType"]:checked');

        if (selectedRadio) {
            basePrice = prices[selectedRadio.value];
        }

        if (optionsBlock && optionsBlock.style.display !== 'none' && serviceOption) {
            extraPrice += parseInt(serviceOption.value, 10);
        }

        if (propertyBlock && propertyBlock.style.display !== 'none' && serviceProperty && serviceProperty.checked) {
            extraPrice += parseInt(serviceProperty.value, 10);
        }

        if (quantity6) {
            qty = parseInt(quantity6.value, 10);
            if (isNaN(qty) || qty < 1) {
                qty = 1;
            }
        }

        total = (basePrice + extraPrice) * qty;

        if (totalPriceEl) {
            totalPriceEl.textContent = String(total);
        }
    }

    var typeRadios = document.querySelectorAll('input[name="serviceType"]');
    Array.prototype.forEach.call(typeRadios, function (radio) {
        radio.addEventListener('change', function (event) {
            var selectedValue = event.target.value;

            if (optionsBlock) {
                optionsBlock.style.display = 'none';
            }
            if (propertyBlock) {
                propertyBlock.style.display = 'none';
            }
            if (serviceOption) {
                serviceOption.value = '0';
            }
            if (serviceProperty) {
                serviceProperty.checked = false;
            }

            if (selectedValue === '2' && optionsBlock) {
                optionsBlock.style.display = 'block';
            } else if (selectedValue === '3' && propertyBlock) {
                propertyBlock.style.display = 'block';
            }

            calculateServiceTotal();
        });
    });

    if (serviceOption) {
        serviceOption.addEventListener('change', calculateServiceTotal);
    }
    if (serviceProperty) {
        serviceProperty.addEventListener('change', calculateServiceTotal);
    }
    if (quantity6) {
        quantity6.addEventListener('input', calculateServiceTotal);
    }

    // ==========================================
    // ЗАДАНИЕ 8: Обратная связь
    // ==========================================
    var modal = document.getElementById('feedbackModal');
    var openBtn = document.getElementById('openFeedbackBtn');
    var closeBtn = document.getElementById('closeFeedbackBtn');
    var fbForm = document.getElementById('feedbackForm');
    var fbStatus = document.getElementById('fbStatus');
    var fbSubmitBtn = document.getElementById('fbSubmitBtn');

    var STORAGE_KEY = 'feedbackFormData';
    var FORM_CARRIER_URL = 'https://formcarry.com/s/SvDWJsbuF9c';

    var fieldIds = ['fbFio', 'fbEmail', 'fbPhone', 'fbOrg', 'fbMessage'];

    function getFieldValue(id) {
        var el = document.getElementById(id);
        return el ? el.value : '';
    }

    function setFieldValue(id, value) {
        var el = document.getElementById(id);
        if (el) {
            el.value = value;
        }
    }

    function saveFeedbackData() {
        var data = {};
        Array.prototype.forEach.call(fieldIds, function (id) {
            data[id] = getFieldValue(id);
        });
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            // localStorage может быть недоступен
        }
    }

    function restoreFeedbackData() {
        var raw = null;
        var data = null;
        var consent = document.getElementById('fbConsent');

        try {
            raw = localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            raw = null;
        }

        if (raw) {
            try {
                data = JSON.parse(raw);
            } catch (e) {
                data = null;
            }
        }

        if (data) {
            Array.prototype.forEach.call(fieldIds, function (id) {
                if (typeof data[id] === 'string') {
                    setFieldValue(id, data[id]);
                }
            });
        }

        if (consent) {
            consent.checked = false;
        }
    }

    function clearFeedbackData() {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (e) {
            // ignore
        }
        Array.prototype.forEach.call(fieldIds, function (id) {
            setFieldValue(id, '');
        });
        var consent = document.getElementById('fbConsent');
        if (consent) {
            consent.checked = false;
        }
    }

    function openModal() {
        if (!modal) {
            return;
        }
        restoreFeedbackData();
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
        if (fbStatus) {
            fbStatus.textContent = '';
            fbStatus.className = 'mt-2 small';
        }
        if (window.history && window.history.pushState) {
            window.history.pushState({ feedbackOpen: true }, '', '#feedback');
        }
    }

    function closeModal(fromPopState) {
        if (!modal) {
            return;
        }
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        if (!fromPopState && window.history && window.history.state && window.history.state.feedbackOpen) {
            window.history.back();
        }
    }

    if (openBtn) {
        openBtn.addEventListener('click', function () {
            openModal();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            closeModal(false);
        });
    }

    if (modal) {
        modal.addEventListener('click', function (event) {
            if (event.target === modal) {
                closeModal(false);
            }
        });
    }

    window.addEventListener('popstate', function () {
        if (modal && modal.style.display === 'flex') {
            closeModal(true);
        }
    });

    // Сохранение введённых значений при вводе
    Array.prototype.forEach.call(fieldIds, function (id) {
        var el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', saveFeedbackData);
        }
    });

    // Отправка формы
    if (fbForm) {
        fbForm.addEventListener('submit', function (event) {
            event.preventDefault();

            if (!fbForm.checkValidity()) {
                fbForm.reportValidity();
                return;
            }

            var consent = document.getElementById('fbConsent');
            if (!consent || !consent.checked) {
                if (fbStatus) {
                    fbStatus.textContent = 'Необходимо согласие с политикой обработки персональных данных.';
                    fbStatus.className = 'mt-2 small text-danger';
                }
                return;
            }

            if (fbStatus) {
                fbStatus.textContent = 'Отправка...';
                fbStatus.className = 'mt-2 small text-secondary';
            }
            if (fbSubmitBtn) {
                fbSubmitBtn.disabled = true;
            }

            var payload = {
                fio: getFieldValue('fbFio'),
                email: getFieldValue('fbEmail'),
                phone: getFieldValue('fbPhone'),
                organization: getFieldValue('fbOrg'),
                message: getFieldValue('fbMessage')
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
                    if (fbStatus) {
                        fbStatus.textContent = 'Сообщение успешно отправлено!';
                        fbStatus.className = 'mt-2 small text-success';
                    }
                    clearFeedbackData();
                })
                .catch(function (error) {
                    if (fbStatus) {
                        fbStatus.textContent = 'Ошибка отправки: ' + error.message;
                        fbStatus.className = 'mt-2 small text-danger';
                    }
                })
                .then(function () {
                    if (fbSubmitBtn) {
                        fbSubmitBtn.disabled = false;
                    }
                });
        });
    }

});

// ==========================================
// КОД ДЛЯ ЗАДАНИЯ 7 (Галерея Slick)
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