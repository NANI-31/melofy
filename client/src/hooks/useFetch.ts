import { useEffect, useState } from "react";
import apiClient from "@/services/apiClient";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(url: string) {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;

    apiClient
      .get(url)
      .then((res) => {
        if (mounted) {
          setState({ data: res.data.data, loading: false, error: null });
        }
      })
      .catch((err) => {
        if (mounted) {
          setState({
            data: null,
            loading: false,
            error: err.message,
          });
        }
      });

    return () => {
      mounted = false;
    };
  }, [url]);

  return state;
}
