import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenuComponent } from "./side-menu/side-menu.component";

@Component({
  selector: 'app-camaras-page',
  imports: [RouterOutlet, SideMenuComponent],
  templateUrl: './camaras-page.component.html',
})
export default class CamarasPageComponent { }
