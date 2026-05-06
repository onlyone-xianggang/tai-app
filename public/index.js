// deep clone
const deepClone = (obj, map = new WeakMap()) => {
  // 基本类型和函数直接返回
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  // 处理循环引用
  if (map.has(obj)) {
    return map.get(obj);
  }
  
  // 处理内置对象类型
  const constructor = obj.constructor;
  
  // Date
  if (obj instanceof Date) {
    const cloned = new Date(obj);
    map.set(obj, cloned);
    return cloned;
  }
  
  // RegExp
  if (obj instanceof RegExp) {
    const cloned = new RegExp(obj);
    map.set(obj, cloned);
    return cloned;
  }
  
  // Map
  if (obj instanceof Map) {
    const cloned = new Map();
    map.set(obj, cloned);
    obj.forEach((value, key) => {
      cloned.set(deepClone(key, map), deepClone(value, map));
    });
    return cloned;
  }
  
  // Set
  if (obj instanceof Set) {
    const cloned = new Set();
    map.set(obj, cloned);
    obj.forEach(value => {
      cloned.add(deepClone(value, map));
    });
    return cloned;
  }
  
  // ArrayBuffer
  if (obj instanceof ArrayBuffer) {
    const cloned = obj.slice(0);
    map.set(obj, cloned);
    return cloned;
  }
  
  // TypedArray
  if (ArrayBuffer.isView(obj)) {
    const cloned = new obj.constructor(obj);
    map.set(obj, cloned);
    return cloned;
  }
  
  // Array
  if (Array.isArray(obj)) {
    const cloned = [];
    map.set(obj, cloned);
    for (let i = 0; i < obj.length; i++) {
      cloned[i] = deepClone(obj[i], map);
    }
    return cloned;
  }
  
  // 普通对象
  if (obj instanceof Object) {
    // 保持原型链
    const cloned = Object.create(Object.getPrototypeOf(obj));
    map.set(obj, cloned);
    
    // 复制所有属性
    const keys = Reflect.ownKeys(obj);
    for (const key of keys) {
      // 跳过不可枚举属性
      if (!obj.propertyIsEnumerable(key)) continue;
      cloned[key] = deepClone(obj[key], map);
    }
    
    return cloned;
  }
  
  // 其他情况返回原对象
  return obj;
};

export default {
  deepClone
}
