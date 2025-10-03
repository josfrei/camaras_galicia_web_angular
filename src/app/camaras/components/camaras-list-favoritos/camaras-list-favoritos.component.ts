import { Component, effect, input } from '@angular/core';
import { Camara } from '../../interfaces/camara.interface';
import { CamarasListFavoritosElementoComponent } from "../camaras-list-favoritos-elemento/camaras-list-favoritos-elemento.component";
import { CamarasFavoritas } from '../../interfaces/camaras-favoritas';

@Component({
  selector: 'app-camaras-list-favoritos',
  imports: [CamarasListFavoritosElementoComponent],
  templateUrl: './camaras-list-favoritos.component.html',
})
export class CamarasListFavoritosComponent {
  camaras_favoritos = input.required<CamarasFavoritas[]>();
 }
