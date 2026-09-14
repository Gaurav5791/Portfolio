const fs = require('fs');

let file = 'src/components/Header/Header.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  `  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };`,
  `  const toggleTheme = () => {
    const next = !isDark;
    
    // Trigger the overlay animation
    window.dispatchEvent(new CustomEvent('theme-transition-start', { detail: { nextIsDark: next } }));
    
    // Wait for the overlay to fully fade in (400ms) before swapping classes
    setTimeout(() => {
      setIsDark(next);
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // Tell overlay to begin fading out
      window.dispatchEvent(new Event('theme-transition-end'));
    }, 400);
  };`
);

fs.writeFileSync(file, content);
