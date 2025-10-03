import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BotonesProvincias } from '../../interfaces/botones-provincias';

@Component({
  selector: 'app-provincias-page',
  imports: [RouterLink],
  templateUrl: './provincias-page.component.html',
})
export default class ProvinciasPageComponent {
  prov = signal<BotonesProvincias[]>([
    { nombre: 'A Coruña', ruta: '../visualizacion/A Coruña', imagen: 'assets/img/coruna.png' },
    { nombre: 'Lugo', ruta: '../visualizacion/Lugo', imagen: 'assets/img/lugo.png' },
    { nombre: 'Pontevedra', ruta: '../visualizacion/Pontevedra', imagen: 'assets/img/pontevedra.png' },
    { nombre: 'Ourense', ruta: '../visualizacion/Ourense', imagen: 'assets/img/ourense.png' },
  ]);
}
