import {
  JSON_CONTENT_TYPE,
  MULTIPART_CONTENT_TYPE,
  OCTET_STREAM_TYPE,
  X_WWW_FORM_CONTENT_TYPE,
} from "@/src/shared/constants/api";
import axios, { AxiosResponse, AxiosResponseHeaders, InternalAxiosRequestConfig, RawAxiosResponseHeaders } from "axios";

const buildUrl = (baseURL = "", url = "/", params?: Record<string, unknown>) => {
  const builtUrl = baseURL
    ? new URL(url, baseURL)
    : /^https?:\/\//.test(url)
      ? new URL(url)
      : (() => {
          throw new Error("Request URL must be absolute when baseURL is not set.");
        })();
  if (!params) {
    return builtUrl;
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }
    builtUrl.searchParams.append(key, String(value));
  });

  return builtUrl;
};

const resolveBody = (config: InternalAxiosRequestConfig) => {
  if (config.data === undefined || config.data === null) {
    return undefined;
  }

  const headers = config.headers as Record<string, string> | undefined;
  const contentType = String(headers?.["Content-Type"] || headers?.["content-type"] || "");

  if (contentType.includes(MULTIPART_CONTENT_TYPE)) {
    if (!(config.data instanceof FormData)) {
      throw new Error("Expected FormData payload for multipart request.");
    }
    if (headers) {
      delete headers["Content-Type"];
      delete headers["content-type"];
    }
    return config.data;
  }

  if (contentType.includes(X_WWW_FORM_CONTENT_TYPE)) {
    if (typeof config.data === "string" || config.data instanceof URLSearchParams) {
      return config.data as string | URLSearchParams;
    }
    throw new Error("Expected x-www-form-urlencoded payload.");
  }

  if (contentType.includes(JSON_CONTENT_TYPE) && typeof config.data !== "string") {
    return JSON.stringify(config.data);
  }

  return config.data as BodyInit;
};

export const adapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
  const url = buildUrl(config.baseURL, config.url, config.params as Record<string, unknown> | undefined);

  const fetchOptions: RequestInit = {
    method: config.method?.toUpperCase(),
    headers: config.headers as HeadersInit,
    body: resolveBody(config),
    credentials: config.withCredentials ? "include" : "same-origin",
  };

  Object.keys(fetchOptions).forEach(key => {
    if (fetchOptions[key as keyof RequestInit] === undefined) {
      delete fetchOptions[key as keyof RequestInit];
    }
  });

  try {
    const response = await fetch(url, fetchOptions);

    const contentTypeResponse = response.headers.get("content-type") ?? "";
    let data: unknown;
    if (contentTypeResponse.includes(JSON_CONTENT_TYPE)) {
      data = await response.json().catch(() => ({}));
    } else if (contentTypeResponse.startsWith("image/") || contentTypeResponse.includes(OCTET_STREAM_TYPE)) {
      data = await response.blob();
    } else {
      data = await response.text().catch(() => "");
    }

    const headers: RawAxiosResponseHeaders = {};
    response.headers.forEach((value, key) => {
      headers[key] = value;
    });

    const axiosResponse: AxiosResponse = {
      data,
      status: response.status,
      statusText: response.statusText,
      headers: headers as AxiosResponseHeaders,
      config,
      request: null,
    };

    if (!response.ok) {
      throw new axios.AxiosError(response.statusText, String(response.status), config, null, axiosResponse);
    }

    return axiosResponse;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw error;
    }
    throw new axios.AxiosError((error as Error).message, "EXTERNAL_ERROR", config, null, {
      status: 500,
      statusText: "Internal Server Error",
      headers: {} as AxiosResponseHeaders,
      data: null,
      config,
      request: null,
    });
  }
};
