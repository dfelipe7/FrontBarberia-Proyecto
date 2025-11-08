import { Component } from '@angular/core';
import { Servicio } from '../modelos/servicio';
import { ServicioService } from '../servicios/servicio.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
import { Categoria } from '../../categorias/modelos/categoria';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../categorias/servicios/categoria.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-form-actualizar',
  standalone: true,
  imports: [FormsModule, CommonModule, SweetAlert2Module, HttpClientModule, RouterModule],
  templateUrl: './form-actualizar.component.html',
  styleUrl: './form-actualizar.component.css'
})
export class FormActualizarComponent {

  public servicio: Servicio = new Servicio();
  public categorias: Categoria[] = [];
  public titulo: string = "Actualizar Servicio";
  public barberosDisponibles: string[] = ["Juan", "Pedro", "Luis", "Andrés"];
  selectedFile: File | null = null;

  public previewImage: string | ArrayBuffer | null = null;




  constructor(
    private servicioService: ServicioService,
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const servicioId = this.route.snapshot.paramMap.get('id');

    this.categoriaService.getCategorias().subscribe(categorias => {
      this.categorias = categorias;

      if (servicioId) {
        this.servicioService.getServicioById(+servicioId).subscribe(servicio => {
          this.servicio = servicio;
          this.servicio.barberosAsignados = this.servicio.barberosAsignados || [];

          if (servicio.objCategoria) {
            this.servicio.objCategoria = this.categorias.find(cat => cat.id === servicio.objCategoria?.id) || null;
          }
        });
      }
    });
  }

  //Maneja selección/deselección de barberos
  toggleBarbero(barbero: string, event: any): void {
    const checked = event.target.checked;
    if (checked) {
      if (!this.servicio.barberosAsignados.includes(barbero)) {
        this.servicio.barberosAsignados.push(barbero);
      }
    } else {
      this.servicio.barberosAsignados = this.servicio.barberosAsignados.filter(b => b !== barbero);
    }
  }

 /* //  Captura nueva imagen
  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      this.servicio.imagenSubida = this.selectedFile;
    }
  }*/

  onFileSelected(event: any): void {
  const file = event.target.files[0];
  if (file) {
    this.servicio.imagenSubida = file;

    const reader = new FileReader();
    reader.onload = () => this.previewImage = reader.result;
    reader.readAsDataURL(file);
  }
}

  public actualizarServicio(): void {
    console.log("Actualizando servicio de barbería", this.servicio);

    this.servicioService.update(this.servicio).subscribe(
      response => {
        Swal.fire('Actualizado', 'El servicio fue actualizado correctamente', 'success');
        this.router.navigate(['/productos/listarServicio']);
      },
      error => {
        Swal.fire('Error', 'No se pudo actualizar el servicio', 'error');
        console.error(error);
      }
    );
  }
}
