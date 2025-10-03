import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Provincia } from '../../interfaces/camaras.interfaces';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-camara-list-elemento-provincia',
  imports: [CommonModule, RouterLink],
  templateUrl: './camaras-list-elemento-provincia.component.html',
})
export class CamaraListElementoProvinciaComponent {

  imagenUrl_provincia = input.required<string>();
  nombreConcello_provincia = input.required<string>();
  nombreCamara_provincia = input.required<string>();
  fechaUltimaActualizacion_provincia = input.required<Date>();
  provincia_provincia = input.required<Provincia>();
  identificador = input.required<number>();

  provinciasUrl = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['provincia'])
    )
  );

}
