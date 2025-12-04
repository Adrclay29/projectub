// main.js - Toko Tas Adrian
// Complete JavaScript with All Functions Fixed

// =============================================
// GLOBAL STATE
// =============================================
let keranjangBelanja = [];
let ongkosKirim = 0;
const PPN_RATE = 0.11;

// =============================================
// DOM ELEMENTS (akan diinisialisasi setelah DOM ready)
// =============================================
let cartSidebar, cartItemsContainer, cartTotalElement, cartCountElement, checkoutBtn, closeCartBtn;
let shippingModal, closeShippingModal, paymentModal, closePaymentModal;
let wilayahPengiriman, ongkirInfo, ongkirValue, ongkirArea, processPaymentBtn;
let searchInput, searchBtn;

// =============================================
// HELPER FUNCTIONS
// =============================================

function formatRupiah(angka) {
    if (isNaN(angka)) return "Rp 0";
    return "Rp " + Math.round(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function calculateTotalProductPrice() {
    return keranjangBelanja.reduce((sum, item) => sum + item.harga * item.jumlah, 0);
}

function updateCartCount() {
    if (!cartCountElement) return;

    const totalItems = keranjangBelanja.reduce((sum, item) => sum + item.jumlah, 0);
    cartCountElement.textContent = totalItems;

    // Animation for badge
    cartCountElement.style.transform = "scale(1.3)";
    cartCountElement.style.transition = "transform 0.2s ease";
    setTimeout(() => {
        cartCountElement.style.transform = "scale(1)";
    }, 200);
}

// =============================================
// CART LOGIC
// =============================================

function renderCart() {
    if (!cartItemsContainer || !cartTotalElement) return;

    let totalHargaProduk = calculateTotalProductPrice();
    let totalPPN = totalHargaProduk * PPN_RATE;
    let totalAkhir = totalHargaProduk + totalPPN + ongkosKirim;

    cartItemsContainer.innerHTML = "";

    if (keranjangBelanja.length === 0) {
        cartItemsContainer.innerHTML = `
            <li style="text-align:center; color:#6d7588; padding: 40px 20px;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.3;"></i>
                <p>Keranjang belanja kosong</p>
            </li>
        `;
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        if (checkoutBtn) checkoutBtn.disabled = false;

        keranjangBelanja.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.className = "cart-item";
            const imagePath = `produk/${item.id}.png`;

            listItem.innerHTML = `
                <img src="${imagePath}" alt="${item.nama}" onerror="this.src='https://via.placeholder.com/80?text=No+Image'">
                <div class="cart-item-details">
                    <span class="name">${item.nama}</span>
                    <span class="price">${formatRupiah(item.harga)}</span>
                    <div class="item-actions">
                        <div class="quantity-control">
                            <button class="qty-btn decrease-btn" data-id="${item.id}" type="button">−</button>
                            <span class="item-quantity">${item.jumlah}</span>
                            <button class="qty-btn increase-btn" data-id="${item.id}" type="button">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}" type="button" title="Hapus">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(listItem);
        });

        // Attach Event Listeners for dynamic cart buttons
        attachCartButtonListeners();
    }

    cartTotalElement.textContent = formatRupiah(totalAkhir);
    updateCartCount();
}

function attachCartButtonListeners() {
    // Decrease buttons
    document.querySelectorAll(".decrease-btn").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            const id = this.getAttribute("data-id");
            updateQuantity(id, -1);
        });
    });

    // Increase buttons
    document.querySelectorAll(".increase-btn").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            const id = this.getAttribute("data-id");
            updateQuantity(id, 1);
        });
    });

    // Remove buttons
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            const id = this.getAttribute("data-id");
            removeFromCart(id);
        });
    });
}

function updateQuantity(id, change) {
    const item = keranjangBelanja.find(i => i.id === id);
    if (item) {
        item.jumlah += change;
        if (item.jumlah <= 0) {
            removeFromCart(id);
        } else {
            renderCart();
        }
    }
}

function removeFromCart(id) {
    keranjangBelanja = keranjangBelanja.filter(item => item.id !== id);
    renderCart();

    // Show notification
    showNotification("Produk dihapus dari keranjang", "info");
}

function addToCart(event) {
    event.preventDefault();
    event.stopPropagation();

    const button = event.target.closest(".add-to-cart");
    if (!button) return;

    const productCard = button.closest(".product-card");
    if (!productCard) return;

    // Get product info
    const productName = productCard.querySelector("h3")?.textContent || "Unknown Product";
    const id = button.getAttribute("data-img-id") || productName;
    const priceElement = productCard.querySelector(".price");
    const priceText = priceElement?.textContent || "0";
    const harga = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;

    // Check if item already exists in cart
    const existingItem = keranjangBelanja.find(item => item.id === id);

    if (existingItem) {
        existingItem.jumlah++;
    } else {
        keranjangBelanja.push({
            id: id,
            nama: productName,
            harga: harga,
            jumlah: 1
        });
    }

    renderCart();

    // Open sidebar automatically
    if (cartSidebar) {
        cartSidebar.classList.add("open");
    }

    // Show notification
    showNotification(`${productName} ditambahkan ke keranjang!`, "success");
}

// =============================================
// NOTIFICATION SYSTEM
// =============================================

function showNotification(message, type = "info") {
    // Remove existing notification
    const existingNotif = document.querySelector(".notification-toast");
    if (existingNotif) existingNotif.remove();

    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification-toast notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#03AC0E' : '#2c3e50'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideInRight 0.3s ease;
        font-size: 14px;
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = "slideOutRight 0.3s ease";
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animation styles
const notifStyles = document.createElement("style");
notifStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notifStyles);

// =============================================
// CHECKOUT & MODALS
// =============================================

function initiateCheckout() {
    if (keranjangBelanja.length === 0) {
        showNotification("Keranjang belanja masih kosong!", "info");
        return;
    }

    if (cartSidebar) cartSidebar.classList.remove("open");
    if (shippingModal) shippingModal.classList.add("open");
}

function updateOngkir() {
    if (!wilayahPengiriman) return;

    const selected = wilayahPengiriman.options[wilayahPengiriman.selectedIndex];
    const ongkir = parseInt(selected?.dataset?.ongkir) || 0;

    ongkosKirim = ongkir;

    if (ongkir > 0 && ongkirInfo && ongkirValue && ongkirArea) {
        ongkirValue.textContent = formatRupiah(ongkir);
        ongkirArea.textContent = selected.textContent.split('(')[0].trim();
        ongkirInfo.style.display = "block";
    } else if (ongkirInfo) {
        ongkirInfo.style.display = "none";
    }

    renderCart(); // Update total with new ongkir
}

function processPayment() {
    const nama = document.getElementById("nama_lengkap")?.value?.trim();
    const hp = document.getElementById("nomor_hp")?.value?.trim();
    const alamat = document.getElementById("alamat_lengkap")?.value?.trim();
    const wilayah = wilayahPengiriman?.value;

    // Validation
    if (!nama) {
        showNotification("Mohon isi nama lengkap", "info");
        document.getElementById("nama_lengkap")?.focus();
        return;
    }
    if (!hp) {
        showNotification("Mohon isi nomor HP/WhatsApp", "info");
        document.getElementById("nomor_hp")?.focus();
        return;
    }
    if (!wilayah) {
        showNotification("Mohon pilih wilayah pengiriman", "info");
        return;
    }
    if (!alamat) {
        showNotification("Mohon isi alamat lengkap", "info");
        document.getElementById("alamat_lengkap")?.focus();
        return;
    }

    if (shippingModal) shippingModal.classList.remove("open");
    showPaymentModal(nama, hp, alamat);
}

function showPaymentModal(nama, hp, alamat) {
    let totalProduk = calculateTotalProductPrice();
    let totalPPN = totalProduk * PPN_RATE;
    let totalAkhir = totalProduk + totalPPN + ongkosKirim;
    const area = ongkirArea?.textContent || "Indonesia";

    // Update summary
    const summaryProduk = document.getElementById("summary-total-produk");
    const summaryPPN = document.getElementById("summary-ppn");
    const summaryOngkir = document.getElementById("summary-ongkir-value");
    const summaryArea = document.getElementById("summary-ongkir-area");
    const summaryTotal = document.getElementById("summary-total-bayar");

    if (summaryProduk) summaryProduk.textContent = formatRupiah(totalProduk);
    if (summaryPPN) summaryPPN.textContent = formatRupiah(totalPPN);
    if (summaryOngkir) summaryOngkir.textContent = formatRupiah(ongkosKirim);
    if (summaryArea) summaryArea.textContent = area;
    if (summaryTotal) summaryTotal.textContent = formatRupiah(totalAkhir);

    // Generate WhatsApp link
    const itemsList = keranjangBelanja.map(i => `• ${i.nama} (${i.jumlah}x) @ ${formatRupiah(i.harga)}`).join("\n");
    const message = `*KONFIRMASI PESANAN - TOKO TAS ADRIAN*

*Data Pelanggan:*
Nama: ${nama}
HP: ${hp}
Alamat: ${alamat}
Wilayah: ${area}

*Detail Pesanan:*
${itemsList}

*Rincian Pembayaran:*
Subtotal: ${formatRupiah(totalProduk)}
PPN (11%): ${formatRupiah(totalPPN)}
Ongkir: ${formatRupiah(ongkosKirim)}
───────────────
*TOTAL BAYAR: ${formatRupiah(totalAkhir)}*

Mohon diproses. Terima kasih! 🙏`;

    const waLink = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    const waBtn = document.getElementById("konfirmasi-wa-btn");
    if (waBtn) waBtn.href = waLink;

    if (paymentModal) paymentModal.classList.add("open");
}

// =============================================
// SEARCH & NAVIGATION
// =============================================

function handleSearch() {
    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();
    const allProducts = document.querySelectorAll(".product-card");
    let foundCount = 0;

    if (query === "") {
        // Reset - show all products
        allProducts.forEach(card => {
            card.style.display = "";
        });
        return;
    }

    // Show all sections first to search everywhere
    document.querySelectorAll(".product-section").forEach(sec => {
        sec.classList.add("active-section");
    });

    allProducts.forEach(card => {
        const title = card.querySelector("h3")?.textContent?.toLowerCase() || "";
        if (title.includes(query)) {
            card.style.display = "";
            foundCount++;
        } else {
            card.style.display = "none";
        }
    });

    // Show notification for search results
    if (query !== "") {
        showNotification(`Ditemukan ${foundCount} produk untuk "${query}"`, "info");
    }
}

function navigateToSection(targetId) {
    // Hide all sections
    document.querySelectorAll(".main-content section").forEach(sec => {
        sec.classList.remove("active-section");
    });

    // Show target section
    const target = document.getElementById(targetId);
    if (target) {
        target.classList.add("active-section");

        // Reset search and show all products
        if (searchInput) searchInput.value = "";
        document.querySelectorAll(".product-card").forEach(c => {
            c.style.display = "";
        });

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// =============================================
// FLASH SALE COUNTDOWN TIMER
// =============================================

function startFlashSaleTimer() {
    const timerElement = document.getElementById('timer');
    if (!timerElement) return;

    let hours = 2;
    let minutes = 45;
    let seconds = 30;

    function updateTimer() {
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
        }
        if (minutes < 0) {
            minutes = 59;
            hours--;
        }
        if (hours < 0) {
            hours = 23;
            minutes = 59;
            seconds = 59;
        }

        const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        timerElement.textContent = formattedTime;
    }

    // Update immediately
    updateTimer();

    // Then update every second
    setInterval(updateTimer, 1000);
}

// =============================================
// CATEGORY NAVIGATION
// =============================================

function initCategoryLinks() {
    document.querySelectorAll(".category-item").forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            const href = this.getAttribute("href");
            if (href && href.startsWith("#")) {
                const targetId = href.substring(1);
                navigateToSection(targetId);

                // Update nav active state
                document.querySelectorAll(".main-nav a").forEach(a => a.classList.remove("active"));
                const navLink = document.querySelector(`.main-nav a[href="#${targetId}"]`);
                if (navLink) navLink.classList.add("active");
            }
        });
    });
}

// =============================================
// INITIALIZATION
// =============================================

function initializeElements() {
    // Cart elements
    cartSidebar = document.getElementById("cart-sidebar");
    cartItemsContainer = document.getElementById("cart-items");
    cartTotalElement = document.getElementById("cart-total");
    cartCountElement = document.getElementById("cart-count");
    checkoutBtn = document.getElementById("checkout-btn");
    closeCartBtn = document.getElementById("close-cart-btn");

    // Modal elements
    shippingModal = document.getElementById("shipping-modal");
    closeShippingModal = document.getElementById("close-shipping-modal");
    paymentModal = document.getElementById("payment-modal");
    closePaymentModal = document.getElementById("close-payment-modal");
    wilayahPengiriman = document.getElementById("wilayah_pengiriman");
    ongkirInfo = document.getElementById("ongkir-info");
    ongkirValue = document.getElementById("ongkir-value");
    ongkirArea = document.getElementById("ongkir-area");
    processPaymentBtn = document.getElementById("process-payment-btn");

    // Search elements
    searchInput = document.getElementById("search-input");
    searchBtn = document.getElementById("search-btn");
}

function initializeEventListeners() {
    // Cart Icon - Open Sidebar
    const cartIcon = document.querySelector(".cart-icon");
    if (cartIcon) {
        cartIcon.addEventListener("click", (e) => {
            e.preventDefault();
            if (cartSidebar) cartSidebar.classList.add("open");
        });
    }

    // Close Cart Button
    if (closeCartBtn) {
        closeCartBtn.addEventListener("click", () => {
            if (cartSidebar) cartSidebar.classList.remove("open");
        });
    }

    // Add to Cart - Using Event Delegation
    document.body.addEventListener("click", (e) => {
        if (e.target.closest(".add-to-cart")) {
            addToCart(e);
        }
    });

    // Checkout Button
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", initiateCheckout);
    }

    // Shipping Modal Close
    if (closeShippingModal) {
        closeShippingModal.addEventListener("click", () => {
            if (shippingModal) shippingModal.classList.remove("open");
        });
    }

    // Wilayah Change
    if (wilayahPengiriman) {
        wilayahPengiriman.addEventListener("change", updateOngkir);
    }

    // Process Payment Button
    if (processPaymentBtn) {
        processPaymentBtn.addEventListener("click", processPayment);
    }

    // Payment Modal Close
    if (closePaymentModal) {
        closePaymentModal.addEventListener("click", () => {
            if (paymentModal) paymentModal.classList.remove("open");
        });
    }

    // Cancel Payment Button
    const cancelPaymentBtn = document.getElementById("cancel-payment-btn");
    if (cancelPaymentBtn) {
        cancelPaymentBtn.addEventListener("click", () => {
            if (paymentModal) paymentModal.classList.remove("open");
            if (shippingModal) shippingModal.classList.add("open");
        });
    }

    // Navigation Links
    document.querySelectorAll(".main-nav a").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const href = link.getAttribute("href");
            if (href && href.startsWith("#")) {
                const targetId = href.substring(1);
                navigateToSection(targetId);

                // Update active state
                document.querySelectorAll(".main-nav a").forEach(a => a.classList.remove("active"));
                link.classList.add("active");
            }
        });
    });

    // Search Button
    if (searchBtn) {
        searchBtn.addEventListener("click", handleSearch);
    }

    // Search Input - Real-time search
    if (searchInput) {
        searchInput.addEventListener("input", handleSearch);
        searchInput.addEventListener("keyup", (e) => {
            if (e.key === "Enter") {
                handleSearch();
            }
        });
    }

    // Close modals on overlay click
    document.querySelectorAll(".modal-overlay").forEach(modal => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("open");
            }
        });
    });

    // Close cart sidebar on ESC key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (cartSidebar) cartSidebar.classList.remove("open");
            document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("open"));
        }
    });
}

// =============================================
// MAIN INITIALIZATION
// =============================================

document.addEventListener("DOMContentLoaded", () => {
    console.log("🛒 Toko Tas Adrian - Initializing...");

    // Initialize DOM elements
    initializeElements();

    // Initialize Event Listeners
    initializeEventListeners();

    // Initialize Category Links
    initCategoryLinks();

    // Start Flash Sale Timer
    startFlashSaleTimer();

    // Initial Cart Render
    renderCart();

    console.log("✅ Toko Tas Adrian - Ready!");
});
