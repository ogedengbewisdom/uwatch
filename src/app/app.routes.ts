import { Routes } from '@angular/router';
import { NotFound } from '../not-found/not-found';

export const routes: Routes = [
    {path: '', loadComponent: () => import('../home/home').then((m) => m.Home)},
    {path: 'login', loadComponent: () => import('../authentication/login/login').then((m) => m.Login)},
    {path: 'movie', loadChildren: () => import('../movie/movie-routes').then((m) => m.MOVIE_ROUTES)},
    {path: '**', component: NotFound}
];
