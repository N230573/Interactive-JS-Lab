// GLOBAL VARIABLES

const canteenName = "Campus Canteen";
const gstRate = 0.05;
let cartItems = [];


// MODULE 1: VARIABLES AND SCOPE

function exploreVariables() {

    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    // Global Scope
    let globalMessage = canteenName;

    // Function Scope
    function calculateBill() {
        let total = price * quantity;
        return total;
    }

    // Block Scope
    let blockMessage = "";

    if (true) {
        let discount = 50;
        const gst = 5;

        blockMessage = "Discount: ₹" + discount +
                       " | GST: " + gst + "%";
    }

    // Lexical Scope
    function cart() {
        let total = 500;

        function displayTotal() {
            return total;
        }

        return displayTotal();
    }

    document.getElementById("variableOutput").innerHTML =
        "var: " + foodItem +
        "<br>let: " + quantity +
        "<br>const: ₹" + price +
        "<br>Global Scope: " + globalMessage +
        "<br>Function Scope Bill: ₹" + calculateBill() +
        "<br>Block Scope: " + blockMessage +
        "<br>Lexical Scope: ₹" + cart() +
        "<br>Check the Console for more results.";

    console.log(foodItem, quantity, price);
    console.log("Global Scope:", canteenName);
    console.log("Function Scope:", calculateBill());
    console.log("Lexical Scope:", cart());
}


// MODULE 2: FUNCTIONS

// Function Declaration
function functionDeclaration() {

    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").innerHTML =
        "Function Declaration: ₹" + result;

    console.log(result);
}


// Function Expression
function functionExpression() {

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    let result = calculateGST(500);

    document.getElementById("functionOutput").innerHTML =
        "Function Expression: GST = ₹" + result;

    console.log(result);
}


// Arrow Function
function arrowFunction() {

    const calculateDiscount = (amount) => amount * 0.10;

    let result = calculateDiscount(500);

    document.getElementById("functionOutput").innerHTML =
        "Arrow Function: Discount = ₹" + result;

    console.log(result);
}


// Anonymous Function
function anonymousFunction() {

    document.getElementById("functionOutput").innerHTML =
        "Anonymous Function: Button clicked successfully!";

    console.log("Order button clicked");
}


// IIFE
function initializeApp() {

    document.getElementById("functionOutput").innerHTML =
        "Canteen Application Initialized!";

    console.log("Canteen Application Initialized");
}


// Function with Parameters and Return Value
function parameterFunction() {

    function addToCart(item, quantity) {
        return item + " - Quantity: " + quantity;
    }

    let result = addToCart("Biryani", 2);

    // Function without Parameters
    function welcome() {
        return "Welcome to RGUKT Canteen";
    }

    // Function without Return Value
    function showMessage() {
        console.log("Order placed successfully");
    }

    showMessage();

    document.getElementById("functionOutput").innerHTML =
        result + "<br>" + welcome();

    console.log(result);
}


// MODULE 3: EVENTS

let mouseButton = document.getElementById("mouseButton");
let eventCard = document.getElementById("eventCard");

// Click Event
mouseButton.addEventListener("click", function() {
    document.getElementById("mouseOutput").innerHTML =
        "Mouse Click Event Occurred!";
});

// Double Click Event
mouseButton.addEventListener("dblclick", function() {
    document.getElementById("mouseOutput").innerHTML =
        "Double Click Event Occurred!";
});

// Mouse Over
eventCard.addEventListener("mouseover", function() {
    eventCard.style.backgroundColor = "#f3eaf0";
});

// Mouse Out
eventCard.addEventListener("mouseout", function() {
    eventCard.style.backgroundColor = "#faf5ef";
});

// Mouse Down
mouseButton.addEventListener("mousedown", function() {
    mouseButton.style.backgroundColor = "#49343b";
});

// Mouse Up
mouseButton.addEventListener("mouseup", function() {
    mouseButton.style.backgroundColor = "#874e65";
});

// Mouse Move
eventCard.addEventListener("mousemove", function() {
    console.log("Mouse is moving over the card");
});

// Keyboard Events
document.getElementById("keyInput").addEventListener("keydown",
function(event) {
    document.getElementById("keyOutput").innerHTML =
        "Key Pressed: " + event.key;
});

// Input Event
document.getElementById("searchFood").addEventListener("input",
function() {

    let searchValue = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(function(card) {

        let foodName = card.getAttribute("data-name");

        if (foodName.includes(searchValue)) {
            card.style.display = "inline-block";
        } else {
            card.style.display = "none";
        }
    });
});

// Form Focus and Blur
document.getElementById("demoName").addEventListener("focus",
function() {
    this.style.backgroundColor = "#f3eaf0";
});

document.getElementById("demoName").addEventListener("blur",
function() {
    this.style.backgroundColor = "white";
});

// Form Submit
document.getElementById("demoForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    let name = document.getElementById("demoName").value;

    document.getElementById("formOutput").innerHTML =
        "Welcome, " + name + "!";
});

// Test Buttons
function testMouseEvents() {
    document.getElementById("mouseOutput").innerHTML =
        "Mouse events are working!";
}

function testKeyboardEvents() {
    document.getElementById("keyOutput").innerHTML =
        "Type in the keyboard input box to test keyboard events.";
}

function testFormEvents() {
    document.getElementById("formOutput").innerHTML =
        "Enter your name and submit the form to test form events.";
}


// MODULE 4: EVENT TRIGGERS

// Inline Event
function inlineMessage() {
    document.getElementById("triggerOutput").innerHTML =
        "Inline Event Handling is working!";
}

// DOM Event Property
document.getElementById("domButton").onclick = function() {
    document.getElementById("triggerOutput").innerHTML =
        "DOM Event Property is working!";
};

// addEventListener()
function listenerMessage() {
    document.getElementById("triggerOutput").innerHTML =
        "Event Listener is working!";
}

let listenerButton = document.getElementById("listenerButton");

listenerButton.addEventListener("click", listenerMessage);

// removeEventListener()
function removeMyListener() {

    listenerButton.removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").innerHTML =
        "Event Listener Removed!";
}

// click() - Auto Add to Cart
document.getElementById("triggerCart").addEventListener("click",
function() {

    document.querySelector(".food-card button").click();

    document.getElementById("triggerOutput").innerHTML =
        "First food item automatically added to cart!";
});

// dispatchEvent() and Custom Events
document.getElementById("cart").addEventListener("itemAdded",
function() {

    document.getElementById("triggerOutput").innerHTML =
        "Custom Event: Cart Updated Successfully!";
});

function generateEvent() {

    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);

    document.getElementById("triggerOutput").innerHTML =
        "Custom Event Generated! Order ID: 101";
}

document.addEventListener("orderPlaced", function(event) {
    console.log("Order Details:", event.detail);
});


// MODULE 5: POPUP BOXES

// Alert Box
function showAlert() {

    alert("Welcome to Campus Canteen!");

    document.getElementById("popupOutput").innerHTML =
        "Alert Box Displayed!";
}

// Confirm Box
function confirmOrder() {

    let result = confirm("Do you want to place the order?");

    if (result) {
        document.getElementById("popupOutput").innerHTML =
            "Order Confirmed!";
    } else {
        document.getElementById("popupOutput").innerHTML =
            "Order Cancelled!";
    }
}

// Prompt Box
function getCustomerName() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("popupOutput").innerHTML =
            "Welcome, " + customerName + "!";

    } else {
        document.getElementById("popupOutput").innerHTML =
            "No name entered.";
    }
}


// MINI APPLICATION: FOOD MENU AND SHOPPING CART

// Function Declaration
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

// Arrow Function for Discount
const calculateDiscount = (amount) => amount * 0.10;


// Add Food to Cart
function addToCart(item, price) {

    let existingItem = cartItems.find(function(food) {
        return food.name === item;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            name: item,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    // Dispatch Custom Event
    document.getElementById("cart").dispatchEvent(
        new Event("itemAdded")
    );
}


// Change Quantity
function changeQuantity(index, amount) {

    cartItems[index].quantity += amount;

    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }

    updateCart();
}


// Remove Item
function removeItem(index) {

    cartItems.splice(index, 1);

    updateCart();
}


// Update Shopping Cart
function updateCart() {

    let cart = document.getElementById("cart");

    let subtotal = 0;

    if (cartItems.length === 0) {
        cart.innerHTML = "<p>Your cart is empty.</p>";
    } else {

        cart.innerHTML = "";

        cartItems.forEach(function(item, index) {

            let itemTotal = calculateSubtotal(
                item.price,
                item.quantity
            );

            subtotal += itemTotal;

            cart.innerHTML += `
                <div class="cart-row">
                    <span>
                        ${item.name}<br>
                        ₹${item.price} × ${item.quantity}
                        = ₹${itemTotal}
                    </span>

                    <span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        <button onclick="removeItem(${index})">Remove</button>
                    </span>
                </div>
            `;
        });
    }

    let gst = subtotal * gstRate;

    let discount = calculateDiscount(subtotal);

    let total = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("total").innerText =
        total.toFixed(2);
}


// Place Order
function placeOrder() {

    if (cartItems.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    let result = confirm("Do you want to place your order?");

    if (result) {

        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter your name. Order not placed.");
            return;
        }

        let total = document.getElementById("total").innerText;

        document.getElementById("orderOutput").innerHTML =
            "<h3>Order Successful!</h3>" +
            "<p>Customer Name: " + customerName + "</p>" +
            "<p>Canteen: " + canteenName + "</p>" +
            "<p>Final Bill: ₹" + total + "</p>";

        // Custom Event
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName,
                amount: total
            }
        });

        document.dispatchEvent(orderEvent);

        alert("Order placed successfully! Thank you, " +
              customerName + "!");

        cartItems = [];

        updateCart();

    } else {

        document.getElementById("orderOutput").innerHTML =
            "Order Cancelled!";
    }
}


// Window and Document Events

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolling");
});


// IIFE - Application Initialization

(function() {

    console.log("Canteen Application Initialized");

    updateCart();

})();