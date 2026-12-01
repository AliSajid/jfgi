import { describe, expect, it } from 'vitest';
import { handleSearchRedirect, resolveQueryRedirect } from '../../src/lib/utils/redirect';

describe('resolveQueryRedirect', () => {
  it('returns the encoded path when the query param is present', () => {
    expect(resolveQueryRedirect(new URL('https://x.test/search?query=JDBC'))).toBe('/JDBC');
  });

  it('returns the encoded path when the q param is present', () => {
    expect(resolveQueryRedirect(new URL('https://x.test/search?q=JDBC'))).toBe('/JDBC');
  });

  it('prefers the query param over q', () => {
    expect(resolveQueryRedirect(new URL('https://x.test/search?query=one&q=two'))).toBe('/one');
  });

  it('encodes special characters in the query', () => {
    expect(resolveQueryRedirect(new URL('https://x.test/search?query=what+is+life'))).toBe(
      '/what%20is%20life'
    );
  });

  it('returns null when no query or q param is present', () => {
    expect(resolveQueryRedirect(new URL('https://x.test/search'))).toBeNull();
  });

  it('returns null when the query param is empty', () => {
    expect(resolveQueryRedirect(new URL('https://x.test/search?query='))).toBeNull();
  });
});

describe('handleSearchRedirect', () => {
  it('returns a 301 to the encoded query path when a query is present', () => {
    const res = handleSearchRedirect(new URL('https://x.test/search?query=JDBC'));
    expect(res).not.toBeNull();
    expect(res!.status).toBe(301);
    expect(res!.headers.get('Location')).toBe('/JDBC');
  });

  it('returns a 301 to the homepage when no query is present', () => {
    const res = handleSearchRedirect(new URL('https://x.test/search'));
    expect(res).not.toBeNull();
    expect(res!.status).toBe(301);
    expect(res!.headers.get('Location')).toBe('/');
  });
});
