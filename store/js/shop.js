// Shop page functionality

const products = [
  { id: 1, name: "Fortnite Battle Pass", price: 9.99, category: "subscriptions", image: "fortnite" },
  { id: 2, name: "Valorant Points 2000", price: 19.99, category: "items", image: "valorant" },
  { id: 3, name: "League of Legends RP 1500", price: 14.99, category: "items", image: "lol" },
  { id: 4, name: "Fortnite Pro Account", price: 79.99, category: "accounts", image: "fortnite-pro" },
  { id: 5, name: "Steam Account Premium", price: 149.99, category: "accounts", image: "steam" },
  { id: 6, name: "CS:GO Skins Bundle", price: 49.99, category: "items", image: "csgo" },
  { id: 7, name: "Apex Legends Battle Pass", price: 9.99, category: "subscriptions", image: "apex" },
  { id: 8, name: "Overwatch 2 Premium", price: 19.99, category: "subscriptions", image: "ow2" },
]

let filteredProducts = [...products]

function renderProducts() {
  const grid = document.getElementById("products-grid")
  grid.innerHTML = ""

  filteredProducts.forEach((product) => {
    const card = document.createElement("div")
    card.className = "product-card"
    card.innerHTML = `
            <div class="product-image">
                <img src="/--product-image-.jpg" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn btn-small" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
            </div>
        `
    grid.appendChild(card)
  })
}

function filterProducts() {
  const checkedCategories = Array.from(document.querySelectorAll(".category-filter:checked")).map((el) => el.value)
  const maxPrice = Number.parseFloat(document.getElementById("price-range").value)

  filteredProducts = products.filter((product) => {
    const categoryMatch = checkedCategories.length === 0 || checkedCategories.includes(product.category)
    const priceMatch = product.price <= maxPrice
    return categoryMatch && priceMatch
  })

  sortProducts()
  renderProducts()
}

function sortProducts() {
  const sortValue = document.getElementById("sort").value

  switch (sortValue) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case "newest":
      filteredProducts.sort((a, b) => b.id - a.id)
      break
    default:
      filteredProducts.sort((a, b) => a.id - b.id)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts()

  document.querySelectorAll(".category-filter").forEach((el) => {
    el.addEventListener("change", filterProducts)
  })

  document.getElementById("price-range").addEventListener("input", (e) => {
    document.getElementById("price-value").textContent = e.target.value
    filterProducts()
  })

  document.getElementById("sort").addEventListener("change", () => {
    filterProducts()
  })
})
