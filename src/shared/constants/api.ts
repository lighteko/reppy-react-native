export const JSON_CONTENT_TYPE = "application/json";
export const MULTIPART_CONTENT_TYPE = "multipart/form-data";
export const X_WWW_FORM_CONTENT_TYPE = "application/x-www-form-urlencoded";
export const OCTET_STREAM_TYPE = "application/octet-stream";

/**
 * Expo public env vars are exposed by using EXPO_PUBLIC_* prefix.
 * Keep host values empty by default so each project can configure them.
 */
export const API_V1_HOST = process.env.EXPO_PUBLIC_API_V1_HOST ?? "";
export const API_V2_HOST = process.env.EXPO_PUBLIC_API_V2_HOST ?? "";

export const TOKEN_TYPE_BEARER = "Bearer";

export const APPLE_LOGIN_URL = API_V1_HOST ? `${API_V1_HOST}/api/v1/auth/apple/login` : "";
