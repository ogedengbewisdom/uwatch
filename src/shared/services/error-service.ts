import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CustomError } from '../interface';

@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  handleError(error: HttpErrorResponse) {
    let errorMessage;

   if (error.status === 400) {
    errorMessage = 'Bad Request: Please check your input data.';
   } else if (error.status === 401) {
    errorMessage = 'Unauthorized: Please login to access this resource.';
   } else if (error.status === 403) {
    errorMessage = 'Forbidden: You are not authorized to access this resource.';
   } else if (error.status === 404) {
    errorMessage = 'Resource not found.';
   } else if (error.status === 500) {
    errorMessage = 'Internal Server Error: Please try again later.';
   } else {
    errorMessage = 'An unknown error occurred.';
   }

   return new CustomError(errorMessage, error.status, error);
  };
}
