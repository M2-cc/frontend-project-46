import _ from 'lodash';

const spacesCount = 4;
const getIndent = (depth, leftShift = 2) => ' '.repeat(depth * spacesCount - leftShift);
const getBracketIndent = (depth) => ' '.repeat((depth - 1) * spacesCount);

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return `${value}`;
  }

  const lines = Object.entries(value).map(
    ([key, val]) => `${getIndent(depth + 1, 0)}${key}: ${stringify(val, depth + 1)}`,
  );

  return `{\n${lines.join('\n')}\n${getBracketIndent(depth + 1)}}`;
};

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.map((node) => {
      switch (node.type) {
        case 'nested':
          return `${getIndent(depth)}  ${node.key}: {\n${iter(node.children, depth + 1)}\n${getBracketIndent(depth + 1)}}`;
        case 'added':
          return `${getIndent(depth)}+ ${node.key}: ${stringify(node.value, depth)}`;
        case 'deleted':
          return `${getIndent(depth)}- ${node.key}: ${stringify(node.value, depth)}`;
        case 'unchanged':
          return `${getIndent(depth)}  ${node.key}: ${stringify(node.value, depth)}`;
        case 'changed':
          return [
            `${getIndent(depth)}- ${node.key}: ${stringify(node.oldValue, depth)}`,
            `${getIndent(depth)}+ ${node.key}: ${stringify(node.newValue, depth)}`,
          ].join('\n');
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return `{\n${iter(tree, 1)}\n}`;
};

export default formatStylish;
