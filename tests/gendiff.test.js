import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').replace(/\r\n/g, '\n').trim();

test.each([
  ['file1.json', 'file2.json'],
  ['file1.yml', 'file2.yml'],
  ['file1.json', 'file2.yml'],
])('gendiff stylish (%s, %s)', (file1, file2) => {
  const filepath1 = getFixturePath(file1);
  const filepath2 = getFixturePath(file2);
  const expected = readFixture('expected_stylish.txt');

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
  expect(genDiff(filepath1, filepath2, 'stylish')).toEqual(expected);
});
