// Honey Chasma Ghar - product collection and WhatsApp enquiries
const WHATSAPP_NUMBER = "919998881627";

const products = [
  {
    name: "Everyday Spectacles",
    category: "Spectacles",
    description: "Comfortable styles for your everyday look.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Modern Sunglasses",
    category: "Sunglasses",
    description: "A confident finishing touch for sunny days.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Contact Lenses",
    category: "Contact lenses",
    description: "Ask us about available lens options.",
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Kids' Glasses",
    category: "Kids glasses",
    description: "Fun, practical frames for younger eyes.",
    image: "https://dillidalli.com/cdn/shop/files/HomepageBannerImage_VF2.jpg?v=1739383742"
  },
  {
    name: "Designer Frames",
    category: "Designer frames",
    description: "Distinctive frames to express your style.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Classic Frame Styles",
    category: "Spectacles",
    description: "Timeless shapes for work and everyday wear.",
    image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80"
  }
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderProducts(category = "All") {
  const grid = document.getElementById("productGrid");
  const visibleProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  grid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <a class="product-order" href="${whatsappLink(`Hello Honey Chasma Ghar! I am interested in ${product.name}. Please share details and current price.`)}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a>
      </div>
    </article>
  `).join("");

  if (visibleProducts.length === 0) {
    grid.innerHTML = "<p>No products found in this collection yet.</p>";
  }
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
