<!--
SPDX-FileCopyrightText: 2022 - 2025 Ali Sajid Imami

SPDX-License-Identifier: MIT
-->

<script lang="ts">
  import { browser } from '$app/environment';
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { Reprimand } from '$lib/components';
  import { resolveQueryRedirect } from '$lib/utils/redirect';
  import type { PageData } from './$types';

  interface Props {
    data: PageData;
  }

  let { data }: Props = $props();

  const siteName = data.siteName;

  $effect(() => {
    if (!browser) return;

    const target = resolveQueryRedirect($page.url);

    if (target) {
      goto(resolve(target as `/${string}`));
    }
  });
</script>

<svelte:head>
  <title>
    {siteName} -- Home Page
  </title>
  <meta
    name="description"
    content="{siteName} Home Page -- politely* tell people to Google things first"
  />
  <meta name="charset" content="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="nositelinkssearchbox" />
  <meta http-equiv="content-type" content="text/html; charset=UTF-8" />
  <meta name="author" content="Ali Sajid Imami" />
</svelte:head>

<Reprimand />
