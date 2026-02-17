import { ApiError } from "@/src/shared/lib/errorHandler";
import { QueryKey, UseInfiniteQueryOptions, useInfiniteQuery } from "@tanstack/react-query";

interface UseApiInfiniteQueryParams<
  TQueryFnData,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
  TPageParam = number,
  TError = ApiError,
> extends Omit<UseInfiniteQueryOptions<TQueryFnData, TError, TData, TQueryKey, TPageParam>, "queryKey" | "queryFn"> {
  queryKey: TQueryKey;
  queryFn: UseInfiniteQueryOptions<TQueryFnData, TError, TData, TQueryKey, TPageParam>["queryFn"];
}

export function useApiInfiniteQuery<
  TQueryFnData,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
  TPageParam = number,
  TError = ApiError,
>({ queryKey, queryFn, ...options }: UseApiInfiniteQueryParams<TQueryFnData, TData, TQueryKey, TPageParam, TError>) {
  return useInfiniteQuery<TQueryFnData, TError, TData, TQueryKey, TPageParam>({
    queryKey,
    queryFn,
    ...options,
  });
}
