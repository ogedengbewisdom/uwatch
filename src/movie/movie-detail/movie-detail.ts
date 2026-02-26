import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';
import { MovieService } from '../services/movie-service';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, switchMap, tap } from 'rxjs';
import { IMovie } from '../../shared/interface';
import { CommonModule } from '@angular/common';
import { Button } from '../../shared/components/button/button';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StateService } from '../../shared/services/state-service';
import { ShowError } from '../../shared/components/show-error/show-error';
import { Loader } from '../../shared/components/loader/loader';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule, Button, Loader, ShowError],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit, OnDestroy{
  private router = inject(Router);
  private movieService = inject(MovieService);
  private activatedRoute = inject(ActivatedRoute);
  private movieSubject = new BehaviorSubject<IMovie | null>(null);
  private destroyRef$ = inject(DestroyRef);
  private stateService = inject(StateService);
  state$ = this.stateService.state$;
  localStateSubject = new BehaviorSubject<{error: string | null, statusCode: number | null, success: string | null} | null>(null);
  localState$ = this.localStateSubject.asObservable();
  movie$ = this.movieSubject.asObservable();
  ngOnInit(): void {
    this.stateService.clearState();
    this.activatedRoute.params.pipe(takeUntilDestroyed(this.destroyRef$),switchMap((params) => {
      const id = params['id'];
      return this.movieService.getMovieById(id);
    })).subscribe({
      next: (movie) => {
        this.stateService.setSuccess('Movie fetched successfully', 200);
        this.movieSubject.next(movie);
      },
      error: (error) => {
        this.stateService.setError(error.message, error.status);
      }
    })

    this.movieService.getFavorites().pipe(takeUntilDestroyed(this.destroyRef$)).subscribe()
  }

  navigateToMovieEdit(movieId: number): void {
    this.router.navigate(['/movie/edit', movieId]);
  }

  deleteMovie(movieId: number): void {
    // console.log(movieId);
    this.movieService.deleteMovie(movieId).pipe(takeUntilDestroyed(this.destroyRef$), tap(() => this.localStateSubject.next({success: 'Movie deleted successfully', statusCode: 200, error: null}))).subscribe({
      next: () => {
        this.localStateSubject.next({success: 'Movie deleted successfully', statusCode: 200, error: null});
        setTimeout(() => {
          this.router.navigate(['/movie/list']);
          this.localStateSubject.next(null);
        }, 3000) 
      },
      error: (error) => {
        this.localStateSubject.next({error: error.message, statusCode: error.status, success: null});
        setTimeout(() => {
          this.localStateSubject.next(null);
        }, 5000) 
      }
    })
  }
  addToFavorites(movieId: number): void {
    this.movieService.addToFavorites(movieId).pipe(takeUntilDestroyed(this.destroyRef$), tap(() => this.localStateSubject.next({success: 'Movie added to favorites successfully', statusCode: 200, error: null}))).subscribe({
      next: () => {
        this.localStateSubject.next({success: 'Movie added to favorites successfully', statusCode: 200, error: null});
        setTimeout(() => {
          this.router.navigate(['/movie/favorites']);
        }, 3000)
      },
      error: (error) => {
        this.localStateSubject.next({error: error.message, statusCode: error.status, success: null});
        setTimeout(() => {
          this.localStateSubject.next(null);
        }, 5000) 
      }
    })
  }

  removeFromFavorites(movieId: number): void {
    this.movieService.removeFromFavorites(movieId).pipe(takeUntilDestroyed(this.destroyRef$), tap(() => this.localStateSubject.next({success: 'Movie removed from favorites successfully', statusCode: 200, error: null}))).subscribe({
      next: () => {
        this.localStateSubject.next({success: 'Movie removed from favorites successfully', statusCode: 200, error: null});
        setTimeout(() => {
          this.router.navigate(['/movie/favorites']);
        }, 3000)
      },
      error: (error) => {
        this.localStateSubject.next({error: error.message, statusCode: error.status, success: null});
        setTimeout(() => {
          this.localStateSubject.next(null);
        }, 5000) 
      }
    })
  }

  isInFavorites(movieId: number): boolean {
    return this.movieService.isInFavorites(movieId);
  }

  ngOnDestroy(): void {
    this.stateService.clearState();
    this.localStateSubject.next(null);
  }
}
