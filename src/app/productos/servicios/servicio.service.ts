import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Servicio } from '../modelos/servicio';
import { catchError, Observable, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { ErrorRetornado } from '../../excepciones/errorRetornado';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  
  private httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  private urlEndPoint: string = 'http://localhost:5000/api/servicios';

  constructor(private http: HttpClient) { }

  getServicios(): Observable<Servicio[]> {
    console.log("Listando servicios desde el servicio Angular");
    return this.http.get<Servicio[]>(this.urlEndPoint);
  }

  //  Crear servicio (con imagen)
  create(servicio: Servicio): Observable<Servicio> {
    console.log("Creando servicio con imagen desde Angular");

    const formData = new FormData();
    formData.append('nombre', servicio.nombre);
    formData.append('descripcion', servicio.descripcion);
    formData.append('precio', servicio.precio.toString());
    formData.append('tiempoDuracion', servicio.tiempoDuracion.toString());
    formData.append('disponible', servicio.disponible ? 'true' : 'false');

    if (servicio.objCategoria) {
      formData.append('categoriaId', servicio.objCategoria.id!.toString());
    }

    //  importante: asegurar que se envía el archivo como tipo File, no string
    if (servicio.imagenSubida instanceof File) {
      formData.append('imagen', servicio.imagenSubida, servicio.imagenSubida.name);
    }
    if (servicio.barberosAsignados && servicio.barberosAsignados.length > 0) {
      servicio.barberosAsignados.forEach(barbero => {
        formData.append('barberosAsignados', barbero);
      });
    }
  
    

    return this.http.post<Servicio>(this.urlEndPoint, formData).pipe(
      catchError(this.handleError)
    );
  }

  //  Actualizar servicio (imagen opcional)
  update(servicio: Servicio): Observable<Servicio> {
    console.log("Actualizando servicio de barbería", servicio);

    const formData = new FormData();
    formData.append('nombre', servicio.nombre);
    formData.append('descripcion', servicio.descripcion);
    formData.append('precio', servicio.precio.toString());
    formData.append('tiempoDuracion', servicio.tiempoDuracion.toString());
    formData.append('disponible', servicio.disponible.toString());

    if (servicio.objCategoria) {
      formData.append('categoriaId', servicio.objCategoria.id!.toString());
    }

    if (servicio.imagenSubida instanceof File) {
      formData.append('imagen', servicio.imagenSubida, servicio.imagenSubida.name);
    }

    if (servicio.barberosAsignados && servicio.barberosAsignados.length > 0) {
      servicio.barberosAsignados.forEach((barbero, index) => {
        formData.append(`barberosAsignados`, barbero);
      });
    }

    return this.http.put<Servicio>(`${this.urlEndPoint}/${servicio.id}`, formData).pipe(
      catchError(this.handleError)
    );
  }

  deleteServicio(id: number): Observable<void> {
    console.log("Eliminando servicio de barbería desde el servicio Angular");
    return this.http.delete<void>(`${this.urlEndPoint}/${id}`, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)  
    ); 
  }

  getServicioById(id: number): Observable<Servicio> {
    console.log("Obteniendo servicio con ID:", id);
    return this.http.get<Servicio>(`${this.urlEndPoint}/${id}`);
  }

  getServiciosPorCategoria(idCategoria: number): Observable<Servicio[]> {
  console.log(`Listando servicios de la categoría ${idCategoria} desde el servicio Angular`);
  return this.http.get<Servicio[]>(`${this.urlEndPoint}/categoria/${idCategoria}`).pipe(
    catchError(this.handleError)
  );
}

  private handleError(error: HttpErrorResponse) {
    if (error.status === 400 || error.status === 404) { 
      const mensajeError = error.error?.mensaje || 'Error desconocido';
      console.error("Error HTTP:", mensajeError);
      
      Swal.fire({
        icon: 'error',
        title: '¡Error!',
        text: mensajeError, 
        confirmButtonText: 'Cerrar'
      });

      return throwError(() => new Error(mensajeError));
    } else {      
      return throwError(() => new Error('Ocurrió un error inesperado.'));
    }
  }
}
