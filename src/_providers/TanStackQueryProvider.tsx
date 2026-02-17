import { ApiError, handleApiError } from "@/src/shared/lib/errorHandler";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { useState } from "react";

interface Props {
  children: React.ReactNode;
}

export default function TanStackQueryProvider({ children }: Props) {
  const shouldRetryQuery = (failureCount: number, error: unknown) => {
    const apiError = error as ApiError;
    const status = apiError.response?.status ?? apiError.status;
    const responseData = apiError.response?.data as { code?: string } | undefined;
    const code = responseData?.code ?? apiError.data?.code;

    if (status === 404 || code === "E404") {
      return false;
    }

    return failureCount < 3;
  };

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: shouldRetryQuery,
            retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30_000),
            refetchOnWindowFocus: false,
            refetchOnReconnect: true,
            staleTime: 60 * 1000,
            gcTime: 5 * 60 * 1000,
          },
          mutations: {
            retry: 1,
            onError: error =>
              handleApiError(error as ApiError, () => {
                // Replace with your app's alert/toast UI integration.
              }),
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
