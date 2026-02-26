import { Pipe, PipeTransform } from '@angular/core';
import { AbstractControl } from '@angular/forms';

interface IFormError {
  hasError: boolean;
  message: string;
}
@Pipe({
  name: 'formError',
})
export class FormErrorPipe implements PipeTransform {

  transform(control: AbstractControl | null, fieldName: string): IFormError {
    if (!control) {
      return { hasError: false, message: ''};
    }

    console.log('pipe running', {
      touched: control?.touched,
      invalid: control?.invalid,
      errors: control?.errors
    });
  

    const hasError = control?.touched && control?.invalid;

    console.log('hasError value:', hasError);
    const message = this.getErrorMessage(control, fieldName);
    return { hasError, message };
  }

  formatFieldName(fieldName: string): string {
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  }

  getErrorMessage(control: AbstractControl, fieldName: string) : string {
    if (!control.errors) {
      return "";
    }

    if (control.errors['required']) return `${this.formatFieldName(fieldName)} is required`;
    if (control.errors['email']) return 'Invalid email address';
    if (control.errors['minlength']) return `Minimum length is ${control.errors['minlength'].requiredLength}`;
    return 'Invalid field';
  }

}
