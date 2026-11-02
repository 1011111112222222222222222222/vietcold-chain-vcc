import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const brandingDir = '/Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/public/assets/images/branding';
fs.mkdirSync(brandingDir, { recursive: true });

// 1. Header Logo (for light backgrounds)
const headerLogoSvg = `
<svg width="400" height="96" viewBox="0 0 400 96" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Cold Chain & Leaf Hexagon Icon -->
  <rect x="8" y="16" width="64" height="64" rx="16" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.5" />
  <path d="M40 28V68M20 48H60M26 34L54 62M26 62L54 34" stroke="#EA580C" stroke-width="3" stroke-linecap="round" />
  <circle cx="40" cy="48" r="6" fill="#EA580C" />
  
  <!-- Text: VIETCOLD CHAIN -->
  <text x="88" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#0F172A" letter-spacing="-0.5">VIETCOLD</text>
  <text x="216" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#EA580C" letter-spacing="-0.5">CHAIN</text>
  
  <!-- Subtitle -->
  <text x="90" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="600" fill="#64748B" letter-spacing="2">COLD CHAIN &amp; FREEZE DRYING</text>
</svg>
`;

// 2. Footer Logo (for dark slate backgrounds)
const footerLogoSvg = `
<svg width="400" height="96" viewBox="0 0 400 96" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Cold Chain & Leaf Hexagon Icon -->
  <rect x="8" y="16" width="64" height="64" rx="16" fill="#1E293B" stroke="#EA580C" stroke-width="2.5" />
  <path d="M40 28V68M20 48H60M26 34L54 62M26 62L54 34" stroke="#EA580C" stroke-width="3" stroke-linecap="round" />
  <circle cx="40" cy="48" r="6" fill="#EA580C" />
  
  <!-- Text: VIETCOLD CHAIN -->
  <text x="88" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF" letter-spacing="-0.5">VIETCOLD</text>
  <text x="216" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#EA580C" letter-spacing="-0.5">CHAIN</text>
  
  <!-- Subtitle -->
  <text x="90" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="600" fill="#94A3B8" letter-spacing="2">COLD CHAIN &amp; FREEZE DRYING</text>
</svg>
`;

// 3. Favicon Icon
const faviconSvg = `
<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" rx="14" fill="#0F172A" />
  <path d="M32 14V50M14 32H50M19 19L45 45M19 45L45 19" stroke="#EA580C" stroke-width="4" stroke-linecap="round" />
  <circle cx="32" cy="32" r="6" fill="#EA580C" />
</svg>
`;

async function run() {
  await sharp(Buffer.from(headerLogoSvg))
    .webp({ quality: 90 })
    .toFile(path.join(brandingDir, 'logo_vcc_header.webp'));
  console.log('Created logo_vcc_header.webp');

  await sharp(Buffer.from(footerLogoSvg))
    .webp({ quality: 90 })
    .toFile(path.join(brandingDir, 'logo_vcc_footer.webp'));
  console.log('Created logo_vcc_footer.webp');

  await sharp(Buffer.from(faviconSvg))
    .png()
    .toFile(path.join(brandingDir, 'favicon.ico'));
  console.log('Created favicon.ico');

  // Also copy to public/favicon.ico
  fs.copyFileSync(path.join(brandingDir, 'favicon.ico'), '/Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/public/favicon.ico');
}

run().catch(console.error);
