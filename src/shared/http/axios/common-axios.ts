import { API_V1_HOST, API_V2_HOST, JSON_CONTENT_TYPE } from "@/src/shared/constants/api";
import authClient from "@/src/shared/http/axios/auth-client";
import { AxiosRequestType } from "@/src/shared/types/api";
import { ApiVersion } from "@/src/shared/types/domain";
import { AxiosInstance } from "axios";

interface CommonAxiosRequest<T> {
  url: string;
  method?: "POST" | "GET" | "PUT" | "PATCH" | "DELETE";
  data?: null | T;
  config?: AxiosRequestType;
  version?: ApiVersion;
}

const API_HOST_BY_VERSION: Record<ApiVersion, string> = {
  v1: API_V1_HOST,
  v2: API_V2_HOST,
};

/**
 * Generic axios caller for app services/domain hooks.
 */
export const commonAxios = async <T, R>({
  url,
  data,
  config,
  method = "POST",
  version = "v2",
}: CommonAxiosRequest<T>) => {
  if (!url) {
    return null;
  }

  const apiHost = API_HOST_BY_VERSION[version];
  if (!apiHost) {
    throw new Error(`Missing API host for ${version}. Set EXPO_PUBLIC_API_${version.toUpperCase()}_HOST.`);
  }

  const defaultConfig: AxiosRequestType = {
    baseURL: `${apiHost}/api`,
    version,
    withCredentials: false,
    headers: {
      "Content-Type": JSON_CONTENT_TYPE,
    },
    ...(config || {}),
  };

  const reqUrl = `/${version}${url}`;
  return callAxios<T, R>(authClient, reqUrl, data as T, defaultConfig, method);
};

/**
 * @description
 * @param client
 * @param url
 * @param data
 * @param config
 * @param method
 */
const callAxios = async <T, R>(
  client: AxiosInstance,
  url: string,
  data: T,
  config: AxiosRequestType,
  method: string,
) => {
  switch (method) {
    case "POST":
      return (await client.post<R>(url, data, config)).data;
    case "GET":
      return (
        await client.get<R>(url, {
          ...config,
          params: {
            ...(data as Record<string, unknown>),
          },
        })
      ).data;
    case "PUT":
      return (await client.put<R>(url, data, config)).data;
    case "PATCH":
      return (await client.patch<R>(url, data, config)).data;
    case "DELETE":
      return (
        await client.delete<R>(url, {
          ...config,
          data,
        })
      ).data;
    default:
      throw new Error(`Unsupported HTTP method: ${method}`);
  }
};
