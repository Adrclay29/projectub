const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk serving static files
app.use(express.static(path.join(__dirname)));

// Middleware untuk parsing JSON dan URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// PUBLIC ROUTES
// ==========================================

// Route untuk halaman utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint untuk produk (public)
app.get('/api/products', (req, res) => {
    const products = [
        { id: 'Tas Flash Sale 1', name: 'Tas Selempang Edisi Terbatas', price: 450000, category: 'flash', rating: 4.8, sold: '150+' },
        { id: 'Tas Flash Sale 2', name: 'Ransel Premium Kulit', price: 580000, category: 'flash', rating: 4.9, sold: '200+' },
        { id: 'Tas pria 1', name: 'Tas Pria Model 1', price: 250000, category: 'pria', rating: 4.7, sold: '300+' },
        { id: 'Tas pria 2', name: 'Tas Pria Model 2', price: 275000, category: 'pria', rating: 4.5, sold: '90+' },
        { id: 'Tas pria 3', name: 'Tas Ransel Laptop Anti Air', price: 240000, category: 'pria', rating: 4.9, sold: '500+' },
        { id: 'Tas pria 4', name: 'Tas Waist Bag Multifungsi', price: 75000, category: 'pria', rating: 4.8, sold: '2rb+' },
        { id: 'Tas pria 5', name: 'Tas Slempang Pria Bodypack', price: 165000, category: 'pria', rating: 4.6, sold: '320+' },
        { id: 'Tas wanita 1', name: 'Tas Handbag Wanita Elegant', price: 210000, category: 'wanita', rating: 4.9, sold: '680+' },
        { id: 'Tas wanita 2', name: 'Tas Wanita Model 2', price: 380000, category: 'wanita', rating: 4.8, sold: '180+' },
        { id: 'Tas wanita 3', name: 'Tas Tote Bag Canvas Premium', price: 89000, category: 'wanita', rating: 4.7, sold: '1rb+' },
        { id: 'Tas wanita 4', name: 'Tas Selempang Kulit Sling Bag', price: 129000, category: 'wanita', rating: 4.8, sold: '750+' },
        { id: 'Tas wanita 5', name: 'Tas Ransel Mini Korean Style', price: 118000, category: 'wanita', rating: 4.9, sold: '890+' }
    ];
    res.json(products);
});

// API endpoint untuk order (POST)
app.post('/api/order', (req, res) => {
    const orderData = req.body;
    console.log('📦 Pesanan Diterima:', orderData);

    // Di sini Anda bisa menyimpan ke database
    res.json({
        success: true,
        message: 'Pesanan berhasil diterima',
        orderId: 'ORD-' + Date.now(),
        data: orderData
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).send('Halaman tidak ditemukan');
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server Toko Tas Adrian berjalan di http://localhost:${PORT}`);
    console.log(`📱 Tekan Ctrl+C untuk menghentikan server`);
});
