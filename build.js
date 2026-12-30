// Простой "компилятор": копирует src -> dist и минифицирует CSS/JS
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const DIST = path.join(__dirname, 'dist');

fs.mkdirSync(DIST, { recursive: true });

function minifyCSS(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')   // комментарии
            .replace(/\s+/g, ' ')               // пробелы
            .replace(/\s*([{}:;,>])\s*/g, '$1') // вокруг символов
            .trim();
}

function minifyJS(js) {
  return js.replace(/\/\/.*$/gm, '')            // строчные комментарии
           .replace(/^\s+/gm, '')               // отступы
           .replace(/\n{2,}/g, '\n')
           .trim();
}

for (const file of fs.readdirSync(SRC)) {
  const content = fs.readFileSync(path.join(SRC, file), 'utf8');
  let out = content;
  if (file.endsWith('.css')) out = minifyCSS(content);
  if (file.endsWith('.js'))  out = minifyJS(content);
  fs.writeFileSync(path.join(DIST, file), out);
  console.log(`dist/${file} (${out.length} байт)`);
}
console.log('Сборка завершена.');
