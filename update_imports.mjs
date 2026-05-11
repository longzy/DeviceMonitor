import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src/features');
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  if (content.includes('../types')) {
    content = content.replace(/\.\.\/types/g, '../../types');
    changed = true;
  }
  if (content.includes('../lib')) {
    content = content.replace(/\.\.\/lib/g, '../../lib');
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(file, content);
  }
}
console.log('done');
