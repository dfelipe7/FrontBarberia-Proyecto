import { Routes } from '@angular/router';

import { FormCrearComponent } from './productos/crearServicio/form-crear.component';
import { FormListarComponent } from './productos/listarServicio/form-listar.component';
import { FormActualizarComponent } from './productos/actualizarServicio/form-actualizar.component';
import { CatalogoComponent } from './productos/catalogo/catalogo.component';
import { OfertaComponent } from './ofertas/oferta.component';
import { AyudaComponent } from './ayuda/ayuda.component';
import {CuponesComponent } from  './cupones/cupones.component'; 

export const routes: Routes = [
     {path: '', redirectTo: '/productos/catalogo', pathMatch: 'full'},
    {path: 'productos/crearServicio', component: FormCrearComponent},
    {path: 'productos/listarServicio', component: FormListarComponent},
    {path: 'productos/actualizarServicio/:id', component: FormActualizarComponent},
    { path: 'productos/catalogo', component: CatalogoComponent },
    {path: 'ofertas', component: OfertaComponent},
    {path: 'ayuda', component: AyudaComponent},
    {path: 'cupones', component: CuponesComponent}

];
