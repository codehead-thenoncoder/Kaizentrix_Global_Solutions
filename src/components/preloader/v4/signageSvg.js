/**
 * @file 3D Reception Vector Wing Signage Generator
 * @module src/components/preloader/v4/signageSvg
 * @description Rasterizes 2048x2048 vector wing signage panels onto left HTD and right Company Profile walls.
 */

// Crisp 2048x2048 SVG-rasterized vector signage textures for the left Student & right Business 3D wings.
import * as THREE from "three";

const LEFT_ITEMS = [
  { label: "Industry Internships", icon: "cap" },
  { label: "Corporate Training Programs", icon: "people" },
  { label: "Hands-on Industry Projects", icon: "layers" },
  { label: "Talent Development & Readiness", icon: "badge", lines: ["Talent Development &", "Readiness"] },
];

const RIGHT_ITEMS = [
  { label: "Product Development", icon: "code" },
  { label: "IT & Digital Services", icon: "desktop" },
  { label: "Cloud & Infrastructure", icon: "cloud" },
  { label: "Managed & Professional Services", icon: "people", lines: ["Managed &", "Professional Services"] },
];

function iconSvg(kind, cx, cy) {
  switch (kind) {
    case "cap":
      return `<g transform="translate(${cx},${cy})" fill="#fff">
        <polygon points="0,-24 38,-6 0,12 -38,-6"/>
        <path d="M-20,4 L-20,20 C-20,28 20,28 20,20 L20,4 L0,14 Z"/>
        <rect x="30" y="-4" width="5" height="26" rx="2"/>
      </g>`;
    case "people":
      return `<g transform="translate(${cx},${cy})" fill="#fff">
        <circle cx="-26" cy="-12" r="9"/><path d="M-40,22 C-40,8 -12,8 -12,22 Z"/>
        <circle cx="26" cy="-12" r="9"/><path d="M12,22 C12,8 40,8 40,22 Z"/>
        <circle cx="0" cy="-18" r="12"/><path d="M-20,24 C-20,6 20,6 20,24 Z"/>
      </g>`;
    case "layers":
      return `<g transform="translate(${cx},${cy})" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round">
        <polygon points="0,-26 32,-10 0,6 -32,-10" fill="#fff"/>
        <polyline points="-32,4 0,20 32,4"/>
        <polyline points="-32,18 0,34 32,18"/>
      </g>`;
    case "badge":
      return `<g transform="translate(${cx},${cy})" fill="none" stroke="#fff" stroke-width="6">
        <circle cx="0" cy="-8" r="20"/>
        <circle cx="0" cy="-8" r="9" fill="#fff" stroke="none"/>
        <polygon points="-12,10 -18,34 -3,24" fill="#fff" stroke="none"/>
        <polygon points="12,10 18,34 3,24" fill="#fff" stroke="none"/>
      </g>`;
    case "code":
      return `<g transform="translate(${cx},${cy})">
        <rect x="-32" y="-22" width="64" height="38" rx="6" fill="none" stroke="#fff" stroke-width="6"/>
        <line x1="-40" y1="24" x2="40" y2="24" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
        <text x="0" y="3" text-anchor="middle" fill="#fff" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="24">&lt;/&gt;</text>
      </g>`;
    case "desktop":
      return `<g transform="translate(${cx},${cy})" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round">
        <rect x="-32" y="-24" width="64" height="38" rx="6"/>
        <line x1="0" y1="14" x2="0" y2="26"/>
        <line x1="-18" y1="28" x2="18" y2="28"/>
      </g>`;
    case "cloud":
      return `<g transform="translate(${cx},${cy})" fill="#fff">
        <path d="M-24,22 H26 A16,16 0 0 0 28,-10 A24,24 0 0 0 -18,-14 A18,18 0 0 0 -24,22 Z"/>
        <polygon points="0,-4 -10,10 10,10" fill="#1560BB"/>
        <rect x="-3.5" y="9" width="7" height="10" fill="#1560BB"/>
      </g>`;
    default:
      return "";
  }
}

function buildWingSvg(isLeft) {
  const accent = isLeft ? "#92C447" : "#1560BB";
  const accentDeep = isLeft ? "#5E8B22" : "#0D4796";
  const accentSoft = isLeft ? "#AED472" : "#4A98EE";
  const border = isLeft ? "#72A32F" : "#3482DC";
  const wash = isLeft ? "rgba(146,196,71,0.14)" : "rgba(21,96,187,0.14)";
  const items = isLeft ? LEFT_ITEMS : RIGHT_ITEMS;

  const headerIcon = isLeft
    ? `<g transform="translate(360,245) scale(1.65)" fill="${accentDeep}">
        <circle cx="-26" cy="-12" r="9"/><path d="M-40,22 C-40,8 -12,8 -12,22 Z"/>
        <circle cx="26" cy="-12" r="9"/><path d="M12,22 C12,8 40,8 40,22 Z"/>
        <circle cx="0" cy="-18" r="12"/><path d="M-20,24 C-20,6 20,6 20,24 Z"/>
      </g>`
    : `<g transform="translate(1688,245) scale(1.65)">
        <rect x="-34" y="-24" width="68" height="40" rx="6" fill="none" stroke="${accentDeep}" stroke-width="5.5"/>
        <line x1="-42" y1="24" x2="42" y2="24" stroke="${accentDeep}" stroke-width="6.5" stroke-linecap="round"/>
        <text x="0" y="3" text-anchor="middle" fill="${accentDeep}" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="24">&lt;/&gt;</text>
      </g>`;

  const titleX = isLeft ? 132 : 1916;
  const anchor = isLeft ? "start" : "end";
  const t1 = isLeft ? "Talent &amp;" : "Digital &amp;";
  const t2 = isLeft ? "Capability Solutions" : "Technology Solutions";
  const bar = isLeft
    ? `<path d="M132,728 Q680,700 1220,728 Z" fill="${accent}"/>`
    : `<path d="M828,728 Q1376,700 1916,728 Z" fill="${accent}"/>`;

  const cards = items
    .map((item, idx) => {
      const y = 804 + idx * 294;
      const cy = y + 124;
      const textXml = item.lines
        ? `<text x="348" y="${cy - 18}" fill="#091730" font-family="Inter, Segoe UI, system-ui, sans-serif" font-weight="700" font-size="72" letter-spacing="-0.5">${item.lines[0].replace("&", "&amp;")}</text>
           <text x="348" y="${cy + 62}" fill="#091730" font-family="Inter, Segoe UI, system-ui, sans-serif" font-weight="700" font-size="72" letter-spacing="-0.5">${item.lines[1]}</text>`
        : `<text x="348" y="${cy + 26}" fill="#091730" font-family="Inter, Segoe UI, system-ui, sans-serif" font-weight="700" font-size="80" letter-spacing="-0.5">${item.label.replace("&", "&amp;")}</text>`;
      return `
        <rect x="96" y="${y + 12}" width="1856" height="248" rx="124" fill="rgba(12,24,48,0.08)"/>
        <rect x="96" y="${y}" width="1856" height="248" rx="124" fill="#FFFFFF" stroke="${border}" stroke-width="7"/>
        <circle cx="222" cy="${cy}" r="80" fill="${accentSoft}"/>
        <circle cx="222" cy="${cy}" r="72" fill="${accentDeep}"/>
        ${iconSvg(item.icon, 222, cy)}
        ${textXml}
      `;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 2048 2048">
    <defs>
      <radialGradient id="w" cx="${isLeft ? "0%" : "100%"}" cy="45%" r="65%">
        <stop offset="0%" stop-color="${wash}"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </radialGradient>
    </defs>
    <rect width="2048" height="2048" fill="#FAFBFD"/>
    <rect width="2048" height="2048" fill="url(#w)"/>
    ${headerIcon}
    <text x="${titleX}" y="510" text-anchor="${anchor}" fill="#091730" font-family="Inter, Segoe UI, system-ui, sans-serif" font-weight="800" font-size="112" letter-spacing="-1">${t1}</text>
    <text x="${titleX}" y="644" text-anchor="${anchor}" fill="#091730" font-family="Inter, Segoe UI, system-ui, sans-serif" font-weight="800" font-size="108" letter-spacing="-1">${t2}</text>
    ${bar}
    ${cards}
  </svg>`;
}

export function createWingVectorTexture(side, renderer, refTexture) {
  const svg = buildWingSvg(side === "left");
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 2048;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FAFBFD";
  ctx.fillRect(0, 0, 2048, 2048);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = refTexture ? refTexture.flipY : false;
  tex.wrapS = refTexture ? refTexture.wrapS : THREE.ClampToEdgeWrapping;
  tex.wrapT = refTexture ? refTexture.wrapT : THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;

  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, 2048, 2048);
    ctx.drawImage(img, 0, 0, 2048, 2048);
    tex.needsUpdate = true;
    URL.revokeObjectURL(url);
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;

  return tex;
}
