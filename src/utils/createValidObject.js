// Utils
import isObject from "./isObject";

/**
 * Callback for create valid object
 * @param {object} obj Object
 * @returns {object} Object
 */
export default function createValidObject(obj) {
  return isObject(obj) ? { ...obj } : {};
}
