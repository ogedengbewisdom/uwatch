import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Button } from '../shared/components/button/button';
import { Router } from '@angular/router';
import { Footer } from "../shared/components/footer/footer";

@Component({
  selector: 'app-home',
  imports: [CommonModule, Button, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  private router = inject(Router);

  REASONS_TO_WATCH = [
    {id:1,title: 'Enjoy Anywhere and Anytime', description: 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.'},
    {id: 2, title: 'Download and go', description: 'Save your favorites easily and always have something to watch.'},
    {id: 3, title: 'Watch offline', description: 'Save your favorites easily and always have something to watch.'},
    {id: 4, title: 'Create profiles for kids', description: 'Send kids on adventures with their favorite characters in a space made just for them — free with your membership.'},
    {id: 5, title: 'Watch on your TV', description: 'Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.'},

  ]


  browseMovies() {
    this.router.navigate(['/movie']);
  }
}
