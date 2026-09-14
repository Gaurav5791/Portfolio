const fs = require('fs');
let file = 'src/components/Lanyard/Lanyard.tsx';
let content = fs.readFileSync(file, 'utf8');

// Update positions
content = content.replace(/<RigidBody position=\{\[0\.5, 0, 0\]\} ref=\{j1\}/g, '<RigidBody position={[0.8, 0, 0]} ref={j1}');
content = content.replace(/<RigidBody position=\{\[1, 0, 0\]\} ref=\{j2\}/g, '<RigidBody position={[1.6, 0, 0]} ref={j2}');
content = content.replace(/<RigidBody position=\{\[1\.5, 0, 0\]\} ref=\{j3\}/g, '<RigidBody position={[2.4, 0, 0]} ref={j3}');
content = content.replace(/<RigidBody position=\{\[2, 0, 0\]\} ref=\{card\}/g, '<RigidBody position={[3.2, 0, 0]} ref={card}');

// Update joint lengths
content = content.replace(/useRopeJoint\(fixed, j1, \[\[0, 0, 0\], \[0, 0, 0\], 0\.5\]\);/g, 'useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.8]);');
content = content.replace(/useRopeJoint\(j1, j2, \[\[0, 0, 0\], \[0, 0, 0\], 0\.5\]\);/g, 'useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.8]);');
content = content.replace(/useRopeJoint\(j2, j3, \[\[0, 0, 0\], \[0, 0, 0\], 0\.5\]\);/g, 'useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.8]);');

fs.writeFileSync(file, content);
