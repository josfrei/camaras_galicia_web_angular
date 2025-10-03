import { Provincia } from "./camaras.interfaces";

export interface Camara {
  id: number;
  concello: string;
  url: string;
  nomeCamara: string;
  fechaUltimaAct: Date;
  provincia: Provincia;
}
