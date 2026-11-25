const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const lines = content.split('\n');
console.log('Total lines in src/app/page.tsx:', lines.length);

lines.forEach((l, i) => {
  if (l.includes('<section') || (l.trim().startsWith('{/*') && l.trim().endsWith('*/}'))) {
    console.log(`Line ${i + 1}: ${l.trim()}`);
  }
});
