import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').replace(/\r\n/g, '\n').trim();

test.each([
  ['file1.json', 'file2.json', 'stylish', 'expected_stylish.txt'],
  ['file1.yml', 'file2.yml', 'stylish', 'expected_stylish.txt'],
  ['file1.json', 'file2.yml', 'stylish', 'expected_stylish.txt'],
  ['file1.json', 'file2.json', 'plain', 'expected_plain.txt'],
  ['file1.yml', 'file2.yml', 'plain', 'expected_plain.txt'],
  ['file1.json', 'file2.json', 'json', 'expected_json.txt'],
  ['file1.yml', 'file2.yml', 'json', 'expected_json.txt'],
])('gendiff (%s, %s, %s)', (file1, file2, formatName, expectedFile) => {
  const filepath1 = getFixturePath(file1);
  const filepath2 = getFixturePath(file2);
  const expected = readFixture(expectedFile);

  expect(genDiff(filepath1, filepath2, formatName)).toEqual(expected);
});

test('gendiff default format', () => {
  const filepath1 = getFixturePath('file1.json');
  const filepath2 = getFixturePath('file2.json');
  const expected = readFixture('expected_stylish.txt');

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
});
