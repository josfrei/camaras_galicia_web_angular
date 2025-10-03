import { Component, computed, effect, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-camaras-list-favoritos-elemento',
  imports: [RouterLink],
  templateUrl: './camaras-list-favoritos-elemento.component.html',
})
export class CamarasListFavoritosElementoComponent {

  imagenUrl_favorito = input.required<string>();
  nombreConcello_favorito = input.required<string>();
  nombreCamara_favorito = input.required<string>();
  identificador_favorito = input.required<number>();

 }
