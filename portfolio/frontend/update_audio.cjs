const fs = require('fs');

let file = 'src/components/Header/Header.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add new lucide-react imports
content = content.replace(
  'import { Moon, Sun } from "lucide-react";',
  'import { Moon, Sun, Volume2, VolumeX } from "lucide-react";\nimport { useRef } from "react";'
);

// 2. Add audio state and toggle function
const audioStateAndFunction = `  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 0.2; // Keep it subtle and ambient
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };`;

content = content.replace(
  'const toggleTheme = () => {',
  audioStateAndFunction + '\n\n  const toggleTheme = () => {'
);

// 3. Update the button area to include the audio button and the hidden audio element
const newButtons = `      <div className="flex items-center gap-3">
        {/* Hidden Audio Element */}
        <audio 
          ref={audioRef} 
          src="https://cdn.pixabay.com/download/audio/2022/05/16/audio_946b553e12.mp3" 
          loop 
          preload="none" 
        />
        
        {/* Audio Toggle */}
        <button 
          onClick={toggleAudio}
          className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          aria-label="Toggle ambient sound"
        >
          {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>`;

content = content.replace(
  /<button \n\s*onClick=\{toggleTheme\}[\s\S]*?<\/button>/,
  newButtons
);

fs.writeFileSync(file, content);
