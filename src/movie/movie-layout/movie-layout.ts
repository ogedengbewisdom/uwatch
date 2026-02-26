import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../authentication/services/auth-service';
import { BehaviorSubject, map, take } from 'rxjs';
import { Button } from '../../shared/components/button/button';
import { TruncatePipe } from '../../shared/pipe/truncate-pipe';

@Component({
  selector: 'app-movie-layout',
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive, Button, TruncatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './movie-layout.html',
  styleUrl: './movie-layout.css',
})
export class MovieLayout {
  private router = inject(Router);
  private authService = inject(AuthService);
  protected navLinks = [
    // {label: 'Home', routerLink: '/', exact: true},
    {label: 'Dashboard', routerLink: '/movie/dashboard', exact: true},
    {label: 'List', routerLink: '/movie/list', exact: true},
    {label: 'New', routerLink: '/movie/new', exact: true},
    {label: 'Favorites', routerLink: '/movie/favorites', exact: true},
  ];
  // isMenuOpen = signal<boolean>(false);
  private menuSubject = new BehaviorSubject<boolean>(false);
  isMenuOpen$ = this.menuSubject.asObservable();

  currentUser$ = this.authService.currentUser$.pipe(take(1), map((user) => user?.email ?? ''));

  navigateTo(link: string): void {
    this.router.navigate([link]);
  }

  toggleMenu(): void {
    // this.isMenuOpen.update(prev => !prev);
    this.menuSubject.next(!this.menuSubject.getValue());
    // console.log('isMenuOpen', this.isMenuOpen());
  }

  logout(): void {
    this.authService.logout();
  }
}
