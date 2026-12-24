"use strict";

// CONFIGURAÇÕES DA CAFETERIA
// Substitua pelo número real da cafeteria, incluindo DDI e DDD.
// Exemplo: 5543999999999
const WHATSAPP_NUMBER = "554399672581"


const STORAGE_KEY = "cafeteriaHeitorCart";

const products = [
  {
    id: 1,
    name: "Cappuccino",
    category: "cafes",
    description: "Café espresso com leite vaporizado e espuma cremosa.",
    price: 12.90,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Café Espresso",
    category: "cafes",
    description: "Café intenso, encorpado e preparado na hora.",
    price: 7.90,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Latte",
    category: "cafes",
    description: "Espresso equilibrado com leite cremoso.",
    price: 13.90,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Frappuccino",
    category: "gelados",
    description: "Bebida gelada de café com textura cremosa.",
    price: 17.90,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Café Gelado",
    category: "gelados",
    description: "Café especial servido com gelo.",
    price: 14.90,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Brownie",
    category: "doces",
    description: "Brownie de chocolate com interior macio.",
    price: 10.90,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Cheesecake",
    category: "doces",
    description: "Sobremesa cremosa com cobertura especial.",
    price: 16.90,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Croissant",
    category: "salgados",
    description: "Massa folhada leve, dourada e crocante.",
    price: 11.90,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 9,
    name: "Pão de Queijo",
    category: "salgados",
    description: "Tradicional pão de queijo quentinho.",
    price: 8.90,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85"
  }
];

let cart = loadCart();

// ELEMENTOS DA PÁGINA
const productsGrid = document.getElementById("productsGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const orderType = document.getElementById("orderType");

// FORMATAÇÃO DE PREÇO
function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// CARREGAR CARRINHO SALVO
function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!Array.isArray(savedCart)) return [];

    return savedCart.filter(item => {
      return products.some(product => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0;
    });
  } catch {
    return [];
  }
}

// SALVAR CARRINHO
function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

// MOSTRAR PRODUTOS
function renderProducts(category = "todos") {
  const filteredProducts = category === "todos"
    ? products
    : products.filter(product => product.category === category);

  productsGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button
            class="add-button"
            data-add="${product.id}"
            type="button"
          >
            + Adicionar
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// ADICIONAR PRODUTO
function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  updateCart();
  openCart();
}

// ALTERAR QUANTIDADE
function changeQuantity(productId, amount) {
  const item = cart.find(product => product.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  updateCart();
}

// CALCULAR TOTAL
function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(product => product.id === item.id);

    return total + (product.price * item.quantity);
  }, 0);
}

// ATUALIZAR CARRINHO
function updateCart() {
  saveCart();

  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">Seu carrinho está vazio.</p>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(product => product.id === item.id);

    return `
      <div class="cart-item">
        <div>
          <h4>${product.name}</h4>
          <p>${formatPrice(product.price * item.quantity)}</p>
        </div>

        <div class="quantity-controls">
          <button
            type="button"
            data-decrease="${product.id}"
            aria-label="Diminuir quantidade"
          >−</button>

          <span>${item.quantity}</span>

          <button
            type="button"
            data-increase="${product.id}"
            aria-label="Aumentar quantidade"
          >+</button>
        </div>
      </div>
    `;
  }).join("");
}

// ABRIR CARRINHO
function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("visible");
  document.body.style.overflow = "hidden";
}

// FECHAR CARRINHO
function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("visible");
  document.body.style.overflow = "";
}

// FINALIZAR PEDIDO
function checkout() {
  if (cart.length === 0) {
    alert("Adicione pelo menos um produto ao carrinho.");
    return;
  }

  if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
    alert("Configure o número correto do WhatsApp no arquivo script.js.");
    return;
  }

  const itemsText = cart.map(item => {
    const product = products.find(product => product.id === item.id);

    return `• ${item.quantity}x ${product.name} - ${formatPrice(product.price * item.quantity)}`;
  }).join("\n");

  const total = formatPrice(getCartTotal());
  const delivery = orderType.value;

  const message = [
    "Olá! Gostaria de fazer um pedido na Cafeteria do Heitor.",
    "",
    "MEU PEDIDO:",
    itemsText,
    "",
    `Forma de recebimento: ${delivery}`,
    `TOTAL: ${total}`,
    "",
    "Aguardo a confirmação do pedido!"
  ].join("\n");

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

// FILTROS DO CARDÁPIO
document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.remove("active");
  });

  button.classList.add("active");
  renderProducts(button.dataset.category);
});

// BOTÕES DE ADICIONAR
productsGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(Number(button.dataset.add));
});

// CONTROLES DO CARRINHO
cartItems.addEventListener("click", event => {
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");

  if (increaseButton) {
    changeQuantity(Number(increaseButton.dataset.increase), 1);
  }

  if (decreaseButton) {
    changeQuantity(Number(decreaseButton.dataset.decrease), -1);
  }
});

// EVENTOS DO CARRINHO
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.getElementById("checkout").addEventListener("click", checkout);

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// ANO AUTOMÁTICO
document.getElementById("year").textContent = new Date().getFullYear();

// INICIALIZAÇÃO
renderProducts();
updateCart();