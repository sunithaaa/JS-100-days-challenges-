const cartContainer = document.getElementById("cartContainer");
const orderSummary = document.getElementById("orderSummary");
const clearCart = document.getElementById("clearCart")

let productsAddedintoCart = JSON.parse(localStorage.getItem("cart")) || []

function renderCart() {
    if (productsAddedintoCart.length === 0) {
        cartContainer.innerHTML = `
    <h2>
    Your cart is empty
    </h2>
    <a href="/index.html" >Continue Shopping</a>
    `
    }
    else {
        cartContainer.innerHTML = productsAddedintoCart.map((prod) => {
            return `
        <div class="flex items-center gap-6 border-b p-5">

            <!-- Product Image -->
            <img 
                src="${prod.image}" 
                alt="${prod.name}"
                class="w-28 h-28 object-cover rounded-lg"
            />

            <!-- Product Information -->
            <div class="flex-1">
                <h2 class="text-lg font-semibold text-gray-800">
                    ${prod.name}
                </h2>

                <p class="text-sm text-gray-500 mt-1">
                    ${prod.category}
                </p>

                <p class="text-lg font-bold mt-3">
                    ₹${prod.price}
                </p>
            </div>

            <!-- Quantity -->
            <div class="flex items-center gap-3">
                <button class="border rounded px-3 py-1" data-id="${prod.id}" data-action="decrease">-</button>
                <span class="font-semibold">${prod.quantity}</span>
                <button class="border rounded px-3 py-1" data-id="${prod.id}" data-action="increase">+</button>
            </div>

            <!-- Subtotal and Remove -->
            <div class="text-right">
                <p class="text-sm text-gray-500">Subtotal</p>
                <p class="font-bold text-lg">
                    ₹${prod.price * prod.quantity}
                </p>

                <button class="text-red-500 text-sm mt-3" data-id="${prod.id}" data-action="remove">
                    Remove
                </button>
            </div>

        </div>
    `;
        }).join("");


    }

}

function renderOrderSummary() {
    const totalItems = productsAddedintoCart.reduce((total, item) => {
        return total + item.quantity
    }, 0)

    const subTotal = productsAddedintoCart.reduce((total, item) => {
        return total + (item.price * item.quantity)
    }, 0)

    const deliveryCharges = subTotal < 1000 ? 50 : 0

    const grandTotal = subTotal + deliveryCharges

    console.log(grandTotal)

    orderSummary.innerHTML = `
        <h2>Order Summary</h2>
        <p>total Items : ${totalItems}
         <p>Subtotal: ₹${subTotal}</p>
        <p>Delivery Charges: ₹${deliveryCharges}</p>

        <h3>Grand Total: ₹${grandTotal}</h3>

        <button class="">Proceed to Checkout</button>
    `
}

cartContainer.addEventListener("click", (e) => {
    // const removeItem = e.target.closest("[data-id]")
    const clickedButton = e.target.closest("[data-action]")

    // if (!removeItem) return;
    if (!clickedButton) return;

    const productId = Number(clickedButton.dataset.id)
    const action = clickedButton.dataset.action

    const selectedProduct = productsAddedintoCart.find((prod) => prod.id === productId)

    if (!selectedProduct) return;

    if (action === "increase") {
        selectedProduct.quantity++;
    }
    else if (action === "decrease") {
        selectedProduct.quantity--;

        if (selectedProduct.quantity === 0) {
            productsAddedintoCart = productsAddedintoCart.filter((prod) => prod.id !== productId)
        }
    }
    else if (action === "remove") {
        productsAddedintoCart = productsAddedintoCart.filter((prod) => prod.id !== productId)

    }

    localStorage.setItem("cart", JSON.stringify(productsAddedintoCart))
    renderCart()
    renderOrderSummary()

})

renderCart()
renderOrderSummary()

clearCart.addEventListener("click", () => {
    productsAddedintoCart = [];
    localStorage.removeItem("cart")
    renderCart();
})