import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import {  MovieItem } from '../../shared/components/movie-item/movie-item';
import { CommonModule } from '@angular/common';
import { MovieService } from '../services/movie-service';
import { ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StateService } from '../../shared/services/state-service';
import { ShowError } from '../../shared/components/show-error/show-error';
import { Loader } from '../../shared/components/loader/loader';

@Component({
  selector: 'app-movie-list',
  imports: [CommonModule, MovieItem, Loader, ShowError],
  changeDetection: ChangeDetectionStrategy.OnPush,  
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit, OnDestroy{
  private movieService = inject(MovieService);
  private activatedRoute = inject(ActivatedRoute);
  private stateService = inject(StateService);
  state$ = this.stateService.state$;
  movies$ = this.movieService.movies$;

  ngOnInit(): void {
    this.stateService.clearState();
    this.activatedRoute.queryParams.pipe(debounceTime(300), distinctUntilChanged(), switchMap((params) => {
      const searchTerm = params['title'];
      return this.movieService.getMovies(searchTerm);
    })).subscribe({
      next: (movies) => {
        this.stateService.setSuccess('Movies fetched successfully', 200);
        // this.movies$.next(movies);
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
