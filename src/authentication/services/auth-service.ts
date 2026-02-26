import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { IUser } from '../interface';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private authenticationSubject = new BehaviorSubject<boolean>(!!this.getCurrentUser()?.email);
  private currentUserSubject = new BehaviorSubject<IUser | null>(this.getCurrentUser() ?? null);
  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.authenticationSubject.asObservable();

  login(email: string, password: string): Observable<boolean> {
    localStorage.setItem('token', email);
    this.authenticationSubject.next(true);
    this.currentUserSubject.next({ email: email } as IUser);
    return of(true);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.authenticationSubject.next(false);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.authenticationSubject.getValue();
  }

  getCurrentUser(): IUser | null {
    const token = localStorage.getItem('token');
    return token ? { email: token } : null;
  }
}
