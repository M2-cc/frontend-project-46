import formatStylish from './stylish.js';

const format = (tree, formatName = 'stylish') => {
  switch (formatName) {
    case 'stylish':
      return formatStylish(tree);
    default:
      throw new Error(`Unknown format: '${formatName}'!`);
  }
};

export default format;
