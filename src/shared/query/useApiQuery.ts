import { ApiError } from "@/src/shared/lib/errorHandler";
import { QueryFunction, QueryKey, UseQueryOptions, useQuery } from "@tanstack/react-query";

interface UseApiQueryParams<
  TQueryFnData,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
  TError = ApiError,
> extends Omit<UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>, "queryKey" | "queryFn"> {
  queryKey: TQueryKey;
  queryFn: QueryFunction<TQueryFnData, TQueryKey>;
}

export function useApiQuery<
  TQueryFnData,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
  TError = ApiError,
>({ queryKey, queryFn, ...options }: UseApiQueryParams<TQueryFnData, TData, TQueryKey, TError>) {
  return useQuery<TQueryFnData, TError, TData, TQueryKey>({
    queryKey,
    queryFn,
    ...options,
  });
}
