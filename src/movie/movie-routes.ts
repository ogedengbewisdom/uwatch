import { Routes } from "@angular/router";
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';
import { MovieNew } from './movie-new/movie-new';
import { MovieLayout } from './movie-layout/movie-layout';
import { MovieDashboard } from './movie-dashboard/movie-dashboard';
import { authGuard } from '../authentication/guard/auth-guard';
import { MovieFavorites } from './movie-favorites/movie-favorites';

export const MOVIE_ROUTES: Routes = [
    { path: '', component: MovieLayout , canActivate: [authGuard], children: [
        { path: '', redirectTo: 'list', pathMatch: 'full'},
        {path: 'dashboard', redirectTo: 'list', pathMatch: 'full'},
        { path: 'list', component: MovieList},
        { path: 'new', component: MovieNew},
        { path: 'favorites', component: MovieFavorites},
        { path: 'edit/:id', component: MovieNew},
        { path: ':id', component: MovieDetail},
    ]}
]