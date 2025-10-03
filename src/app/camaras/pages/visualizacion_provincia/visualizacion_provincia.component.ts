import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CamarasProvinciaService } from '../../services/camaras-provincia.service';
import { CamarasListProvinciaComponent } from "../../components/camaras-list-provincia/camaras-list-provincia.component";
import { BotonesSuperioresComponent } from "../../components/botones-superiores/botones-superiores.component";


@Component({
  selector: 'app-visualizacion',
  imports: [CamarasListProvinciaComponent, BotonesSuperioresComponent],
  templateUrl: './visualizacion_provincia.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class VisualizacionComponent {

//lo uso para el título
  provinciasUrl = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['provincia'])
    )
  );

  camaraServiceProvincia = inject(CamarasProvinciaService);

  rutaBtnVolver = "/camaras/provincias";
}
