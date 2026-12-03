const fs = require('fs');
const path = require('path');

const milkTeaData = [
    { id: 1, name: "珍珠奶茶", color: "#8B4513", accent: "#2C1810", foam: "#FFEFD5" },
    { id: 2, name: "波霸奶茶", color: "#6B3E26", accent: "#1A0F0A", foam: "#FAF0E6" },
    { id: 3, name: "四季春奶绿", color: "#90EE90", accent: "#228B22", foam: "#F0FFF0" },
    { id: 4, name: "乌龙奶茶", color: "#DAA520", accent: "#B8860B", foam: "#FFFAF0" },
    { id: 5, name: "蜜桃乌龙奶", color: "#FFB6C1", accent: "#FF69B4", foam: "#FFF0F5" },
    { id: 6, name: "抹茶奶茶", color: "#228B22", accent: "#006400", foam: "#F0FFF0" },
    { id: 7, name: "可可奶茶", color: "#4A2C23", accent: "#1C0F0C", foam: "#F5DEB3" },
    { id: 8, name: "芝士红茶奶", color: "#CD853F", accent: "#8B4513", foam: "#FFE4C4" },
    { id: 9, name: "桂花奶绿", color: "#98FB98", accent: "#32CD32", foam: "#FFFFE0" },
    { id: 10, name: "焦糖奶茶", color: "#D2691E", accent: "#8B4513", foam: "#FFE4B5" },
    { id: 11, name: "草莓奶茶", color: "#FF69B4", accent: "#FF1493", foam: "#FFE4E1" },
    { id: 12, name: "芒果奶茶", color: "#FFA500", accent: "#FF8C00", foam: "#FFFACD" },
    { id: 13, name: "厚乳拿铁奶茶", color: "#DEB887", accent: "#8B4513", foam: "#FDF5E6" },
    { id: 14, name: "蜂蜜奶茶", color: "#FFD700", accent: "#DAA520", foam: "#FFF8DC" },
    { id: 15, name: "红豆奶茶", color: "#DC143C", accent: "#8B0000", foam: "#FFE4E1" },
    { id: 16, name: "芋泥奶茶", color: "#D2B48C", accent: "#A0522D", foam: "#FAF0E6" },
    { id: 17, name: "青提绿茶奶", color: "#98FB98", accent: "#00FF00", foam: "#E0FFE0" },
    { id: 18, name: "海盐芝士奶", color: "#F5DEB3", accent: "#CD853F", foam: "#FFFAFA" },
    { id: 19, name: "柠檬四季春", color: "#ADFF2F", accent: "#7FFF00", foam: "#FFFFF0" },
    { id: 20, name: "黑糖鲜奶茶", color: "#1A0F0A", accent: "#0D0603", foam: "#FFEFD5" },
];

const imageDir = './images';

if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir, { recursive: true });
}

function createRealisticMilkTeaSVG(data) {
    const { id, name, color, accent, foam } = data;
    
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="160" height="140" viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
  <!-- 渐变定义 -->
  <defs>
    <linearGradient id="liquidGrad${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${accent};stop-opacity:0.9" />
    </linearGradient>
    <linearGradient id="glassGrad${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:rgba(255,255,255,0.3)" />
      <stop offset="50%" style="stop-color:rgba(255,255,255,0)" />
      <stop offset="100%" style="stop-color:rgba(255,255,255,0.2)" />
    </linearGradient>
    <radialGradient id="foamGrad${id}" cx="50%" cy="30%" r="70%">
      <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:1" />
      <stop offset="100%" style="stop-color:${foam};stop-opacity:0.9" />
    </radialGradient>
    <filter id="shadow${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="3" dy="4" stdDeviation="3" flood-color="rgba(0,0,0,0.3)"/>
    </filter>
  </defs>
  
  <!-- 背景 -->
  <rect width="160" height="140" fill="#FFF5F5" rx="20"/>
  
  <!-- 桌面阴影 -->
  <ellipse cx="80" cy="125" rx="45" ry="8" fill="rgba(0,0,0,0.1)"/>
  
  <!-- 杯子主体 -->
  <g filter="url(#shadow${id})">
    <!-- 杯身 -->
    <path d="M35 45 L35 110 Q35 125 50 125 L110 125 Q125 125 125 110 L125 45 Z" 
          fill="white" stroke="#DDDDDD" stroke-width="1"/>
    
    <!-- 透明玻璃效果 -->
    <path d="M35 45 L35 110 Q35 125 50 125 L110 125 Q125 125 125 110 L125 45 Z" 
          fill="url(#glassGrad${id})"/>
    
    <!-- 液体 -->
    <path d="M38 55 L38 108 Q38 120 50 120 L110 120 Q122 120 122 108 L122 55 Z" 
          fill="url(#liquidGrad${id})"/>
    
    <!-- 液体表面波纹 -->
    <ellipse cx="80" cy="54" rx="35" ry="3" fill="rgba(255,255,255,0.2)"/>
    <ellipse cx="70" cy="56" rx="20" ry="2" fill="rgba(255,255,255,0.15)"/>
    
    <!-- 奶盖/泡沫 -->
    <ellipse cx="80" cy="50" rx="38" ry="8" fill="url(#foamGrad${id})"/>
    <ellipse cx="80" cy="48" rx="34" ry="5" fill="rgba(255,255,255,0.6)"/>
    
    <!-- 泡沫纹理 -->
    <circle cx="55" cy="46" r="4" fill="#FFFFFF" opacity="0.8"/>
    <circle cx="75" cy="44" r="3" fill="#FFFFFF" opacity="0.7"/>
    <circle cx="95" cy="47" r="3.5" fill="#FFFFFF" opacity="0.75"/>
    <circle cx="65" cy="50" r="2.5" fill="#FFFFFF" opacity="0.6"/>
    <circle cx="90" cy="49" r="2" fill="#FFFFFF" opacity="0.65"/>
    
    <!-- 珍珠 -->
    <circle cx="50" cy="95" r="5" fill="${accent}">
      <animate attributeName="cy" values="95;92;95" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="65" cy="100" r="4.5" fill="${accent}">
      <animate attributeName="cy" values="100;97;100" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="80" cy="98" r="5" fill="${accent}">
      <animate attributeName="cy" values="98;95;98" dur="1.8s" repeatCount="indefinite"/>
    </circle>
    <circle cx="95" cy="102" r="4" fill="${accent}">
      <animate attributeName="cy" values="102;99;102" dur="2.1s" repeatCount="indefinite"/>
    </circle>
    <circle cx="58" cy="105" r="4.5" fill="${accent}">
      <animate attributeName="cy" values="105;102;105" dur="2.3s" repeatCount="indefinite"/>
    </circle>
    <circle cx="72" cy="108" r="4" fill="${accent}">
      <animate attributeName="cy" values="108;105;108" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="88" cy="105" r="4.5" fill="${accent}">
      <animate attributeName="cy" values="105;102;105" dur="1.9s" repeatCount="indefinite"/>
    </circle>
    <circle cx="102" cy="100" r="4" fill="${accent}">
      <animate attributeName="cy" values="100;97;100" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    
    <!-- 珍珠高光 -->
    <circle cx="51" cy="93" r="1.5" fill="rgba(255,255,255,0.4)"/>
    <circle cx="66" cy="98" r="1.2" fill="rgba(255,255,255,0.35)"/>
    <circle cx="81" cy="96" r="1.5" fill="rgba(255,255,255,0.4)"/>
    <circle cx="96" cy="100" r="1.2" fill="rgba(255,255,255,0.35)"/>
    
    <!-- 杯口 -->
    <rect x="33" y="42" width="94" height="6" fill="#F8F8F8" stroke="#DDDDDD" stroke-width="1" rx="3"/>
    
    <!-- 吸管 -->
    <path d="M105 15 L105 60" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
    <path d="M105 15 L105 60" stroke="#E0E0E0" stroke-width="6" stroke-linecap="round"/>
    
    <!-- 杯把手 -->
    <path d="M125 55 Q140 55 140 75 Q140 95 125 95" fill="none" stroke="#DDDDDD" stroke-width="6"/>
    
    <!-- 杯身高光 -->
    <path d="M45 50 Q42 80 45 110" stroke="rgba(255,255,255,0.4)" stroke-width="8" stroke-linecap="round"/>
    
    <!-- 标签 -->
    <rect x="55" y="75" width="50" height="20" fill="rgba(255,255,255,0.85)" rx="4" stroke="#EEEEEE" stroke-width="1"/>
    <text x="80" y="88" font-family="Arial, sans-serif" font-size="9" fill="#5B4A3F" text-anchor="middle" font-weight="600">${name}</text>
  </g>
</svg>`;
    
    return svg;
}

milkTeaData.forEach(data => {
    const svg = createRealisticMilkTeaSVG(data);
    const filePath = path.join(imageDir, `${data.id}.svg`);
    fs.writeFileSync(filePath, svg);
    console.log(`Created: ${filePath}`);
});

console.log('All realistic milk tea images generated successfully!');