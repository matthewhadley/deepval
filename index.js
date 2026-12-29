'use strict';

var deepval = function (obj, path, value, remove) {
  if (!obj) {
    return undefined;
  }
  if (!Array.isArray(path)) {
    path = path.split('.');
  }

  var pl = path.length - 1;
  for (var i = 0; i < pl; i++) {
    if (value !== undefined && (obj[path[i]] === undefined || obj[path[i]] === null)) {
      obj[path[i]] = {};
    } else if (!Object.prototype.hasOwnProperty.call(obj, path[i]) || (obj[path[i]] === undefined || obj[path[i]] === null)) {
      return undefined;
    }
    obj = obj[path[i]];
  }

  if (remove) {
    // delete would leave a hole in an array, and splice treats a key that isn't an index as 0
    if (Array.isArray(obj) && /^\d+$/.test(path[pl])) {
      obj.splice(path[pl], 1);
    } else {
      delete obj[path[pl]];
    }
    return;
  }

  if (value !== undefined) {
    obj[path[pl]] = value;
  }
  return obj[path[pl]];
};

module.exports = deepval;

module.exports.get = function (obj, path) {
  return deepval(obj, path);
};

module.exports.set = function (obj, path, value) {
  return deepval(obj, path, value);
};

module.exports.del = function (obj, path) {
  return deepval(obj, path, null, true);
};

module.exports.dotpath = function () {
  return Array.prototype.slice.call(arguments).join('.');
};
