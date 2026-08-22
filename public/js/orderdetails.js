async function orderdetailsFormHandler(event) {
  const button = event.currentTarget;
  const productId = button.getAttribute("data-product-id");
  const quantityInput = document.querySelector(
    `#quantity-${productId}`,
  );
  const quantity = quantityInput?.value.trim();

  if (!quantity || Number(quantity) < 1) {
    alert("Please enter a quantity of at least 1.");
    return;
  }

  button.disabled = true;
  const response = await fetch("/api/orderdetails", {
    method: "POST",
    body: JSON.stringify({
      product_id: productId,
      quantity: parseInt(quantity, 10),
    }),
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("API Error:", errorData);
    alert(`Failed to add item. Error: ${JSON.stringify(errorData)}`);
    button.disabled = false;
    return;
  }

  alert("Item added to cart!");
  document.location.reload();
}

document
  .querySelectorAll(".add-item-to-cart")
  .forEach((button) =>
    button.addEventListener("click", orderdetailsFormHandler),
  );
