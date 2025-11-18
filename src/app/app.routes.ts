import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./pages/add/add').then(m => m.Add)
}
  ,{
  path: 'edit/:id',
  loadComponent: () =>
    import('./pages/edit/edit').then(m => m.Edit)
}


];
