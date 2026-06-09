'use client';

import { useEffect } from 'react';

export default function Analytics() {
  useEffect(() => {
    const key = import.meta.env.PUBLIC_POSTHOG_KEY;
    const host = import.meta.env.PUBLIC_POSTHOG_HOST || 'https://app.posthog.com';

    if (!key || typeof window === 'undefined') return;

    // @ts-expect-error PostHog global
    if (window.posthog) return;

    // @ts-expect-error PostHog types
    window.posthog = window.posthog || [];
    // @ts-expect-error PostHog types
    const ph = window.posthog;

    ph.push(['init', key, { api_host: host }]);

    const script = document.createElement('script');
    script.src = `${host}/static/array.js`;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  return null;
}
