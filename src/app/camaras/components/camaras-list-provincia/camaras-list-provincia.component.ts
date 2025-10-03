import { Component, computed, inject, input } from '@angular/core';
import { Camara } from '../../interfaces/camara.interface';
import { CamaraListElementoProvinciaComponent } from '../camaras-list-elemento-provincia/camaras-list-elemento-provincia.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-camaras-list-provincia',
  imports: [CamaraListElementoProvinciaComponent],
  templateUrl: './camaras-list-provincia.component.html',
})

export class CamarasListProvinciaComponent {
  camaras_provincia = input.required<Camara[]>();

  //obtengo la provincia de la url
  provinciasUrl = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['provincia'])
    )
  );

  //filtro las provincias aquí para que en el html quede más limpio
  // y no aparezcan espacios en blanco
  camarasFiltradas = computed(() =>
    this.camaras_provincia().filter(c => c.provincia === this.provinciasUrl())
  );

}
