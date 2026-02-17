import { TOKEN_TYPE_BEARER } from "@/src/shared/constants/api";
import { adapter } from "@/src/shared/http/axios/adapter";
import { eventBus } from "@/src/shared/lib/eventBus";
import { AxiosRequestType } from "@/src/shared/types/api";
import { AuthEventBus } from "@/src/shared/types/eventBus";
import { getAuthToken, removeAuthToken, setAuthToken } from "@/src/shared/utils/axios-util";
import axios, { AxiosError } from "axios";

type RefreshTokenHandler = () => Promise<string | null>;

let refreshTokenHandler: RefreshTokenHandler | null = null;
let refreshTokenPromise: Promise<string | null> | null = null;
let is403EventEmitted = false;

export const setAccessToken = (token: string | null) => {
  if (token) {
    setAuthToken(token);
    return;
  }
  removeAuthToken();
};

export const getAccessToken = () => getAuthToken();

export const clearAccessToken = () => {
  removeAuthToken();
};

export const setRefreshTokenHandler = (handler: RefreshTokenHandler | null) => {
  refreshTokenHandler = handler;
};

const resolveRefreshToken = async (): Promise<string | null> => {
  if (!refreshTokenHandler) {
    return null;
  }

  if (!refreshTokenPromise) {
    refreshTokenPromise = refreshTokenHandler()
      .then(token => {
        setAccessToken(token);
        if (token) {
          eventBus.$emit<AuthEventBus>("refreshTokenEvent", {
            status: 205,
            message: "REFRESH TOKEN",
            data: { accessToken: token },
          });
        }
        return token;
      })
      .finally(() => {
        refreshTokenPromise = null;
      });
  }

  return refreshTokenPromise;
};

/**
 * Authenticated axios client for Expo projects.
 * Consumers can inject storage/refresh implementations via helpers above.
 */
const authClient = axios.create({
  adapter,
} as AxiosRequestType);

authClient.interceptors.request.use(
  async config => {
    const token = getAccessToken();
    if (token && !config.headers?.Authorization) {
      config.headers.Authorization = `${TOKEN_TYPE_BEARER} ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

authClient.interceptors.response.use(
  response => {
    return response;
  },
  async (error: AxiosError) => {
    const originRequest = {
      ...error.config,
      headers: error.config?.headers || {},
    } as AxiosRequestType;

    const is401 = error.response?.status === 401;
    const is403 = error.response?.status === 403;
    const retry = originRequest?.retry;

    if (is401 && retry !== true) {
      originRequest.retry = true;
      const refreshedToken = await resolveRefreshToken();

      if (refreshedToken) {
        originRequest.headers = {
          ...originRequest.headers,
          Authorization: `${TOKEN_TYPE_BEARER} ${refreshedToken}`,
        };
        return authClient(originRequest);
      }

      clearAccessToken();
      eventBus.$emit<AuthEventBus>("errorApi", {
        status: 401,
        message: "UNAUTHORIZED ERROR",
        data: null,
      });
    }

    if (is403) {
      if (!is403EventEmitted) {
        is403EventEmitted = true;
        eventBus.$emit<AuthEventBus>("errorApi", {
          status: 403,
          message: "FORBIDDEN ERROR",
          data: null,
        });
        setTimeout(() => {
          is403EventEmitted = false;
        }, 5000);
      }
    }

    return Promise.reject(error);
  },
);

export default authClient;
