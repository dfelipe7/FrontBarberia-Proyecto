import { Categoria } from "../../categorias/modelos/categoria";

export class Servicio {
  id!: number;
  nombre!: string;
  descripcion!: string;
  precio!: number;
  tiempoDuracion!: number;
  disponible: boolean=true;

  imagen!: string;              //  usada para mostrar la imagen guardada
  imagenSubida?: File | null;   //  usada para subir una nueva imagen

  barberosAsignados: string[] = [];
  objCategoria: Categoria | null = null;
}
