function recalculateTotal() {
  const total = Array.from(document.querySelectorAll("[data-subtotal]")).reduce(
    (sum, el) => sum + parseFloat(el.textContent.replace("$", "")),
    0,
  );

  const totalEl = document.querySelector("[data-cart-total]");
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

async function quantityChangeHandler(event) {
  const input = event.currentTarget;
  const productId = input.getAttribute("data-product-id");
  let quantity = parseInt(input.value, 10);

  if (Number.isNaN(quantity) || quantity < 0) {
    quantity = 0;
  }
  input.value = quantity;

  input.disabled = true;
  try {
    const response = await fetch(`/api/orderdetails/${productId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("API Error:", errorData);
      alert(`Failed to update quantity. Error: ${JSON.stringify(errorData)}`);
      return;
    }

    const data = await response.json();
    const row = document.querySelector(`[data-order-row][data-product-id="${productId}"]`);

    if (data.deleted) {
      row?.remove();
    } else if (row) {
      row.querySelector("[data-subtotal]").textContent = `$${parseFloat(data.subtotal).toFixed(2)}`;
    }

    recalculateTotal();
  } finally {
    input.disabled = false;
  }
}

document
  .querySelectorAll("[data-quantity-input]")
  .forEach((input) => input.addEventListener("change", quantityChangeHandler));

async function clearCart() {
  const response = await fetch("/api/orderdetails", { method: "DELETE" });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("API Error:", errorData);
    alert(`Failed to clear cart. Error: ${JSON.stringify(errorData)}`);
    return false;
  }

  document.querySelectorAll("[data-order-row]").forEach((row) => row.remove());
  recalculateTotal();
  return true;
}

async function checkoutHandler() {
  const total = document.querySelector("[data-cart-total]")?.textContent ?? "$0.00";

  if (!confirm(`Process order for a total of ${total}?`)) return;

  const cleared = await clearCart();
  if (cleared) alert("Order submitted! Thank you for your purchase.");
}

async function cancelOrderHandler() {
  if (!confirm("Are you sure you want to cancel this order?")) return;
  await clearCart();
}

document.getElementById("checkout-btn")?.addEventListener("click", checkoutHandler);
document.getElementById("cancel-order-btn")?.addEventListener("click", cancelOrderHandler);
