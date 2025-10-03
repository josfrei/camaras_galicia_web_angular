import { Component, input } from '@angular/core';
import { CamarasListElementoComponent } from "../camaras-list-elemento/camaras-list-elemento.component";
import { Camara } from '../../interfaces/camara.interface';

@Component({
  selector: 'camaras-list',
  imports: [CamarasListElementoComponent],
  templateUrl: './camaras-list.component.html',
})
export class CamarasListComponent {
  camaras = input.required<Camara[]>();
 }
