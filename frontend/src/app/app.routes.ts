import { Routes } from '@angular/router';
import { EscalaComponent } from './pages/escala/escala';

export const routes: Routes = [
  { path: 'escala', component: EscalaComponent },
  { path: '', redirectTo: 'escala', pathMatch: 'full' }
];