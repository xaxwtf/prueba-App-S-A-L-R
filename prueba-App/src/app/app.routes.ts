import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'splash',
    loadComponent:()=>import('./splash-scream/splash-scream.component').then((m)=> m.SplashScreamComponent)
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'usuario',
    loadComponent: () => import('./usuario/usuario.component').then((m) => m.UsuarioComponent),
  },
  {
    path: 'registro',
    loadComponent: ()=> import('./registro/registro.component').then((m)=> m.RegistroComponent)
  },
  {
    path: 'test',
    loadComponent: ()=> import('./registro/registro.component').then((m)=> m.RegistroComponent)
  },
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },
];
