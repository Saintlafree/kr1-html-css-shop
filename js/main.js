document.addEventListener('DOMContentLoaded', function () {
  /* ===== Утилиты ===== */
  function showError(input, message) {
    if (!input) return;
    input.classList.add('input--error');
    const group = input.closest('.form__group') || input.closest('fieldset') || input.parentElement;
    const errorEl = group ? group.querySelector('.form-error') : null;
    if (errorEl) errorEl.textContent = message;
  }

  function clearErrors(form) {
    form.querySelectorAll('.form-error').forEach(function (el) { el.textContent = ''; });
    form.querySelectorAll('.input--error').forEach(function (el) { el.classList.remove('input--error'); });
  }

  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isPhone(v) { return /^[\+\d\s\-\(\)]{10,}$/.test(v); }

  /* ===== Кнопка «Наверх» ===== */
  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) backBtn.classList.add('back-to-top--visible');
      else backBtn.classList.remove('back-to-top--visible');
    });
    backBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== Форма обратной связи ===== */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(contactForm);

      const name = contactForm.querySelector('#contact-name');
      const email = contactForm.querySelector('#contact-email');
      const message = contactForm.querySelector('#contact-message');
      let ok = true;

      if (name.value.trim().length < 2) {
        showError(name, 'Введите имя (минимум 2 символа)'); ok = false;
      }
      if (!isEmail(email.value.trim())) {
        showError(email, 'Введите корректный email'); ok = false;
      }
      if (message.value.trim().length < 10) {
        showError(message, 'Сообщение должно быть не менее 10 символов'); ok = false;
      }

      if (ok) {
        alert('Сообщение отправлено! Мы свяжемся с вами.');
        contactForm.reset();
      }
    });
  }

  /* ===== Форма заявки order.html ===== */
  const orderForm = document.getElementById('order-page-form');
  if (orderForm) {
    const productSel = orderForm.querySelector('#op-product');
    const qtyInput = orderForm.querySelector('#op-qty');
    const summaryProduct = document.getElementById('summary-product');
    const summaryQty = document.getElementById('summary-qty');
    const summaryDelivery = document.getElementById('summary-delivery');

    function updateSummary() {
      if (summaryProduct && productSel) {
        const opt = productSel.options[productSel.selectedIndex];
        summaryProduct.textContent = productSel.value ? opt.text : 'не выбран';
      }
      if (summaryQty && qtyInput) summaryQty.textContent = qtyInput.value || '1';
      if (summaryDelivery) {
        const checked = orderForm.querySelector('input[name="delivery"]:checked');
        const map = { pickup: 'самовывоз', courier: 'курьером по Москве', post: 'почтой России' };
        summaryDelivery.textContent = checked ? map[checked.value] : 'самовывоз';
      }
    }

    orderForm.addEventListener('change', updateSummary);
    orderForm.addEventListener('input', updateSummary);

    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(orderForm);

      const name = orderForm.querySelector('#op-name');
      const phone = orderForm.querySelector('#op-phone');
      const email = orderForm.querySelector('#op-email');
      const qty = orderForm.querySelector('#op-qty');
      const consent = orderForm.querySelector('#op-consent');
      let ok = true;

      if (name.value.trim().length < 2) { showError(name, 'Введите имя'); ok = false; }
      if (!isPhone(phone.value.trim())) { showError(phone, 'Введите корректный телефон'); ok = false; }
      if (!isEmail(email.value.trim())) { showError(email, 'Введите корректный email'); ok = false; }
      if (!productSel.value) { showError(productSel, 'Выберите товар'); ok = false; }
      if (!qty.value || Number(qty.value) < 1) { showError(qty, 'Количество должно быть не меньше 1'); ok = false; }
      if (!consent.checked) {
        const group = consent.closest('.form__group');
        const errEl = group ? group.querySelector('.form-error') : null;
        if (errEl) errEl.textContent = 'Необходимо согласие на обработку данных';
        consent.classList.add('input--error');
        ok = false;
      }

      if (ok) {
        alert('Заявка отправлена! Менеджер свяжется с вами.');
        orderForm.reset();
        updateSummary();
      }
    });

    updateSummary();
  }
});