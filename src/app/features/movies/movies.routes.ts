import { Routes } from '@angular/router';
import { MovieListPage } from './pages/movie-list.page';
import { MovieDetailPage } from './pages/movie-detail/movie-detail.page';

export const MOVIE_ROUTES: Routes = [
  { path: '', component: MovieListPage },
  { path: 'movie/:id', component: MovieDetailPage }
];
