
// ==========================================
// PRODUCT SEARCH AND FILTER
// ==========================================

function filterProducts() {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const noResults = document.getElementById("noResults");

    if (!searchInput || !categoryFilter) return;

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value.toLowerCase();

    let visibleProducts = 0;

    document.querySelectorAll(
        "#productContainer .product-card, .seller-products-grid .product-card"
    ).forEach(card => {

        const name =
            card.querySelector("h3")?.textContent.toLowerCase() || "";

        const description =
            card.querySelector(".product-info p")?.textContent.toLowerCase() || "";

        const category =
            (card.dataset.category || "").toLowerCase();

        const matchesSearch =
            name.includes(searchValue) ||
            description.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === category;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }

    });

    if (noResults) {
        noResults.style.display =
            visibleProducts === 0 ? "block" : "none";
    }

}


// SEARCH EVENTS

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

if (searchInput && categoryFilter) {

    searchInput.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

}


// ==========================================
// BIDDING FUNCTIONALITY
// ==========================================

document.addEventListener("click", function(event) {

    const button = event.target.closest(".bid-btn");

    if (!button) return;

    const productName = button.dataset.name || "Antique Product";
    const currentPrice = Number(button.dataset.price) || 0;

    const newBid = prompt(
        `Current bid for ${productName}: ₹${currentPrice.toLocaleString("en-IN")}\nEnter your new bid:`
    );

    if (newBid === null) return;

    const bidAmount = Number(newBid);

    if (
        newBid.trim() === "" ||
        !Number.isFinite(bidAmount) ||
        bidAmount <= currentPrice
    ) {

        alert("Please enter a valid bid higher than the current price.");
        return;

    }

    button.dataset.price = bidAmount;

    const priceDisplay =
        button.closest(".product-card")?.querySelector("h4");

    if (priceDisplay) {

        priceDisplay.textContent =
            "Current Bid: ₹" + bidAmount.toLocaleString("en-IN");

    }

    alert("Your demo bid has been placed successfully!");

});


// ==========================================
// DISPLAY SELLER PRODUCTS
// ==========================================

function displaySellerProducts() {

    const collectionsSection = document.getElementById("collections");

    if (!collectionsSection) return;

    let sellerProducts = [];

    try {

        sellerProducts = JSON.parse(
            localStorage.getItem("sellerProducts") || "[]"
        );

        if (!Array.isArray(sellerProducts)) {
            sellerProducts = [];
        }

    } catch (error) {

        console.error("Seller products loading error:", error);
        return;

    }

    let sellerSection =
        document.getElementById("sellerProductsSection");

    if (!sellerSection) {

        sellerSection = document.createElement("section");

        sellerSection.id = "sellerProductsSection";
        sellerSection.className = "collections";

        sellerSection.innerHTML = `
            <div class="section-heading">
                <p>NEW ARRIVALS</p>
                <h2>Recently Added Antiques</h2>
                <span>
                    Explore unique antiques listed by our sellers.
                </span>
            </div>

            <div class="product-container seller-products-grid"></div>
        `;

        collectionsSection.after(sellerSection);

    }

    const grid =
        sellerSection.querySelector(".seller-products-grid");

    if (!grid) return;

    grid.innerHTML = "";

    if (sellerProducts.length === 0) {

        sellerSection.style.display = "none";
        return;

    }

    sellerSection.style.display = "block";

    sellerProducts.forEach(function(product) {

        if (!product || typeof product !== "object") return;

        const card = document.createElement("div");

        card.className = "product-card";

        card.dataset.category =
            (product.category || "").toLowerCase();

        const image = document.createElement("img");

        image.alt = product.name || "Antique Product";
        image.loading = "lazy";

        if (product.image) {
            image.src = product.image;
        }

        card.appendChild(image);

        const info = document.createElement("div");

        info.className = "product-info";

        const name = document.createElement("h3");

        name.textContent = product.name || "Antique Product";

        const description = document.createElement("p");

        description.textContent =
            product.description || "Beautiful antique collection.";

        const price = document.createElement("h4");

        price.textContent =
            "Starting Price: ₹" +
            Number(product.price || 0).toLocaleString("en-IN");

        const category = document.createElement("p");

        category.textContent =
            "Category: " + (product.category || "Other");

        const bidButton = document.createElement("button");

        bidButton.className = "bid-btn";
        bidButton.textContent = "Place Bid";
        bidButton.dataset.name = product.name || "Antique Product";
        bidButton.dataset.price = Number(product.price || 0);

        info.appendChild(name);
        info.appendChild(description);
        info.appendChild(price);
        info.appendChild(category);
        info.appendChild(bidButton);

        card.appendChild(info);

        grid.appendChild(card);

    });

    filterProducts();

}


// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

function initializeScrollReveal() {

    const sections = document.querySelectorAll(
        ".collections, .auctions, .about"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-section");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    sections.forEach(function(section) {

        section.classList.add("reveal-section");

        observer.observe(section);

    });

}


// ==========================================
// LOAD WEBSITE FEATURES
// ==========================================

displaySellerProducts();

initializeScrollReveal();


// ==========================================
// UPDATE WHEN STORAGE CHANGES
// ==========================================

window.addEventListener("storage", function(event) {

    if (event.key === "sellerProducts") {

        displaySellerProducts();

        initializeScrollReveal();

    }

});
