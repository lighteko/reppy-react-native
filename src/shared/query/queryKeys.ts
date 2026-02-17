type KeyParams = Record<string, unknown> | undefined;

export const createQueryKeys = <TScope extends string>(scope: TScope) => {
  const all = [scope] as const;

  return {
    all,
    lists: () => [...all, "list"] as const,
    list: (params?: KeyParams) => [...all, "list", params ?? {}] as const,
    details: () => [...all, "detail"] as const,
    detail: (id: string | number) => [...all, "detail", id] as const,
  };
};

/**
 * Base query key namespace for shared-level queries.
 * Domains can compose their own key factories from createQueryKeys().
 */
export const QUERY_KEYS = {
  app: createQueryKeys("app"),
} as const;
