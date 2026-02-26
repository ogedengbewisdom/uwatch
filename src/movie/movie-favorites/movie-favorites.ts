import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MovieItem } from '../../shared/components/movie-item/movie-item';
import { CommonModule } from '@angular/common';
import { Loader } from '../../shared/components/loader/loader';
import { ShowError } from '../../shared/components/show-error/show-error';
import { StateService } from '../../shared/services/state-service';
import { MovieService } from '../services/movie-service';

@Component({
  selector: 'app-movie-favorites',
  imports: [CommonModule, MovieItem, Loader, ShowError],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './movie-favorites.html',
  styleUrl: './movie-favorites.css',
})
export class MovieFavorites implements OnInit, OnDestroy{
  private stateService = inject(StateService);
  private movieService = inject(MovieService);
  state$ = this.stateService.state$
  favorites$ = this.movieService.favorites$;

  ngOnInit(): void {
    this.stateService.clearState();
    this.movieService.getFavorites().subscribe({
      next: (favorites) => {
        this.stateService.setSuccess('Favorites fetched successfully', 200);
        // console.log('FAVORITES', favorites);
      },
      error: (error) => {
        this.stateService.setError(error.message, error.status);
      }
    })
  }

  ngOnDestroy(): void {
    this.stateService.clearState(); 
  }
}
