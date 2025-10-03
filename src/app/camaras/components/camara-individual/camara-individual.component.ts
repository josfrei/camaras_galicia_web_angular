import { Component, inject, input } from '@angular/core';
import { Camara } from '../../interfaces/camara.interface';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { DatosCamIndivComponent } from '../datos-cam-indiv/datos-cam-indiv.component';

@Component({
  selector: 'app-camara-individual',
  imports: [DatosCamIndivComponent],
  templateUrl: './camara-individual.component.html',
})
export class CamaraIndividualComponent {
  camara_individual = input.required<Camara[]>();
}
