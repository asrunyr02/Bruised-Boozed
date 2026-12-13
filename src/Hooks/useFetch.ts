import { useEffect, useState } from "react";

export function useFetch<M>(url: string) {
  const [data, setData] = useState<M | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ingore = false;

    async function fetchData() {
      try {
        const respones = await fetch(url);
        if (!respones.ok) {
          throw new Error(`Villa ${respones.status}`);
        }
        const json = (await respones.json()) as M;
        if (!ingore) setData(json);
      } catch (err) {
        if (!ingore) {
          setError(err instanceof Error ? err.message : "Óþekkt villa");
        }
      } finally {
        if (!ingore) setLoading(false);
      }
    }

    fetchData();

    return () => {
      ingore = true;
    };
  }, [url]);

  return { data, loading, error };
}
