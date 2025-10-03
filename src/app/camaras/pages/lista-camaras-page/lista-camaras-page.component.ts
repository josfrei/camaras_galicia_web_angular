import { Component, computed, inject } from '@angular/core';
import { CamarasService } from '../../services/camaras.service';
import { CamarasListComponent } from "../../components/camaras-list/camaras-list.component";


@Component({
  selector: 'app-lista-camaras-page',
  imports: [CamarasListComponent],
  templateUrl: './lista-camaras-page.component.html',
})
export default class ListaCamarasPageComponent {

  camaraService = inject(CamarasService);


}
