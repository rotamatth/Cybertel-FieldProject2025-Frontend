import { AxiosError } from "axios";
import { errorToast } from "./toast";

export interface ErrorMessageHandler {
    getErrorMessage(error: AxiosError): string;
}

export async function errorHandler(error: AxiosError, errorMessageEntity: ErrorMessageHandler) {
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

    await errorToast(errorMessageEntity.getErrorMessage(error))
}