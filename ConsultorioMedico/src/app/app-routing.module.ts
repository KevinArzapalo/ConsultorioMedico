import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadChildren: () => import('./pages/dashboard/dashboard.module').then(m => m.DashboardModule) },
      { path: 'pacientes', loadChildren: () => import('./pages/pacientes/pacientes.module').then(m => m.PacientesModule) },
      { path: 'citas', loadChildren: () => import('./pages/citas/citas.module').then(m => m.CitasModule) }
    ]
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginModule)
  },
  { path: 'consulta', loadChildren: () => import('./pages/consulta/consulta.module').then(m => m.ConsultaModule) },
  { path: 'medicamentos', loadChildren: () => import('./pages/medicamentos/medicamentos.module').then(m => m.MedicamentosModule) },
  { path: 'consultas', loadChildren: () => import('./pages/consultas/consultas.module').then(m => m.ConsultasModule) },
  { path: 'total', loadChildren: () => import('./pages/total/total.module').then(m => m.TotalModule) },
  { path: 'recetaMedica', loadChildren: () => import('./pages/receta-medica/receta-medica.module').then(m => m.RecetaMedicaModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
