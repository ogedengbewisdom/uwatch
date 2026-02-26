import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navbar } from '../shared/components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { filter, map, startWith } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('uwatch');
  private router = inject(Router);
  private destroyRef$ = inject(DestroyRef);
  isMoviePage$ = this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.url.startsWith('/movie')), startWith(window.location.pathname.startsWith('/movie')), takeUntilDestroyed(this.destroyRef$));

}
