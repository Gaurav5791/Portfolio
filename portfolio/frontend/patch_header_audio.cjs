const fs = require('fs');
let file = 'src/components/Header/Header.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(
  'https://cdn.pixabay.com/download/audio/2022/05/16/audio_946b553e12.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
);
fs.writeFileSync(file, content);
