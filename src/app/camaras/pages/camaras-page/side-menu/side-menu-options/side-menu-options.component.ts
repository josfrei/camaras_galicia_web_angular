import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption{
  label: string;
  subLabel:string;
  route:string;
  icon: string;
}

@Component({
  selector: 'app-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
})
export class SideMenuOptionsComponent {
  menuOptions:MenuOption[] = [
    {
      icon: 'fa-solid fa-video',
      label: 'Cámaras',
      subLabel: 'Listado de cámaras',
      route: '/camaras/lista-camaras'
    },
    {
      icon: 'fa-solid fa-mountain-city',
      label: 'Provincias',
      subLabel: 'Cámaras por provincias',
      route: '/camaras/provincias'
    },
    {
      icon: 'fa-solid fa-heart',
      label: 'Favoritos',
      subLabel: 'Cámaras favoritas',
      route: '/camaras/favoritos'
    }
  ]


}
