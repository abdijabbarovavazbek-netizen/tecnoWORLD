// Получаем элементы
const popup = document.getElementById("popup");
const title = document.getElementById("title");
const info = document.getElementById("info");
const themeBtn = document.getElementById("themeBtn");
const search = document.getElementById("search");
const cards = document.querySelectorAll(".card");
const cartCount = document.getElementById("cartCount");

// Корзина
let cart = 0;

// Показ характеристик
function showInfo(productName, productInfo) {
    title.textContent = productName;
    info.textContent = productInfo;
    popup.classList.add("active");
}

// Закрыть окно
function closePopup() {
    popup.classList.remove("active");
}

// Добавление в корзину
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {
        cart++;
        cartCount.textContent = cart;

        button.textContent = "✓ Добавлено";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = "Купить";
            button.disabled = false;
        }, 2000);
    });
});

// Темная тема
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

// Поиск товаров
search.addEventListener("keyup", () => {
    const value = search.value.toLowerCase();

    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// Закрытие popup по клику вне окна
window.addEventListener("click", e => {
    if (e.target === popup) {
        closePopup();
    }
});

// Анимация появления карточек
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";
    observer.observe(card);
});