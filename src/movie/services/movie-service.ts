import { inject, Injectable } from '@angular/core';
import { CustomError, IFavorite, IMovie } from '../../shared/interface';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, forkJoin, map, Observable, of, tap, throwError } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private httpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:3000';
  private movieSubject = new BehaviorSubject<IMovie[]>([]);
  private favoritesSubject = new BehaviorSubject<IMovie[]>([]);
  favorites$ = this.favoritesSubject.asObservable();
  movies$ = this.movieSubject.asObservable();
  moviesCache: IMovie[] | null = null;
  favoritesCache: IMovie[] | null = null;
  favoritesRawCache: IFavorite[] | null = null;

  getFavorites(): Observable<IMovie[]>{
    if (this.favoritesCache) {
      return of(this.favoritesCache);
    }
    return forkJoin({
      favorites: this.httpClient.get<IFavorite[]>(`${this.baseUrl}/favorites`),
      movies: this.getMovies()
    }).pipe(map(({favorites, movies}) => {
      this.favoritesRawCache = favorites;
      const favoritIds = new Set(favorites.map(favorite => favorite.movieId));
      return movies.filter(movie => favoritIds.has(movie.id));
    }), tap((favoritesMovies) => {
      this.favoritesCache = favoritesMovies;
      this.favoritesSubject.next(favoritesMovies);
    }))
  }

  isInFavorites(movieId: number): boolean {
    return this.favoritesCache?.some(movie => movie.id === movieId) ?? false;
  }

  addToFavorites(movieId: number): Observable<IFavorite> {
    
    const isInFavorites = this.isInFavorites(movieId);

    if (isInFavorites) {
      return throwError(() => new CustomError('Movie already in favorites', 400));
    }

    // const favorite = this.rawFavoritesCache?.find(f => f.movieId === movieId);

    const newFavorite: Partial<IFavorite> = {
      movieId: movieId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    return this.httpClient.post<IFavorite>(`${this.baseUrl}/favorites`, newFavorite).pipe(
    tap(() => {
      const movie = this.moviesCache?.find(m => m.id === movieId);
      if (movie) {
        this.favoritesCache = [...(this.favoritesCache || []), movie];
        this.favoritesSubject.next(this.favoritesCache);
      }
    })
  );
  }

  removeFromFavorites(movieId: number): Observable<void> {
    const isInFavorites = this.isInFavorites(movieId);

    if (!isInFavorites) {
      return throwError(() => new CustomError('Movie not in favorites', 400));
    }
    const favorite = this.favoritesRawCache?.find(f => f.movieId === movieId);

    return this.httpClient.delete<void>(`${this.baseUrl}/favorites/${favorite?.id}`).pipe(
      tap(() => {
        this.favoritesCache = this.favoritesCache?.filter(movie => movie.id !== movieId) || [];
        this.favoritesSubject.next(this.favoritesCache);
      })
    );
  }

  getMovies(searchTerm?: string): Observable<IMovie[]> {
    if (this.moviesCache) {
      const filteredMovies = searchTerm?.trim() ? this.moviesCache.filter(movie => movie.title.toLowerCase().includes(searchTerm.toLowerCase())) : this.moviesCache;
      this.movieSubject.next(filteredMovies);
      return of(filteredMovies);
    }
    return this.httpClient.get<IMovie[]>(`${this.baseUrl}/movies`).pipe(map((movies) => {
      this.moviesCache = movies;
      const filteredMovies = searchTerm?.trim() ? movies.filter(movie => movie.title.toLowerCase().includes(searchTerm?.toLowerCase())) : movies;
      this.movieSubject.next(filteredMovies);
      return filteredMovies;
    }));
  }

  getMovieById(id: number): Observable<IMovie> {
    if (this.moviesCache) {
      const movie = this.moviesCache.find(movie => movie.id === id);
      if (movie) {
        return of(movie);
      }
    }
    return this.httpClient.get<IMovie>(`${this.baseUrl}/movies/${id}`)
  }

  deleteMovie(id: number): Observable<void> {
    // console.log(id);
    return this.httpClient.delete<void>(`${this.baseUrl}/movies/${id}`).pipe(map(() => {
      if (this.moviesCache) {
        this.moviesCache = this.moviesCache.filter(movie => movie.id !== id);
        this.movieSubject.next(this.moviesCache);
      }
    }));
  }

  createMovie(movie: IMovie) : Observable<IMovie> {
    return this.httpClient.post<IMovie>(`${this.baseUrl}/movies`, movie).pipe(tap((createdMovie) => {

      this.moviesCache = [...(this.moviesCache || []), createdMovie];
      this.movieSubject.next(this.moviesCache);
    }));
  }

  updateMovie(movie: Partial<IMovie>) : Observable<IMovie> {
    return this.httpClient.put<IMovie>(`${this.baseUrl}/movies/${movie.id}`, movie).pipe(tap((updatedMovie) => {
      this.moviesCache = this.moviesCache?.map(m => m.id === updatedMovie.id ? updatedMovie : m) || [updatedMovie];
      this.movieSubject.next(this.moviesCache);
    }));
  }
}
