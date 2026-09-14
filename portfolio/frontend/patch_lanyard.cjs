const fs = require('fs');
let file = 'src/components/Lanyard/Lanyard.tsx';
let content = fs.readFileSync(file, 'utf8');

// Update rope lengths to make the ribbon shorter
content = content.replace(/useRopeJoint\(fixed, j1, \[\[0, 0, 0\], \[0, 0, 0\], 1\]\);/, 'useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.5]);');
content = content.replace(/useRopeJoint\(j1, j2, \[\[0, 0, 0\], \[0, 0, 0\], 1\]\);/, 'useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.5]);');
content = content.replace(/useRopeJoint\(j2, j3, \[\[0, 0, 0\], \[0, 0, 0\], 1\]\);/, 'useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.5]);');

// Update spherical joint to keep clip positioned correctly (from 1.5 to 2.0)
content = content.replace(/useSphericalJoint\(j3, card, \[\n\s*\[0, 0, 0\],\n\s*\[0, 1\.5, 0\]\n\s*\]\);/, 'useSphericalJoint(j3, card, [\n    [0, 0, 0],\n    [0, 2.0, 0]\n  ]);');

// Update CuboidCollider
content = content.replace(/<CuboidCollider args=\{\[0\.8, 1\.125, 0\.01\]\} \/>/, '<CuboidCollider args={[1.07, 1.5, 0.01]} />');

// Update group scale and position
content = content.replace(/scale=\{2\.25\}/, 'scale={3.0}');
content = content.replace(/position=\{\[0, -1\.2, -0\.05\]\}/, 'position={[0, -1.6, -0.05]}');

fs.writeFileSync(file, content);
