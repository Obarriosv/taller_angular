import { Routes } from '@angular/router';
import { SerieList } from './series/serie-list/serie-list';

export const routes: Routes = [
  { path: 'series', component: SerieList },
  { path: '', redirectTo: '/series', pathMatch: 'full' }
];
