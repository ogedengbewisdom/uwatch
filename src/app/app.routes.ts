import { Routes } from '@angular/router';
import { NotFound } from '../not-found/not-found';
import { loginGuard } from '../authentication/guard/login-guard';
import { authGuard } from '../authentication/guard/auth-guard';

export const routes: Routes = [
    {path: '', canActivate: [authGuard] ,loadComponent: () => import('../home/home').then((m) => m.Home)},
    {path: 'login', canActivate: [loginGuard] ,loadComponent: () => import('../authentication/login/login').then((m) => m.Login)},
    {path: 'movie', loadChildren: () => import('../movie/movie-routes').then((m) => m.MOVIE_ROUTES)},
    {path: '**', component: NotFound}
];
