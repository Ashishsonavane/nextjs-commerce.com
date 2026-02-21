import { bench, describe } from 'vitest';

// Re-implement utility functions to benchmark without Next.js dependencies
const createUrl = (pathname: string, params: URLSearchParams) => {
  const paramsString = params.toString();
  const queryString = `${paramsString.length ? '?' : ''}${paramsString}`;
  return `${pathname}${queryString}`;
};

const ensureStartsWith = (stringToCheck: string, startsWith: string) =>
  stringToCheck.startsWith(startsWith) ? stringToCheck : `${startsWith}${stringToCheck}`;

describe('createUrl', () => {
  bench('with empty params', () => {
    createUrl('/products', new URLSearchParams());
  });

  bench('with single param', () => {
    createUrl('/search', new URLSearchParams({ q: 'shoes' }));
  });

  bench('with multiple params', () => {
    createUrl(
      '/search',
      new URLSearchParams({
        q: 'running shoes',
        sort: 'price-asc',
        category: 'footwear',
        page: '2'
      })
    );
  });
});

describe('ensureStartsWith', () => {
  bench('string already starts with prefix', () => {
    ensureStartsWith('https://example.com', 'https://');
  });

  bench('string does not start with prefix', () => {
    ensureStartsWith('example.com', 'https://');
  });
});
