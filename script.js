// Produtos de exemplo
const products = [
  { id: 1, name: "Camiseta", price: 59.90, img: "image/camiseta.jpg" },
  { id: 2, name: "Tênis", price: 199.90, img: "image/tenis.jpg" },
  { id: 3, name: "Boné", price: 39.90, img: "image/bone.jpg" },
  { id: 4, name: "Vestido Midi", price: 39.90, img: "image/vestido-midi.jpg" },
  { id: 5, name: "Vestido longo", price: 39.90, img: "image/vestido-longo.jpg" },
  { id: 6, name: "Saia", price: 39.90, img: "image/saia.jpg" },
  { id: 7, name: "Short couro", price: 39.90, img: "image/short-couro.jpg" },
  { id: 7, name: "Short couro", price: 39.90, img: "image/short-couro.jpg" },
  { id: 8, name: "Cropped", price: 39.90, img: "image/cropped.jpg" },
  { id: 8, name: "Cropped", price: 39.90, img: "image/cropped.jpg" }
];

let cart = [];

// Renderizar produtos
const productsContainer = document.getElementById("products");
products.forEach(prod => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${prod.img}" alt="${prod.name}">
    <h3>${prod.name}</h3>
    <p>R$ ${prod.price.toFixed(2)}</p>
    <button onclick="addToCart(${prod.id})">Adicionar ao Carrinho</button>
  `;
  productsContainer.appendChild(div);
});

// Função para adicionar ao carrinho
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Atualizar carrinho
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;
  
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - R$ ${item.price.toFixed(2)}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = total.toFixed(2);
}

// Botão Finalizar Compra
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
  } else {
    alert("Compra finalizada! Obrigado 😊");
  }
});

// Botão Contato (WhatsApp)
document.getElementById("contact-btn").addEventListener("click", () => {
  const phone = "55 319 75011396"; // coloque seu número com DDD
  const message = encodeURIComponent("Olá! Gostaria de mais informações sobre os produtos.");
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});
