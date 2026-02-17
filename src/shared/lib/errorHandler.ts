import { ErrorResponseType } from "@/src/shared/types/api";
import { AxiosError } from "axios";

export interface ApiError extends AxiosError {
  data?: ErrorResponseType<any>;
}

export function handleApiError(error: ApiError, $alert: (message: string) => void) {
  const status = error.response?.status ?? error.status;
  const code = error.response?.data?.code ?? error.data?.code;

  if (status === 500 || (status === 400 && !code)) {
    $alert("We couldn't process your request.");
  }
}

/**
 * @description 에러 파싱 함수
 */
export function errorParsing(err: any) {
  const error = err as AxiosError<ErrorResponseType<any>>;
  return error?.response?.data;
}
