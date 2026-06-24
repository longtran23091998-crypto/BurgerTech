const orderForm = document.querySelector("#orderForm");
const foodNameInput = document.querySelector("#foodName");
const foodPriceInput = document.querySelector("#foodPrice");
const cartList = document.querySelector("#cartList");
const totalPriceText = document.querySelector("#totalPrice");
const checkoutBtn = document.querySelector("#checkoutBtn");

let cart = [];

function renderCart() {
    cartList.innerHTML = "";

    cart.forEach(function(item) {
        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ${item.price.toLocaleString()} VNĐ
            <button class="delete-btn" data-id="${item.id}">Xóa</button>
        `;

        li.addEventListener("mouseenter", function() {
            li.style.backgroundColor = "#fff3cd";
        });

        li.addEventListener("mouseleave", function() {
            li.style.backgroundColor = "";
        });

        cartList.appendChild(li);
    });

    updateTotalPrice();
}

function updateTotalPrice() {
    const total = cart.reduce(function(sum, item) {
        return sum + item.price;
    }, 0);

    totalPriceText.innerText = total.toLocaleString();
}

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const foodName = foodNameInput.value.trim();
    const foodPrice = Number(foodPriceInput.value);

    const newItem = {
        id: Date.now(),
        name: foodName,
        price: foodPrice
    };

    cart.push(newItem);

    renderCart();

    orderForm.reset();
});

cartList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = Number(event.target.dataset.id);

        cart = cart.filter(function(item) {
            return item.id !== id;
        });

        renderCart();
    }
});

checkoutBtn.addEventListener("click", function() {
    checkout();
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkout();
    }

    if (event.key === "Escape") {
        clearCart();
    }
});

function checkout() {
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    alert("Thanh toán thành công!");
    clearCart();
}

function clearCart() {
    cart = [];
    renderCart();
}