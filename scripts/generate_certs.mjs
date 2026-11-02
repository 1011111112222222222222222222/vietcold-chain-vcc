import sharp from 'sharp';
import path from 'path';

const certsDir = '/Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/public/assets/images/certifications';

const createBadge = (code, title, standard, color) => `
<svg width="320" height="320" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Outer Ring -->
  <circle cx="160" cy="160" r="145" fill="#FFFFFF" stroke="${color}" stroke-width="8" />
  <circle cx="160" cy="160" r="130" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="6 4" />
  
  <!-- Ribbon / Emblem decoration -->
  <circle cx="160" cy="160" r="105" fill="#F8FAFC" />
  
  <!-- Checkmark / Star -->
  <path d="M160 85L166 98L180 100L170 110L172 124L160 117L148 124L150 110L140 100L154 98Z" fill="${color}" />
  
  <!-- Text -->
  <text x="160" y="165" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="900" fill="#0F172A" text-anchor="middle" letter-spacing="1">${code}</text>
  <text x="160" y="195" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="${color}" text-anchor="middle" letter-spacing="2">${title}</text>
  <text x="160" y="222" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#64748B" text-anchor="middle">${standard}</text>
  <text x="160" y="242" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#94A3B8" text-anchor="middle" letter-spacing="3">CERTIFIED FACILITY</text>
</svg>
`;

async function run() {
  const list = [
    { file: 'cert_fda.webp', code: 'FDA', title: 'FOOD FACILITY', standard: 'U.S. REGISTRATION 2026', color: '#0284C7' },
    { file: 'cert_haccp.webp', code: 'HACCP', title: 'FOOD SAFETY', standard: 'CODEX ALIMENTARIUS', color: '#16A34A' },
    { file: 'cert_iso_22000.webp', code: 'ISO 22000', title: 'MANAGEMENT SYSTEM', standard: 'FOOD SAFETY STANDARD', color: '#2563EB' },
    { file: 'cert_halal.webp', code: 'HALAL', title: 'GLOBAL COMPLIANCE', standard: 'JAKIM / GSO COMPLIANT', color: '#D97706' },
  ];

  for (const item of list) {
    const svg = createBadge(item.code, item.title, item.standard, item.color);
    await sharp(Buffer.from(svg))
      .webp({ quality: 90 })
      .toFile(path.join(certsDir, item.file));
    console.log(`Generated ${item.file}`);
  }
}

run().catch(console.error);
