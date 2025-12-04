const fs = require('fs');
const path = require('path');

console.log('🔨 Starting build process...\n');

// Create dist directory
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
    console.log('✅ Created dist directory');
}

// Files to copy
const filesToCopy = [
    'index.html',
    'styles.css',
    'main.js',
    'scanqris.png',
    'server.js',
    'package.json'
];

// Copy files
filesToCopy.forEach(file => {
    const src = path.join(__dirname, file);
    const dest = path.join(distDir, file);

    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        console.log(`✅ Copied: ${file}`);
    } else {
        console.log(`⚠️  Skipped (not found): ${file}`);
    }
});

// Copy produk folder
const produkSrc = path.join(__dirname, 'produk');
const produkDest = path.join(distDir, 'produk');

if (fs.existsSync(produkSrc)) {
    if (!fs.existsSync(produkDest)) {
        fs.mkdirSync(produkDest);
    }

    const files = fs.readdirSync(produkSrc);
    files.forEach(file => {
        fs.copyFileSync(
            path.join(produkSrc, file),
            path.join(produkDest, file)
        );
    });
    console.log(`✅ Copied: produk folder (${files.length} files)`);
}

// Create README for dist
const readme = `# Toko Tas Adrian - Production Build

## To Run:
1. Install dependencies: npm install
2. Start server: npm start

## Files:
- All static files (HTML, CSS, JS, Images)
- Express.js server (server.js)

Built on: ${new Date().toLocaleString('id-ID')}
`;

fs.writeFileSync(path.join(distDir, 'README.md'), readme);

console.log('\n🎉 Build completed successfully!');
console.log(`📦 Production files are in: ${distDir}`);
