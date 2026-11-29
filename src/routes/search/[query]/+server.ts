// SPDX-FileCopyrightText: 2022 - 2025 Ali Sajid Imami
//
// SPDX-License-Identifier: MIT

import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = ({ url }) => {
  const query = url.pathname.slice(8).replace(/\+/g, ' ');

  return new Response(null, {
    status: 301, // Permanent redirect
    headers: {
      Location: `/${encodeURIComponent(query)}`
    }
  });
};
