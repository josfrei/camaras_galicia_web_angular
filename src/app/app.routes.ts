import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'camaras',
    loadComponent: () => import('./camaras/pages/camaras-page/camaras-page.component'),
    children: [
      {
        path: 'lista-camaras',
        loadComponent: () => import('./camaras/pages/lista-camaras-page/lista-camaras-page.component'),
      },
      {
        path: 'provincias',
        loadComponent: () => import('./camaras/pages/provincias-page/provincias-page.component'),
      },
      {
        path: 'favoritos',
        loadComponent: () => import('./camaras/pages/favoritos-page/favoritos-page.component'),
      },
      {
        path: 'visualizacion/:provincia',
        loadComponent: () => import('./camaras/pages/visualizacion_provincia/visualizacion_provincia.component'),
      },
      {
        path: 'cam/:identificador',
        loadComponent: () => import('./camaras/pages/cam/cam.component'),
      },
      {
        path: '**',
        redirectTo: 'lista-camaras'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'camaras'
  }


];
