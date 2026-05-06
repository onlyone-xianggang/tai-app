"use strict";
const deepClone = (obj, map = /* @__PURE__ */ new WeakMap()) => {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  if (map.has(obj)) {
    return map.get(obj);
  }
  obj.constructor;
  if (obj instanceof Date) {
    const cloned = new Date(obj);
    map.set(obj, cloned);
    return cloned;
  }
  if (obj instanceof RegExp) {
    const cloned = new RegExp(obj);
    map.set(obj, cloned);
    return cloned;
  }
  if (obj instanceof Map) {
    const cloned = /* @__PURE__ */ new Map();
    map.set(obj, cloned);
    obj.forEach((value, key) => {
      cloned.set(deepClone(key, map), deepClone(value, map));
    });
    return cloned;
  }
  if (obj instanceof Set) {
    const cloned = /* @__PURE__ */ new Set();
    map.set(obj, cloned);
    obj.forEach((value) => {
      cloned.add(deepClone(value, map));
    });
    return cloned;
  }
  if (obj instanceof ArrayBuffer) {
    const cloned = obj.slice(0);
    map.set(obj, cloned);
    return cloned;
  }
  if (ArrayBuffer.isView(obj)) {
    const cloned = new obj.constructor(obj);
    map.set(obj, cloned);
    return cloned;
  }
  if (Array.isArray(obj)) {
    const cloned = [];
    map.set(obj, cloned);
    for (let i = 0; i < obj.length; i++) {
      cloned[i] = deepClone(obj[i], map);
    }
    return cloned;
  }
  if (obj instanceof Object) {
    const cloned = Object.create(Object.getPrototypeOf(obj));
    map.set(obj, cloned);
    const keys = Reflect.ownKeys(obj);
    for (const key of keys) {
      if (!obj.propertyIsEnumerable(key))
        continue;
      cloned[key] = deepClone(obj[key], map);
    }
    return cloned;
  }
  return obj;
};
const UTL = {
  deepClone
};
exports.UTL = UTL;
