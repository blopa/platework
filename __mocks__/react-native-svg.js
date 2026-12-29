const React = require('react');
const host =
  (tag) =>
  ({ children, ...props }) =>
    React.createElement(tag, props, children);

module.exports = {
  __esModule: true,
  default: host('svg'),
  Defs: host('defs'),
  G: host('g'),
  LinearGradient: host('linearGradient'),
  Path: host('path'),
  Pattern: host('pattern'),
  Rect: host('rect'),
  Circle: host('circle'),
  Stop: host('stop'),
  Svg: host('svg'),
};
