// Cart page functionality

function getCart() {
  // Dummy implementation for demonstration purposes
  return JSON.parse(localStorage.getItem("cart")) || []
}

function renderCart() {
  const cart = getCart()
  const emptyCart = document.getElementById("empty-cart")
  const cartList = document.getElementById("cart-list")
  const checkoutBtn = document.getElementById("checkout-btn")

  if (cart.length === 0) {
    emptyCart.style.display = "block"
    cartList.style.display = "none"
    checkoutBtn.style.display = "none"
  } else {
    emptyCart.style.display = "none"
    cartList.style.display = "flex"
    checkoutBtn.style.display = "block"
    cartList.innerHTML = ""

    cart.forEach((item) => {
      const cartItem = document.createElement("div")
      cartItem.className = "cart-item"
      cartItem.innerHTML = `
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="item-qty">
                    <button onclick="updateCartItem(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartItem(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            `
      cartList.appendChild(cartItem)
    })
  }

  updateSummary()
}

function updateSummary() {
  const cart = getCart()
  let subtotal = 0

  cart.forEach((item) => {
    subtotal += item.price * item.quantity
  })

  const tax = subtotal * 0.1
  const total = subtotal + tax

  document.getElementById("subtotal").textContent = subtotal.toFixed(2)
  document.getElementById("tax").textContent = tax.toFixed(2)
  document.getElementById("total").textContent = total.toFixed(2)
}

function updateCartItem(id, newQuantity) {
  const cart = getCart()
  const itemIndex = cart.findIndex((item) => item.id === id)

  if (itemIndex !== -1) {
    cart[itemIndex].quantity = newQuantity
    localStorage.setItem("cart", JSON.stringify(cart))
    renderCart()
  }
}

function removeFromCart(id) {
  const cart = getCart()
  const updatedCart = cart.filter((item) => item.id !== id)

  localStorage.setItem("cart", JSON.stringify(updatedCart))
  renderCart()
}

document.addEventListener("DOMContentLoaded", renderCart)
document.addEventListener("storage", renderCart)
