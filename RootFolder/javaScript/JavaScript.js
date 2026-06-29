// Accordion logic
const acc = document.querySelectorAll(".accordion");
acc.forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    const panel = button.nextElementSibling;
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });
});

// Leaflet map
const map = L.map('map').setView([-33.9258, 18.4232], 13); // Cape Town coords
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker([-33.9258, 18.4232]).addTo(map).bindPopup("Charly’s Bakery").openPopup();

// Animation and Transition
const product = document.querySelectorAll("table img");
product.forEach(img => {
  img.addEventListener("mouseover", () => {
    img.style.transition = "transform 0.3s ease";
    img.style.transform = "scale(1.1)";
  });
  img.addEventListener("mouseout", () => {
    img.style.transform = "scale(1)";
  });
});


//Advanced DOM Manipulation
const productSection = document.querySelector(".about");
const newCard = document.createElement("div");
newCard.innerHTML = "<h3>New Vegan Cake</h3><p>Delicious beetroot red velvet!</p>";
productSection.appendChild(newCard);

//Gallery with LightBox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".lightbox-img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
  });
});

lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Example product data
const products = [
  { name: "Chocolate Extravaganza Tiered Cake1", category: "cake" },
  { name: "Cupcake", category: "cupcake" },
  { name: "Vegan Red Velvet", category: "vegan" }
];

// Load products dynamically
const productList = document.getElementById("product-list");
products.forEach(item => {
  const div = document.createElement("div");
  div.textContent = item.name;
  productList.appendChild(div);
});

// Search functionality for existing product cards
const searchBox = document.getElementById("searchBox");
const productCards = document.querySelectorAll(".product-card");

searchBox.addEventListener("keyup", () => {
  const query = searchBox.value.toLowerCase();

  productCards.forEach(card => {
    const text = card.textContent.toLowerCase();
    if (text.includes(query)) {
      card.style.display = "block"; // show match
    } else {
      card.style.display = "none"; // hide non-match
    }
  });
});

// Validation Form Inputs
function sanitizeInput(input) {
  /*Remove HTML tags*/
  let clean = input.replace(/<[^>]*>?/gm, '');
  /*Remove special characters often used in attacks*/
  clean = clean.replace(/[{}<>]/g, '');
  return clean.trim();
}

document.querySelector("form").addEventListener("submit", function(event) {
  const name = sanitizeInput(document.getElementById("name").value);
  const email = sanitizeInput(document.getElementById("email").value);
  const message = sanitizeInput(document.getElementById("message").value);

  if (name === "" || email === "" || message === "") {
    alert("Invalid input detected.");
    event.preventDefault();
  }
});

/*Currently, sanitisation is implemented on the client side using JavaScript. If this site were connected to a backend (e.g., PHP or Node.js), server‑side sanitisation would also be added to ensure that malicious input cannot bypass browser checks. This would involve using functions like htmlspecialchars() in PHP or regex cleaning in Node.js, plus prepared statements for database queries.”*/

// Client side-Validation
function sanitizeInput(input) {
  // Remove HTML tags and dangerous characters
  return input.replace(/<[^>]*>?/gm, '').replace(/[{}<>]/g, '').trim();
}

document.querySelector("form").addEventListener("submit", function(event) {
  const name = sanitizeInput(document.getElementById("name").value);
  const email = sanitizeInput(document.getElementById("email").value);
  const message = sanitizeInput(document.getElementById("message").value);

  // Validation checks
  if (name.length < 3) {
    alert("Name must be at least 3 characters.");
    event.preventDefault();
  } else if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    event.preventDefault();
  } else if (message.length < 10) {
    alert("Message must be at least 10 characters.");
    event.preventDefault();
  } else {
    alert("Thank you, " + name + ". Your form has been submitted!");
  }
});
