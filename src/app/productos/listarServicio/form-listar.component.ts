import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {SweetAlert2Module} from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';
import { HttpClientModule } from '@angular/common/http';
import { Servicio } from '../modelos/servicio';
import { ServicioService } from '../servicios/servicio.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-form-listar',
  standalone: true,
  imports: [CommonModule,RouterLink,HttpClientModule,SweetAlert2Module],
  templateUrl: './form-listar.component.html',
  styleUrls: ['./form-listar.component.css']
})
export class FormListarComponent {

  servicios: Servicio[] = [];

  constructor(private objServicioService: ServicioService, private router: Router) {}

  ngOnInit(): void {
    this.objServicioService.getServicios().subscribe(
      servicios=>{
        console.log("Listando servicios de la barberia");
        this.servicios=servicios;
      }
    );
  }

  editarServicio(id:number):void{
  this.router.navigate(['/productos/actualizarServicio', id]);

  }

  eliminarServicio(id:number):void{
     Swal.fire({
        title: '¿Desea eliminar el servicio de barberia?',
        text: "La eliminación no se puede revertir",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Confirmar',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          this.objServicioService.deleteServicio(id).subscribe(() => {
            this.servicios = this.servicios.filter(servicio => servicio.id !== id);//actualizar la lista
            Swal.fire(
              'Eliminado',
              'El servicio de barberia ha sido eliminado exitosamente',
              'success'
            );
          });
        }
        else{
          console.log("Eliminación cancelada");
        }
      });

  }


}
