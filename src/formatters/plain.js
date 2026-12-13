import _ from 'lodash';

const formatValue = (value) => {
  if (_.isObject(value) && value !== null) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return `${value}`;
};

const formatPlain = (tree) => {
  const iter = (nodes, ancestry) => {
    const lines = nodes.flatMap((node) => {
      const propertyPath = [...ancestry, node.key].join('.');

      switch (node.type) {
        case 'nested':
          return iter(node.children, [...ancestry, node.key]);
        case 'added':
          return `Property '${propertyPath}' was added with value: ${formatValue(node.value)}`;
        case 'deleted':
          return `Property '${propertyPath}' was removed`;
        case 'changed':
          return `Property '${propertyPath}' was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`;
        case 'unchanged':
          return [];
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return iter(tree, []);
};

export default formatPlain;
