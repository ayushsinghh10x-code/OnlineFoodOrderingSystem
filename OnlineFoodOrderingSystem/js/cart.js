// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart counter
function updateCartCount() {
    let count = 0;

    cart.forEach(item => {
        count += item.quantity || 1;
    });

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.innerText = count;
    }
}

// Add item
function addToCart(name, price) {

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart!");
}

// Display Cart
function displayCart() {

    const table = document.getElementById("cartTable");
    const totalBox = document.getElementById("grandTotal");

    if (!table) {
        updateCartCount();
        return;
    }

    table.innerHTML = "";

    let grandTotal = 0;

    cart.forEach((item, index) => {

        let total = item.price * item.quantity;
        grandTotal += total;

        table.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>

            <td>
                <button class="btn btn-sm btn-danger" onclick="decreaseQuantity(${index})">-</button>

                <span class="mx-2">${item.quantity}</span>

                <button class="btn btn-sm btn-success" onclick="increaseQuantity(${index})">+</button>
            </td>

            <td>₹${total}</td>

            <td>
                <button class="btn btn-dark btn-sm" onclick="removeItem(${index})">
                    Remove
                </button>
            </td>
        </tr>
        `;
    });

    totalBox.innerHTML = "Grand Total : ₹" + grandTotal;

    updateCartCount();
}

// Increase
function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Decrease
function decreaseQuantity(index){

    if(cart[index].quantity > 1){
        cart[index].quantity--;
    }else{
        cart.splice(index,1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Remove
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

displayCart();
updateCartCount();