'use strict';

module.exports = [
  ...require('neostandard')({ semi: true }),
  // index.js is published untranspiled, so it stays ES5
  { rules: { 'no-var': 'off' } }
];
