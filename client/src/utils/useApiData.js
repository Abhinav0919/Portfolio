import { useEffect, useState } from 'react';

// Tries to fetch live data from the backend; if the request fails (no
// backend deployed yet, network error, etc.) it silently falls back to the
// bundled resume-sourced data so the public site never breaks.
export function useApiData(fetcher, fallbackData) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetcher()
      .then((result) => {
        if (!cancelled && result) {
          setData(result);
          setUsingFallback(false);
        }
      })
      .catch(() => {
        if (!cancelled) setUsingFallback(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, loading, usingFallback };
}
