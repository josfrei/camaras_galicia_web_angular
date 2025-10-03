import { Component, effect, inject } from '@angular/core';
import { CamaraFavoritosService } from '../../services/camaras-favoritas.service';
import { CamarasListFavoritosComponent } from "../../components/camaras-list-favoritos/camaras-list-favoritos.component";

@Component({
  selector: 'app-favoritos-page',
  imports: [CamarasListFavoritosComponent],
  templateUrl: './favoritos-page.component.html',
})
export default class FavoritosPageComponent {

  camaraServiceFavorita = inject(CamaraFavoritosService);

}
