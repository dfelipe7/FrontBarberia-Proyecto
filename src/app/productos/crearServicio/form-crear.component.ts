import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';
import { HttpClientModule } from '@angular/common/http';

import { Servicio } from '../modelos/servicio';
import { Categoria } from '../../categorias/modelos/categoria';
import { CategoriaService } from '../../categorias/servicios/categoria.service';
import { ServicioService } from '../servicios/servicio.service';  

@Component({
  selector: 'app-form-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SweetAlert2Module, HttpClientModule],
  templateUrl: './form-crear.component.html',
  styleUrls: ['./form-crear.component.css']
})
export class FormCrearComponent {
  public servicio:Servicio = new Servicio();
  public categorias: Categoria[] = [];
  public barberosDisponibles: string[] = ["Juan", "Pedro", "Luis", "Andrés"];

  public titulo:string = "Crear Nuevo Servicio";

  constructor(private servicioService: ServicioService, private categoriaService: CategoriaService, private router: Router) {}
  

  ngOnInit(): void {
    this.servicio.objCategoria=null;
    this.servicio.disponible = true; // Establecer valor inicial explícito
    this.categoriaService.getCategorias().subscribe(
      categorias => {
        this.categorias = categorias;
      },
      error => {
        console.error('Error al cargar las categorías:', error);
      }
    );

  }

  public crearServicio()
  {
    console.log("Creando servicio de barberia");
    console.log("Estado del servicio antes de crear:", this.servicio.disponible); // Para debugging

    this.servicioService.create(this.servicio).subscribe(
      {
        next:(respose)=>{
          console.log(this.servicio);
          this.router.navigate(['/productos/listarServicio']);
          Swal.fire('Nuevo Servicio', `Servicio ${this.servicio.nombre} creado con éxito`, 'success');
      },
      error:(err)=>{
        console.error('Error al crear el servicio:', err.message);
  }
    });
  }
}
