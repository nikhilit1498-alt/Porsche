import { Routes } from '@angular/router';
import { HelloPorscheComponent } from './hello-porsche/hello-porsche';

export const routes: Routes = [
  { path: '', redirectTo: 'hello-porsche', pathMatch: 'full' },
  { path: 'hello-porsche', component: HelloPorscheComponent }
];