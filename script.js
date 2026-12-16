// Food Items

const foods = [

    {
        id: 1,
        name: "Chicken Biryani",
        price: 180,
        category: "Biryani",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"
    },

    {
        id: 2,
        name: "Pizza",
        price: 250,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },

    {
        id: 3,
        name: "Burger",
        price: 120,
        category: "Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },

    {
        id: 4,
        name: "French Fries",
        price: 90,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },

    {
        id: 5,
        name: "Dosa",
        price: 70,
        category: "South Indian",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },

    {
        id: 6,
        name: "Sandwich",
        price: 100,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    }

];


// Shopping Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Display Food Items

function displayFoods(foodList) {

    const container = document.getElementById("food-container");

    container.innerHTML = "";

    foodList.forEach(food => {

        container.innerHTML += `

            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <h3>${food.name}</h3>

                <p>Price: ₹${food.price}</p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>

        `;

    });

}


// Add Food to Cart

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    saveCart();

    displayCart();

}


// Display Cart Items

function displayCart() {

    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    cart.forEach(item => {

        cartContainer.innerHTML += `

            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <button onclick="changeQuantity(${item.id}, -1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

                <p>Subtotal: ₹${item.price * item.quantity}</p>

            </div>

        `;

    });


    // Calculate Total

    let subtotal = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    let delivery = subtotal > 0 ? 30 : 0;

    let total = subtotal + delivery;


    document.getElementById("subtotal").innerText = subtotal;

    document.getElementById("delivery").innerText = delivery;

    document.getElementById("total").innerText = total;


    // Cart Count

    let count = cart.reduce((sum, item) => {

        return sum + item.quantity;

    }, 0);

    document.getElementById("cart-count").innerText = count;

}


// Change Quantity

function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(id);

        return;

    }

    saveCart();

    displayCart();

}


// Remove Food Item

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    displayCart();

}


// Save Cart in Local Storage

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}


// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Please add food items to your cart!");

        return;

    }

    const total = document.getElementById("total").innerText;

    alert("Your order placed successfully! Total Amount: ₹" + total);

    cart = [];

    saveCart();

    displayCart();

}


// Search Food

document.getElementById("search").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>

        food.name.toLowerCase().includes(searchValue)

    );

    displayFoods(filteredFoods);

});


// Load Website

displayFoods(foods);

displayCart();