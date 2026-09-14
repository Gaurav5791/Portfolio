const fs = require('fs');
let file = 'src/components/Cubes.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  /el\.addEventListener\('pointermove', onPointerMove as any\);/g,
  "window.addEventListener('pointermove', onPointerMove as any);"
);
content = content.replace(
  /el\.addEventListener\('pointerleave', resetAll as any\);/g,
  "window.addEventListener('pointerleave', resetAll as any);"
);
content = content.replace(
  /el\.addEventListener\('click', onClick as any\);/g,
  "window.addEventListener('click', onClick as any);"
);
content = content.replace(
  /el\.addEventListener\('touchmove', onTouchMove as any, \{ passive: false \}\);/g,
  "window.addEventListener('touchmove', onTouchMove as any, { passive: false });"
);
content = content.replace(
  /el\.addEventListener\('touchstart', onTouchStart as any, \{ passive: true \}\);/g,
  "window.addEventListener('touchstart', onTouchStart as any, { passive: true });"
);
content = content.replace(
  /el\.addEventListener\('touchend', onTouchEnd as any, \{ passive: true \}\);/g,
  "window.addEventListener('touchend', onTouchEnd as any, { passive: true });"
);

// removes
content = content.replace(
  /el\.removeEventListener\('pointermove', onPointerMove as any\);/g,
  "window.removeEventListener('pointermove', onPointerMove as any);"
);
content = content.replace(
  /el\.removeEventListener\('pointerleave', resetAll as any\);/g,
  "window.removeEventListener('pointerleave', resetAll as any);"
);
content = content.replace(
  /el\.removeEventListener\('click', onClick as any\);/g,
  "window.removeEventListener('click', onClick as any);"
);
content = content.replace(
  /el\.removeEventListener\('touchmove', onTouchMove as any\);/g,
  "window.removeEventListener('touchmove', onTouchMove as any);"
);
content = content.replace(
  /el\.removeEventListener\('touchstart', onTouchStart as any\);/g,
  "window.removeEventListener('touchstart', onTouchStart as any);"
);
content = content.replace(
  /el\.removeEventListener\('touchend', onTouchEnd as any\);/g,
  "window.removeEventListener('touchend', onTouchEnd as any);"
);

fs.writeFileSync(file, content);
