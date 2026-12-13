// Replace steps 1 and 3 in script.js with this updated version:
const menuItems = [
  {
    name: "Barrow House Espresso",
    category: "coffee",
    price: "$3.50",
    desc: "Dark chocolate, toasted hazelnut, and a syrupy finish.",
    notes: "Origin: Washed Ethiopia & Brazil blend • Roast: Medium-Dark • Allergens: None"
  },
  {
    name: "Oat Cortado",
    category: "coffee",
    price: "$4.25",
    desc: "Equal parts double espresso and silky steamed oat milk.",
    notes: "Origin: Single-estate Colombia • Milk: Barista Oat • Allergens: Oats (Gluten traces)"
  },
  {
    name: "Cardamom Morning Bun",
    category: "bakery",
    price: "$4.50",
    desc: "Flaky laminated dough rolled with freshly ground cardamom and sugar.",
    notes: "Baked fresh at 7:00 AM • Allergens: Wheat, Dairy, Eggs"
  },
  {
    name: "Country Sourdough Slice",
    category: "bakery",
    price: "$5.00",
    desc: "Naturally leavened crust served warm with cultured butter.",
    notes: "36-hour cold fermentation • Allergens: Wheat, Dairy"
  }
];

const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderMenu(items) {
  menuGrid.innerHTML = items
    .map(function (item) {
      return `
        <article class="menu-card" data-name="${item.name}">
          <div class="menu-top">
            <h3>${item.name}</h3>
            <span class="price">${item.price}</span>
          </div>
          <p>${item.desc}</p>
        </article>
      `;
    })
    .join("");
}


// 4. FILTER BUTTON CLICKS: Listen for clicks on each category button
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Update active button style
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    // Read data-category from the clicked button
    const selectedCategory = button.getAttribute("data-category");

    if (selectedCategory === "all") {
      renderMenu(menuItems);
    } else {
      const filtered = menuItems.filter(function (item) {
        return item.category === selectedCategory;
      });
      renderMenu(filtered);
    }
  });
});

// 5. INITIAL LOAD: Show all items when the page first opens
renderMenu(menuItems);

// 6. MODAL POPUP LOGIC
const bookingModal = document.getElementById("bookingModal");
const bookBtn = document.getElementById("bookBtn");
const footerBookBtn = document.getElementById("footerBookBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingForm = document.getElementById("bookingForm");
const bookingStatus = document.getElementById("bookingStatus");

function openModal() {
  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden", "false");
  bookingStatus.textContent = "";
}

function closeModal() {
  bookingModal.classList.remove("open");
  bookingModal.setAttribute("aria-hidden", "true");
}

bookBtn.addEventListener("click", openModal);
footerBookBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

// Close when clicking the dark backdrop outside the card
bookingModal.addEventListener("click", function (event) {
  if (event.target === bookingModal) {
    closeModal();
  }
});

// Handle form submission without reloading the page
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const time = document.getElementById("guestTime").value;
  bookingStatus.textContent = `Table request noted for ${name} around ${time}.`;
  bookingForm.reset();
});

// 7. SCROLL REVEAL WITH INTERSECTION OBSERVER
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // Animate once per element
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(function (el) {
  observer.observe(el);
});

// 8. MENU CARD DETAIL POPUP (Event Delegation)
const itemModal = document.getElementById("itemModal");
const closeItemModalBtn = document.getElementById("closeItemModalBtn");

menuGrid.addEventListener("click", function (event) {
  // Find the closest .menu-card that was clicked (even if user clicked the title or price inside it)
  const card = event.target.closest(".menu-card");
  if (!card) return;

  const itemName = card.getAttribute("data-name");
  const selectedItem = menuItems.find(function (item) {
    return item.name === itemName;
  });

  if (selectedItem) {
    document.getElementById("itemCategory").textContent = selectedItem.category.toUpperCase();
    document.getElementById("itemTitle").textContent = selectedItem.name;
    document.getElementById("itemPrice").textContent = selectedItem.price;
    document.getElementById("itemNotes").textContent = selectedItem.notes;
    itemModal.classList.add("open");
    itemModal.setAttribute("aria-hidden", "false");
  }
});

function closeItemModal() {
  itemModal.classList.remove("open");
  itemModal.setAttribute("aria-hidden", "true");
}

closeItemModalBtn.addEventListener("click", closeItemModal);
itemModal.addEventListener("click", function (event) {
  if (event.target === itemModal) {
    closeItemModal();
  }
});

// 9. MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// Close the mobile menu automatically when a link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});