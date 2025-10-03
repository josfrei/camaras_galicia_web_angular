import { Component, inject } from '@angular/core';
import { CamarasProvinciaService } from '../../services/camaras-provincia.service';
import { CamaraIndividualComponent } from "../../components/camara-individual/camara-individual.component";

@Component({
  selector: 'app-cam',
  imports: [CamaraIndividualComponent],
  templateUrl: './cam.component.html',
})
export default class CamComponent {
  camaraIndividualService = inject(CamarasProvinciaService);

}
