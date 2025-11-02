// Global functions and cart management

const CART_KEY = "gamehub_cart"

function updateCartCount() {
  const cart = getCart()
  const count = cart.length
  const cartCountElements = document.querySelectorAll(".cart-count")
  cartCountElements.forEach((el) => (el.textContent = count))
}

function getCart() {
  const cart = localStorage.getItem(CART_KEY)
  return cart ? JSON.parse(cart) : []
}

function addToCart(name, price) {
  const cart = getCart()
  cart.push({
    id: Date.now(),
    name: name,
    price: price,
    quantity: 1,
  })
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  updateCartCount()
  showNotification(`${name} added to cart!`)
}

function removeFromCart(id) {
  let cart = getCart()
  cart = cart.filter((item) => item.id !== id)
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  updateCartCount()
}

function updateCartItem(id, quantity) {
  const cart = getCart()
  const item = cart.find((item) => item.id === id)
  if (item) {
    if (quantity <= 0) {
      removeFromCart(id)
    } else {
      item.quantity = quantity
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    }
  }
  updateCartCount()
}

function showNotification(message) {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #a855f7;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

function checkout() {
  const cart = getCart()
  if (cart.length === 0) {
    alert("Your cart is empty!")
    return
  }
  alert("Thank you for your purchase! Payment processing would happen here.")
  localStorage.removeItem(CART_KEY)
  window.location.href = "index.html"
}

// Add animation styles
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Update cart count on page load
document.addEventListener("DOMContentLoaded", updateCartCount)
