import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MenuComponent } from './components/menu/menu.component';
import { PrestataireComponent } from './components/prestataire/prestataire.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EquipementComponent } from './components/equipement/equipement.component';
import { AppComponent } from './app.component';
import { UserComponent } from './components/user/user.component';

const routes: Routes = [
  { path: 'home', component: AppComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  {
    path: 'menu', component: MenuComponent, children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'equipement', component: EquipementComponent },
      { path: 'prestataire', component: PrestataireComponent },
      { path: 'user', component: UserComponent },
    ]
  },

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
