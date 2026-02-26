import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { TextInput } from '../../shared/components/text-input/text-input';
import { PasswordInput } from '../../shared/components/password-input/password-input';
import { Button } from '../../shared/components/button/button';
import { AuthService } from '../services/auth-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Footer } from '../../shared/components/footer/footer';
import { delay, distinctUntilChanged } from 'rxjs';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, TextInput, PasswordInput, Button, Footer, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private destroyRef$ = inject(DestroyRef);
  formBuilder = inject(FormBuilder);
  loginForm!: FormGroup;
  redirectUrl = '/movie/list';

    buildForm() {
      this.loginForm = this.formBuilder.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]]
      })
    };
  ngOnInit(): void {
    this.buildForm();
    this.activatedRoute.queryParams
      .pipe(distinctUntilChanged(), takeUntilDestroyed(this.destroyRef$))
      .subscribe((params) => {
        this.redirectUrl = params['redirectUrl'] || '/movie/list';
      });
  };

  get controls() {
    return this.loginForm.controls;
  }

  hasError(formInputName: string): boolean {
    return this.controls[formInputName]?.touched && this.controls[formInputName]?.invalid;
  }

  formatFieldName(fieldName: string): string {
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  }

  errorMessage(formInputName: string): string {
    const control = this.controls[formInputName];

    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return `${this.formatFieldName(formInputName)} is required`;
    }

    if (control.errors['minlength']) {
      const minLength = control.errors['minlength'].requiredLength;
      return `${this.formatFieldName(formInputName)} must be at least ${minLength} characters`;
    }

    if (control.errors['email']) {
      return 'Invalid email address';
    }

    return 'Invalid field';
  }
  signIn () {
    if (!this.loginForm.valid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const data: {email: string, password: string} = this.loginForm.value;
    this.authService.login(data.email, data.password).pipe(delay(1000)).subscribe({
      next: (isLoggedIn) => {
        if (isLoggedIn) {
          this.loginForm.reset();
          this.router.navigate([this.redirectUrl]);
 
        }
      },
      error: (error) => {
        console.error(error);
      }
    })
  }
}
