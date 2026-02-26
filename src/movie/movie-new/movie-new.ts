import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextInput } from '../../shared/components/text-input/text-input';
import { TextArea } from '../../shared/components/text-area/text-area';
import { Button } from '../../shared/components/button/button';
import { ICrewMember, IMovie } from '../../shared/interface';
import { MovieService } from '../services/movie-service';
import { ActivatedRoute, Router } from '@angular/router';
import { StateService } from '../../shared/services/state-service';
import { of, switchMap } from 'rxjs';

@Component({
  selector: 'app-movie-new',
  imports: [CommonModule, ReactiveFormsModule, TextInput, TextArea, Button],
  changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './movie-new.html',
  styleUrl: './movie-new.css',
})
export class MovieNew implements OnInit, OnDestroy{
  private formBuilder = inject(FormBuilder);
  private movieService = inject(MovieService);
  private stateService = inject(StateService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);  
  state$ = this.stateService.state$;
  movieForm!: FormGroup;
  movieId!: any;
  isEditMode = false;

  title = '';
  description = '';
  rating = 0;
  genres: string[] = [];
  cast: string[] = [];
  crew: ICrewMember[] = [];
  videoUrl = '';
  thumbnail = '';
  releaseDate = '';

  buildForm() {
    this.movieForm = this.formBuilder.group({
      title: [this.title, [Validators.required]],
      description: [this.description, [Validators.required, Validators.minLength(10)]],
      rating: [this.rating, [Validators.required, Validators.min(0), Validators.max(10)]],
      releaseDate: [this.releaseDate, [Validators.required]],
      genres: this.formBuilder.array(this.genres.map((c) => this.formBuilder.control(c.trim(), Validators.required))),
      cast: this.formBuilder.array(this.cast.map((c) => this.formBuilder.control(c.trim(), Validators.required))),
      crew: this.formBuilder.array(this.crew.map((c) => this.formBuilder.group({
        name: [c.name, Validators.required],
        role: [c.role, Validators.required]
      }))),
      videoUrl: [this.videoUrl, [Validators.required, Validators.pattern(/https?:\/\/.+/)]],
      thumbnail: [this.thumbnail, [Validators.required, Validators.pattern(/https?:\/\/.+/)]],
    })
  };

  ngOnInit(): void {
    this.stateService.clearState();
    this.buildForm();
    this.activatedRoute.params.pipe(switchMap((param) => {
      const id = param['id'];
      if (id) {
        return this.movieService.getMovieById(id);
      }
      return of(null as IMovie | null);
    })).subscribe({
      next: (movie) => {
        if (movie) {
          this.movieId = movie.id;
          this.isEditMode = true;
          this.title = movie.title;
          this.description = movie.description;
          this.rating = movie.rating;
          this.releaseDate = movie.releaseDate;
          this.genres = movie.genres;
          this.cast = movie.cast;
          this.crew = movie.crew;
          this.videoUrl = movie.videoUrl;
          this.thumbnail = movie.thumbnail;
        }
        this.buildForm();
      }
    })

  };

  get controls() {
    return this.movieForm.controls;
  };

  get genresArray() {
    return this.movieForm.get('genres') as FormArray;
  };

  get castArray() {
    return this.movieForm.get('cast') as FormArray;
  };

  get crewArray() {
    return this.movieForm.get('crew') as FormArray;
  };


  addGenre() {
    const genreControl = this.formBuilder.control('', Validators.required);
    this.genresArray.push(genreControl);
  };

  removeGenre(index: number) {
    this.genresArray.removeAt(index);
  };

  addCast() {
    const castControl = this.formBuilder.control('', [Validators.required]);
    this.castArray.push(castControl);
  };

  removeCast(index: number) {
    this.castArray.removeAt(index);
  };

  addCrew() {
    const crewGroup = this.formBuilder.group({
      name: ['', [Validators.required]],
      role: ['', [Validators.required]],
    });
    this.crewArray.push(crewGroup);
  };

  removeCrew(index: number) {
    this.crewArray.removeAt(index);
  };


  hasError(formInputName: string): boolean {
    return this.controls[formInputName]?.touched && this.controls[formInputName]?.invalid;
  };

  formatFieldName(fieldName: string): string {
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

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

    if (control.errors['min']) {
      const minValue = control.errors['min'].min;
      return `${this.formatFieldName(formInputName)} must be at least ${minValue}`;
    }

    if (control.errors['max']) {
      const maxValue = control.errors['max'].max;
      return `${this.formatFieldName(formInputName)} cannot exceed ${maxValue}`;
    }

    if (control.errors['pattern']) {
      return `${this.formatFieldName(formInputName)} format is invalid`;
    }

    return 'Invalid field';
  };


  hasArrayError(index: number, array: FormArray, fieldName?: string): boolean {
    const control = fieldName ? array.at(index)?.get(fieldName) : array.at(index);
    return !!(control && control.touched && control.invalid);
  }

  getArrayErrorMessage(index: number, array: FormArray, fieldName?: string): string {
    const control = fieldName ? array.at(index)?.get(fieldName) : array.at(index);
    const displayName = fieldName ?? 'Field';
  
    if (!control || !control.errors) {
      return '';
    }
  
    if (control.errors['required']) {
      return `${this.formatFieldName(displayName)} is required`;
    }
  
    if (control.errors['minlength']) {
      const minLength = control.errors['minlength'].requiredLength;
      return `${this.formatFieldName(displayName)} must be at least ${minLength} characters`;
    }
  
    if (control.errors['pattern']) {
      return `${this.formatFieldName(displayName)} format is invalid`;
    }
  
    return 'Invalid field';
  }

  createMovie() {
    if (this.movieForm.invalid) {
      return;
    };

    const movie: IMovie = {
      ...this.movieForm.value,
      genres: this.movieForm.value.genres.map((genre: string) => genre.trim()),
      cast: this.movieForm.value.cast.map((cast: string) => cast.trim()),
      crew: this.movieForm.value.crew.map((crew: { name: string; role: string }) => ({ name: crew.name.trim(), role: crew.role.trim() })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    this.movieService.createMovie(movie).subscribe({
      next: (createdMovie) => {
        // this.router.navigate(['/movies', createdMovie.id]);
        this.stateService.setSuccess('Movie created successfully', 201);
        setTimeout(() => {
          this.router.navigate(['/movie/list']);
        }, 3000);
      },
      error: (error) => {
        this.stateService.setError(error.message, error.status);
        setTimeout(() => {
          // this.router.navigate(['/movie/new']);
          this.stateService.clearState();
        }, 3000);
      }
    })

    // console.log('MOVIE TO BE CREATED', movie);
  }

  updateMovie() {
    if (this.movieForm.invalid) {
      return;
    };

    this.stateService.clearState();

    const movie: Partial<IMovie> = {
      id: this.movieId,
      ...this.movieForm.value,
      genres: this.movieForm.value.genres.map((genre: string) => genre.trim()),
      cast: this.movieForm.value.cast.map((cast: string) => cast.trim()),
      crew: this.movieForm.value.crew.map((crew: { name: string; role: string }) => ({ name: crew.name.trim(), role: crew.role.trim() })),
      updatedAt: new Date().toISOString()
    };
    this.movieService.updateMovie(movie).subscribe({
      next: (updatedMovie) => {
        this.stateService.setSuccess('Movie updated successfully', 200);
        setTimeout(() => {
          this.router.navigate(['/movie', updatedMovie.id]);
        }, 3000);
      },
      error: (error) => {
        this.stateService.setError(error.message, error.status);
        setTimeout(() => {
          this.stateService.clearState();
        }, 3000);
      }
    })
  }

  saveMovie() {
    if (this.isEditMode) {
      this.updateMovie();
    } else {
      this.createMovie();
    }
  }

  ngOnDestroy(): void {
    this.stateService.clearState();
  }
}
