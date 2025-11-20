import { AxiosError } from "axios";
import { errorToast } from "./toast";

export interface ErrorMessageHandler {
    getErrorMessage(error: AxiosError): string;
}

export function developmentLogs(error: AxiosError){
  if (error.response) {
      console.log(error.response.data);
      console.log(error.response.status);
      console.log(error.response.headers);
    } else if (error.request) {
      console.log(error.request);
    } else {
      console.log('Error', error.message);
    }
    console.log(error.config);
}

export async function errorHandler(error: AxiosError, errorMessageEntity: ErrorMessageHandler) {
    developmentLogs(error)
    await errorToast(errorMessageEntity.getErrorMessage(error))
}