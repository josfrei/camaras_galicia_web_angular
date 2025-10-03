import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-botones-superiores',
  imports: [RouterLink],
  templateUrl: './botones-superiores.component.html',
})
export class BotonesSuperioresComponent {
  rutaLink = input.required<string>();

}
