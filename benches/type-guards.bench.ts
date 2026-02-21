import { bench, describe } from 'vitest';

// Re-implement type guard functions to benchmark without module resolution issues
const isObject = (object: unknown): object is Record<string, unknown> => {
  return typeof object === 'object' && object !== null && !Array.isArray(object);
};

function findError<T extends object>(error: T): boolean {
  if (Object.prototype.toString.call(error) === '[object Error]') {
    return true;
  }
  const prototype = Object.getPrototypeOf(error) as T | null;
  return prototype === null ? false : findError(prototype);
}

const isShopifyError = (error: unknown): boolean => {
  if (!isObject(error)) return false;
  if (error instanceof Error) return true;
  return findError(error);
};

describe('isObject', () => {
  bench('with plain object', () => {
    isObject({ key: 'value' });
  });

  bench('with null', () => {
    isObject(null);
  });

  bench('with array', () => {
    isObject([1, 2, 3]);
  });

  bench('with string', () => {
    isObject('string');
  });

  bench('with nested object', () => {
    isObject({ a: { b: { c: 'deep' } }, d: [1, 2] });
  });
});

describe('isShopifyError', () => {
  bench('with Error instance', () => {
    isShopifyError(new Error('test error'));
  });

  bench('with plain object', () => {
    isShopifyError({ status: 400, message: 'Bad Request' });
  });

  bench('with non-object value', () => {
    isShopifyError('not an error');
  });

  bench('with null', () => {
    isShopifyError(null);
  });
});
