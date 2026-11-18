// SPDX-FileCopyrightText: 2022 - 2025 Ali Sajid Imami
//
// SPDX-License-Identifier: MIT

import type { URL } from 'url';

/**
 * Resolves the redirect target path for a legacy search query.
 *
 * @param url - The URL object from the request.
 * @returns The encoded path to redirect to, or null if no query is present.
 */
export function resolveQueryRedirect(url: URL): string | null {
  const query = url.searchParams.get('query') || url.searchParams.get('q');

  if (!query) {
    return null;
  }

  return `/${encodeURIComponent(query)}`;
}

/**
 * Handles redirection for legacy search routes.
 *
 * @param url - The URL object from the request.
 * @returns A Response object for redirection, or null if no redirect is needed.
 */
export function handleSearchRedirect(url: URL): Response | null {
  const target = resolveQueryRedirect(url);

  if (target) {
    console.info(`Redirecting to: ${target}`);
    return new Response(null, {
      status: 301, // Permanent redirect
      headers: {
        Location: target
      }
    });
  }

  // Redirect to the homepage if no query is provided
  return new Response(null, {
    status: 301,
    headers: {
      Location: '/'
    }
  });
}
