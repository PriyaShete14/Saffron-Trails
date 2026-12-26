document.querySelectorAll(".add-to-cart").forEach(button => {

  button.addEventListener("click", function () {

    const name = this.dataset.name;
    const price = Number(this.dataset.price);


    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });

      localStorage.setItem("cart",
        JSON.stringify(cart));
      updateCartCount();
      alert("Item added to cart");
      window.location.href="cart.html";
  });
});

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = 0;

  cart.forEach(item => {
    count += item.quantity;
  });

  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = count;
  }
}
