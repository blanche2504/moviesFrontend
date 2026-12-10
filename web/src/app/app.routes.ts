import { Routes } from '@angular/router';

import { authGuard } from './components/auth/auth-guard';
import { Login } from './components/auth/login/login';
import { MovieList } from './components/movie-list/movie-list';

export const routes: Routes = [
  { path: '', component: MovieList, canActivate: [authGuard] },
  { path: 'login', component: Login },
];
