// generate-assets.js - Script to generate placeholder assets
const fs = require('fs');
const path = require('path');

// Simple 1x1 pixel PNG in base64 (transparent)
const transparentPNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

// Create a simple colored square PNG (icon/splash)
function createColoredPNG(color, width, height) {
  // For simplicity, we'll use the same transparent PNG
  // In a real app, you'd use a proper image generation library
  return Buffer.from(transparentPNG, 'base64');
}

// Create assets directory if it doesn't exist
const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Generate placeholder images
const images = [
  { name: 'icon.png', width: 1024, height: 1024 },
  { name: 'splash.png', width: 1284, height: 2778 },
  { name: 'adaptive-icon.png', width: 1024, height: 1024 },
  { name: 'favicon.png', width: 48, height: 48 }
];

images.forEach(img => {
  const buffer = createColoredPNG('#FECACA', img.width, img.height);
  const filePath = path.join(assetsDir, img.name);
  fs.writeFileSync(filePath, buffer);
  console.log(`Created ${img.name}`);
});

console.log('All placeholder assets created successfully!');
