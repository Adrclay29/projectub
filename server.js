const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk serving static files
app.use(express.static(path.join(__dirname)));

// Middleware untuk parsing JSON dan URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route untuk halaman utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint untuk produk (contoh sederhana)
app.get('/api/products', (req, res) => {
    const products = [
        { id: 'Tas New 1', name: 'Tas Selempang Edisi Terbatas', price: 450000, category: 'new' },
        { id: 'Tas New 2', name: 'Ransel Premium Kulit', price: 580000, category: 'new' },
        { id: 'Tas pria 1', name: 'Tas Pria Model 1', price: 250000, category: 'pria' },
        { id: 'Tas pria 2', name: 'Tas Pria Model 2', price: 275000, category: 'pria' },
        { id: 'Tas pria 3', name: 'Tas Pria Model 3', price: 220000, category: 'pria' },
        { id: 'Tas pria 5', name: 'Tas Pria Model 5', price: 280000, category: 'pria' },
        { id: 'Tas wanita 1', name: 'Tas Wanita Model 1', price: 350000, category: 'wanita' },
        { id: 'Tas wanita 2', name: 'Tas Wanita Model 2', price: 380000, category: 'wanita' },
        { id: 'Tas wanita 3', name: 'Tas Wanita Model 3', price: 320000, category: 'wanita' },
        { id: 'Tas wanita 4', name: 'Tas Wanita Model 4', price: 400000, category: 'wanita' },
        { id: 'Tas wanita 5', name: 'Tas Wanita Model 5', price: 390000, category: 'wanita' }
    ];
    res.json(products);
});

// API endpoint untuk order (POST)
app.post('/api/order', (req, res) => {
    const orderData = req.body;
    console.log('📦 Pesanan Diterima:', orderData);

    // Di sini Anda bisa menyimpan ke database
    // Untuk sekarang, kita hanya return success response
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
