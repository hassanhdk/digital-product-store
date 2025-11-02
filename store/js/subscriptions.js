// Subscriptions page functionality

function updatePricing() {
  const isAnnual = document.getElementById("billing-toggle").checked
  const discount = 0.8 // 20% discount

  const starterPrice = isAnnual ? (9.99 * 12 * discount) / 12 : 9.99
  const proPrice = isAnnual ? (19.99 * 12 * discount) / 12 : 19.99
  const elitePrice = isAnnual ? (29.99 * 12 * discount) / 12 : 29.99

  document.getElementById("starter-price").textContent = starterPrice.toFixed(2)
  document.getElementById("pro-price").textContent = proPrice.toFixed(2)
  document.getElementById("elite-price").textContent = elitePrice.toFixed(2)
}

document.addEventListener("DOMContentLoaded", updatePricing)
