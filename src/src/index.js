import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const getExtension = (filepath) => path.extname(filepath).slice(1);
const readFile = (filepath) => fs.readFileSync(getFullPath(filepath), 'utf-8');

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = parse(readFile(filepath1), getExtension(filepath1));
  const data2 = parse(readFile(filepath2), getExtension(filepath2));

  // Временный вывод, чтобы убедиться, что файлы прочитаны и распарсены
  return JSON.stringify({ data1, data2, formatName }, null, 2);
};

export default genDiff;
