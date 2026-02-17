import { ApiError } from "@/src/shared/lib/errorHandler";
import { MutationFunction, UseMutationOptions, useMutation } from "@tanstack/react-query";

interface UseApiMutationParams<TData, TVariables = void, TContext = unknown, TError = ApiError> extends Omit<
  UseMutationOptions<TData, TError, TVariables, TContext>,
  "mutationFn"
> {
  mutationFn: MutationFunction<TData, TVariables>;
}

export function useApiMutation<TData, TVariables = void, TContext = unknown, TError = ApiError>({
  mutationFn,
  ...options
}: UseApiMutationParams<TData, TVariables, TContext, TError>) {
  return useMutation<TData, TError, TVariables, TContext>({
    mutationFn,
    ...options,
  });
}
