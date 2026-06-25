// Состояние приложения (Корзина)
const state = {
  cartCount: 0,
  likedItems: []
};

// Элементы DOM
const cartCountElement = document.getElementById('cart-count');
const buyButtons = document.querySelectorAll('.buy-btn');
const likeButtons = document.querySelectorAll('.like-btn');

// Функция обновления счетчика корзины
function updateCartCount() {
  cartCountElement.textContent = state.cartCount;
}

// Обработка клика по кнопке "Купить"
buyButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    // Получаем родительскую карточку, чтобы узнать данные товара
    const card = event.target.closest('.product-card');
    const productId = card.dataset.id;
    const productPrice = card.dataset.price;
    const productTitle = card.querySelector('.product-title').textContent;

    // Увеличиваем счетчик товаров
    state.cartCount++;
    updateCartCount();

    // Анимация нажатия кнопки (опционально)
    button.style.color = '#dfa75d';
    setTimeout(() => {
      button.style.color = '#000';
    }, 300);

    console.log(`Добавлено в корзину: ${productTitle} (ID: ${productId}) за ${productPrice} ₸`);
  });
});

// Обработка лайков (изменение иконки)
likeButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    const icon = button.querySelector('i');
    
    // Переключаем классы иконки сердца (со сплошного на контурный)
    if (icon.classList.contains('fa-regular')) {
      icon.classList.remove('fa-regular');
      icon.classList.add('fa-solid');
      button.style.color = '#ff4242';
    } else {
      icon.classList.remove('fa-solid');
      icon.classList.add('fa-regular');
      button.style.color = 'var(--text-muted)';
    }
  });
});