import { Component, OnInit } from '@angular/core';
import { CategoriaService } from '../../categorias/servicios/categoria.service';
import { ServicioService } from '../servicios/servicio.service';
import { Categoria } from '../../categorias/modelos/categoria';
import { Servicio } from '../modelos/servicio';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent implements OnInit {

  categorias: Categoria[] = [];
  serviciosFiltrados: Servicio[] = []; // Solo servicios de la categoría seleccionada
  categoriaSeleccionada?: Categoria;

  constructor(
    private categoriaService: CategoriaService,
    private servicioService: ServicioService
  ) {}

  ngOnInit(): void {
    // Cargamos categorías
    this.categoriaService.getCategorias().subscribe(cats => {
      this.categorias = cats;
      if (cats.length > 0) {
        this.categoriaSeleccionada = cats[0];
        this.cargarServiciosPorCategoria(this.categoriaSeleccionada.id!);
      }
    });
  }

  // Cargar servicios de la categoría seleccionada directamente desde el backend
  cargarServiciosPorCategoria(idCategoria: number): void {
    this.servicioService.getServiciosPorCategoria(idCategoria).subscribe(servs => {
      // Solo servicios disponibles
      this.serviciosFiltrados = servs.filter(s => s.disponible);
    });
  }

  // Cuando el usuario hace clic en una categoría
  seleccionarCategoria(cat: Categoria): void {
    this.categoriaSeleccionada = cat;
    this.cargarServiciosPorCategoria(cat.id!);
  }

  // Ruta donde se sirven las imágenes en el backend
  getImagenUrl(servicio: Servicio): string {
    return `http://localhost:5000/uploads/imagenesServicios/${servicio.imagen}`;
  }

}
