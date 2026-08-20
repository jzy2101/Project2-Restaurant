async function orderdetailsFormHandler(event) {
  const itemsList = document.querySelectorAll(".quantity-input");
  const cartItems = [];

  itemsList.forEach((item) => {
    const productId = item.getAttribute("data-product-id");
    const quantity = item.value.trim();
    if (quantity && quantity > 0) {
      cartItems.push({ product_id: productId, quantity: parseInt(quantity) });
    }
  });

  if (cartItems.length === 0) {
    alert("Please enter quantities for at least one item.");
    return;
  }

  for (const item of cartItems) {
    const response = await fetch("/api/orderdetails", {
      method: "POST",
      body: JSON.stringify(item),
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("API Error:", errorData);
      alert(`Failed to add item. Error: ${JSON.stringify(errorData)}`);
      return;
    }
  }

  alert("All items added to cart!");
  document.location.reload();
}

document
  .querySelector("#add-to-cart")
  ?.addEventListener("click", orderdetailsFormHandler);
