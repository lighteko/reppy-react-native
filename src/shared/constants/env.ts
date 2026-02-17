export type AppEnv = "production" | "stage" | "development" | "local";

const rawAppEnv = process.env.EXPO_PUBLIC_APP_ENV;
export const APP_ENV: AppEnv =
  rawAppEnv === "production" || rawAppEnv === "stage" || rawAppEnv === "development" || rawAppEnv === "local"
    ? rawAppEnv
    : "development";

export const IS_PROD = APP_ENV === "production";
export const IS_STAGE = APP_ENV === "stage";
export const IS_DEV = APP_ENV === "development";
export const IS_LOCAL = APP_ENV === "local";
