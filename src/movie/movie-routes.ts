import { Routes } from "@angular/router";
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';
import { MovieNew } from './movie-new/movie-new';
import { MovieLayout } from './movie-layout/movie-layout';

export const MOVIE_ROUTES: Routes = [
    { path: '', component: MovieLayout , children: [
        { path: '', component: MovieList},
        { path: 'new', component: MovieNew},
        { path: 'edit/:id', component: MovieNew},
        { path: ':id', component: MovieDetail},
 
    ]}
]