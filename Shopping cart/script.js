document.addEventListener("DOMContentLoaded", () => {
  let productArray = [
    {
      id: 1,
      name: "Product 1",
      price: 23.99,
    },
    {
      id: 2,
      name: "Product 2",
      price: 5.99,
    },
    {
      id: 3,
      name: "Product 3",
      price: 41.99,
    },
  ];

  const products_list = document.getElementById("products_list");
  const cartItemsList = document.getElementById("cartItemsList");
  const EmptyCartMessage = document.getElementById("EmptyCartMessage");
  const TotalAmount = document.getElementById("TotalAmount");
  const CheckoutBtn = document.getElementById("CheckoutBtn");
  //   const quantity = document.getElementById("quantity");

  productArray.forEach((element) => {
    const product = document.createElement("div");
    product.innerHTML = `<pre>${element.name}   $${element.price}</pre><button data-id="${element.id}">Add to cart</button>`;
    product.id = `${element.id}`;
    product.classList.add("items");
    products_list.appendChild(product);
  });

  let CartItemsArray = JSON.parse(localStorage.getItem("Items")) || [];
  let TotalAmountArray = JSON.parse(localStorage.getItem("Total")) || [0.0];

  TotalAmount.textContent = `$${TotalAmountArray[0].toFixed(2)}`;

  renderCartItems();

  updateEmptyMessageVisibility();

  products_list.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
      const cartItemcheck = CartItemsArray.find(
        (item) => item.id === Number(event.target.dataset.id),
      );
      if (cartItemcheck) {
        cartItemcheck.Quantity += 1;
        renderCartItems();
        SetLocalStorage();
        calculateTotal();
      } else {
        const cartItem = productArray.find(
          (item) => item.id === Number(event.target.dataset.id),
        );
        cartItem.Quantity = 1;

        CartItemsArray.push(cartItem);

        SetLocalStorage();
        renderCartItems();
        calculateTotal();
        updateEmptyMessageVisibility();
      }
    }
  });

  cartItemsList.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON" && event.target.dataset.id) {
      CartItemsArray = CartItemsArray.filter(
        (obj) => obj.id !== Number(event.target.dataset.id),
      );
      SetLocalStorage();
      renderCartItems();
      calculateTotal();
      if (CartItemsArray.length === 0) {
        updateEmptyMessageVisibility();
      }
    }
  });

  cartItemsList.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON" && event.target.id) {
      if ((event.target.dataset.name === "Increase")) {
        cartItemQuantity = CartItemsArray.find(
          (item) => item.id === Number(event.target.id) - 1,
        );
        cartItemQuantity.Quantity += 1;
        SetLocalStorage();
        renderCartItems();
        calculateTotal();
      } else {
        cartItemQuantity = CartItemsArray.find(
          (item) => item.id === Number(event.target.id) + 1,
        );
        cartItemQuantity.Quantity -= 1;
        SetLocalStorage();
        renderCartItems();
        calculateTotal();
        if (cartItemQuantity.Quantity === 0) {
          CartItemsArray = CartItemsArray.filter(
            (obj) => obj.id !== cartItemQuantity.id
          );
          SetLocalStorage();
          renderCartItems();
          calculateTotal();
          updateEmptyMessageVisibility();
        }
      }
    }
  });

  CheckoutBtn.addEventListener("click", () => {
    alert("Checkout Successful");
    CartItemsArray.length = 0;
    SetLocalStorage();
    cartItemsList.innerHTML = ``;
    calculateTotal();
    updateEmptyMessageVisibility();
  });

  function SetLocalStorage() {
    localStorage.setItem("Items", JSON.stringify(CartItemsArray));
    localStorage.setItem("Total", JSON.stringify(TotalAmountArray));
  }

  function renderCartItems() {
    cartItemsList.innerHTML = ``;
    CartItemsArray.forEach((element) => {
      const iteminthecart = document.createElement("div");
      iteminthecart.innerHTML = `<pre>${element.name}   $${element.price}</pre><button id = "${element.id - 1}" data-name = "Decrease">-</button><span>${element.Quantity}</span><button id = "${element.id + 1}" data-name = "Increase">+</button><button data-id = "${element.id}">Remove from cart</button>`;
      iteminthecart.classList.add("items");
      iteminthecart.id = `Product-${element.id}`;
      cartItemsList.appendChild(iteminthecart);
    });
  }

  function updateEmptyMessageVisibility() {
    if (CartItemsArray.length > 0) {
      EmptyCartMessage.classList.add("hidden");
    } else EmptyCartMessage.classList.remove("hidden");
  }

  function calculateTotal() {
    TotalAmountArray[0] = 0.0;
    CartItemsArray.forEach((element) => {
      TotalAmountArray[0] += element.price * element.Quantity;
    });
    TotalAmount.textContent = `$${TotalAmountArray[0].toFixed(2)}`;
    SetLocalStorage();
  }
});
