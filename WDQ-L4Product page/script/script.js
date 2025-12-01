// Select important elements
const addButtons = document.querySelectorAll(".order-now");
const cartList = document.querySelector(".cart ul");
const removeBtn = document.querySelector(".remove-now");
const buyBtn = document.querySelector(".buy-now");

// ---- ADD TO CART ----
addButtons.forEach(button => {
    button.addEventListener("click", () => {
        let productText = button.previousElementSibling.innerHTML.replace(/<br>/g, " ");
        
        // Create new list item
        let li = document.createElement("li");
        li.textContent = productText;
        cartList.appendChild(li);
    });
});

// ---- REMOVE LAST ITEM ----
removeBtn.addEventListener("click", () => {
    let items = cartList.querySelectorAll("li");
    if (items.length > 0) {
        items[items.length - 1].remove();
    }
});

// ---- BUY BUTTON ----
buyBtn.addEventListener("click", () => {
    if (cartList.children.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! 🛒");
        cartList.innerHTML = ""; // Clear cart
    }
});