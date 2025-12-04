import { useState, useEffect } from "react";

interface OptionProps {
  method?: string;
  headers?: HeadersInit;
  body?: string;
}

export function useJsonFetch<T>(url: string, options?: OptionProps) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async() => {
      setLoading(true);
      setError(null);

      const opt = {
        method: "GET",
        ...options
      }

      try {
        await new Promise(resolve => setTimeout(resolve, 1500)); // для демонтрации загрузки

        const response = await fetch(
          url, 
          opt as RequestInit
        );

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (error: unknown) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return [data, loading, error];
}