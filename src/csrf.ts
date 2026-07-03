import { QueryClient } from '@tanstack/react-query';

type CsrfTokenResponse = {
  token: string,
};

const queryClient = new QueryClient();
const QUERY_KEY = 'csrf-token';

async function fetchCsrfToken(): Promise<string> {
  const href = `${import.meta.env.VITE_API_ROOT}/auth/csrf`;
  const res = await fetch(href, {
    method: 'GET',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) throw res;
  const json: CsrfTokenResponse = await res.json();
  return json.token;
}

export function ensureCsrfToken(): Promise<string> {
  return queryClient.fetchQuery({
    queryKey: [QUERY_KEY],
    queryFn: fetchCsrfToken,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function clearCsrfToken(): void {
  queryClient.removeQueries({
    queryKey: [QUERY_KEY],
  });
}
