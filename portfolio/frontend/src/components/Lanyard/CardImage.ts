import { RESUME_DATA } from "../../lib/data";

export const generateCardImage = () => {
  // Extract initial for avatar
  const initial = RESUME_DATA.name.charAt(0).toUpperCase();
  
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9333ea" />
      <stop offset="100%" stop-color="#4f46e5" />
    </linearGradient>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#22d3ee" />
      <stop offset="100%" stop-color="#a855f7" />
    </linearGradient>
    <pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.2)" />
    </pattern>
  </defs>
  
  <rect width="400" height="600" rx="24" fill="#ffffff" />
  
  <rect width="400" height="240" rx="24" fill="url(#bgGrad)" />
  <rect width="400" height="240" fill="url(#dots)" />
  <rect y="220" width="400" height="20" fill="url(#bgGrad)" />
  <rect y="220" width="400" height="20" fill="url(#dots)" />
  
  <circle cx="200" cy="140" r="76" fill="none" stroke="url(#ringGrad)" stroke-width="6" />
  <circle cx="200" cy="140" r="70" fill="#ffffff" />
  <text x="200" y="165" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="70" font-weight="900" fill="#9ca3af" text-anchor="middle">${initial}</text>
  
  <circle cx="254" cy="194" r="12" fill="#10b981" stroke="#ffffff" stroke-width="4" />
  
  <text x="200" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="900" fill="#000000" text-anchor="middle" letter-spacing="-0.5">${RESUME_DATA.name}</text>
  
  <rect x="30" y="320" width="340" height="36" rx="18" fill="#eff6ff" stroke="#c7d2fe" stroke-width="1.5" />
  <text x="200" y="343" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#4f46e5" text-anchor="middle">${RESUME_DATA.title.replace(/&/g, '&amp;')}</text>
  
  <line x1="40" y1="385" x2="360" y2="385" stroke="#f3f4f6" stroke-width="1.5" />
  
  <rect x="35" y="405" width="330" height="110" rx="16" fill="#f9fafb" stroke="#f3f4f6" stroke-width="1.5" />
  
  <text x="55" y="435" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800" fill="#6b7280" letter-spacing="1.5">SPECIALTY</text>
  <text x="55" y="455" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="800" fill="#000000">AI &amp; Full-Stack</text>
  
  <text x="205" y="435" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800" fill="#6b7280" letter-spacing="1.5">LOCATION</text>
  <text x="205" y="455" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#000000">${RESUME_DATA.location}</text>
  
  <text x="55" y="485" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800" fill="#6b7280" letter-spacing="1.5">EXPERIENCE</text>
  <text x="55" y="505" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="800" fill="#000000">Undergrad</text>
  
  <text x="205" y="485" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800" fill="#6b7280" letter-spacing="1.5">STATUS</text>
  <circle cx="212" cy="500" r="4" fill="#10b981" />
  <text x="222" y="505" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="800" fill="#10b981">Active</text>
  
  <!-- Barcode -->
  <rect x="35" y="535" width="330" height="40" rx="8" fill="#f3f4f6" />
  <path d="M55 545v20m5-20v20m10-20v20m5-20v20m5-20v20m10-20v20m5-20v20m15-20v20m5-20v20m10-20v20m5-20v20m10-20v20m15-20v20m5-20v20m5-20v20m10-20v20m5-20v20m10-20v20m15-20v20m5-20v20m10-20v20m10-20v20m5-20v20" stroke="#9ca3af" stroke-width="2" stroke-linecap="round"/>
  <path d="M260 545v20m5-20v20m10-20v20m5-20v20m5-20v20m10-20v20m5-20v20m15-20v20m5-20v20m10-20v20m5-20v20" stroke="#9ca3af" stroke-width="3" stroke-linecap="round"/>
</svg>
  `;
  
  if (typeof window !== 'undefined' && window.btoa) {
    // encodeURIComponent is needed if title/name has unescaped chars, but we replace & with &amp; above for SVG safety
    // For general unicode characters in base64, we need a safe encoding
    return `data:image/svg+xml;base64,${window.btoa(unescape(encodeURIComponent(svg)))}`;
  }
  return '';
};

export const generateCardBackImage = () => {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
  <defs>
    <linearGradient id="bgGradBack" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f46e5" />
      <stop offset="100%" stop-color="#9333ea" />
    </linearGradient>
    <pattern id="dotsBack" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.1)" />
    </pattern>
  </defs>
  
  <rect width="400" height="600" rx="24" fill="#ffffff" />
  
  <!-- Header -->
  <rect width="400" height="120" rx="24" fill="url(#bgGradBack)" />
  <rect width="400" height="120" fill="url(#dotsBack)" />
  <rect y="100" width="400" height="20" fill="url(#bgGradBack)" />
  <rect y="100" width="400" height="20" fill="url(#dotsBack)" />
  
  <text x="200" y="70" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="2">ACADEMIC INFO</text>

  <!-- Content Boxes -->
  <!-- Education -->
  <rect x="30" y="150" width="340" height="100" rx="16" fill="#f9fafb" stroke="#e5e7eb" stroke-width="2" />
  <text x="50" y="185" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" fill="#6b7280" letter-spacing="1.5">INSTITUTION</text>
  <text x="50" y="210" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#111827">CGC University Mohali</text>
  <text x="50" y="235" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#4f46e5">B.tech in Artificial Intelligence &amp; Data Science</text>
  
  <!-- Contact Info -->
  <rect x="30" y="270" width="340" height="140" rx="16" fill="#f9fafb" stroke="#e5e7eb" stroke-width="2" />
  
  <text x="50" y="305" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" fill="#6b7280" letter-spacing="1.5">PHONE</text>
  <text x="50" y="325" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#111827">${RESUME_DATA.phone.replace(/&/g, '&amp;')}</text>
  
  <text x="50" y="365" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" fill="#6b7280" letter-spacing="1.5">EMAIL</text>
  <text x="50" y="385" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#111827">${RESUME_DATA.email.replace(/&/g, '&amp;')}</text>

  <!-- Location/Other -->
  <rect x="30" y="430" width="340" height="80" rx="16" fill="#f9fafb" stroke="#e5e7eb" stroke-width="2" />
  <text x="50" y="465" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" fill="#6b7280" letter-spacing="1.5">LOCATION</text>
  <text x="50" y="485" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#111827">${RESUME_DATA.location.replace(/&/g, '&amp;')}</text>

  <!-- Barcode Bottom -->
  <rect x="30" y="535" width="340" height="40" rx="8" fill="#f3f4f6" />
  <path d="M50 545v20m5-20v20m10-20v20m5-20v20m5-20v20m10-20v20m5-20v20m15-20v20m5-20v20m10-20v20m5-20v20m10-20v20m15-20v20m5-20v20m5-20v20m10-20v20m5-20v20m10-20v20m15-20v20m5-20v20m10-20v20m10-20v20m5-20v20" stroke="#9ca3af" stroke-width="2" stroke-linecap="round"/>
  <path d="M255 545v20m5-20v20m10-20v20m5-20v20m5-20v20m10-20v20m5-20v20m15-20v20m5-20v20m10-20v20m5-20v20" stroke="#9ca3af" stroke-width="3" stroke-linecap="round"/>

</svg>
  `;
  
  if (typeof window !== 'undefined' && window.btoa) {
    return `data:image/svg+xml;base64,${window.btoa(unescape(encodeURIComponent(svg)))}`;
  }
  return '';
};
