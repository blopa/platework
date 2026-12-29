const React = require('react');
const host =
  (tag) =>
  ({ children, ...props }) =>
    React.createElement(tag, props, children);

module.exports = {
  __esModule: true,
  default: host('svg'),
  Defs: host('defs'),
  Ellipse: host('ellipse'),
  G: host('g'),
  LinearGradient: host('linearGradient'),
  Line: host('line'),
  Path: host('path'),
  Pattern: host('pattern'),
  Polygon: host('polygon'),
  Polyline: host('polyline'),
  Rect: host('rect'),
  Circle: host('circle'),
  Stop: host('stop'),
  Svg: host('svg'),
};
