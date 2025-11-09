import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./pages/auth/auth-module').then((m) => m.AuthModule),
  },
  {
    path: 'claim',
    loadChildren: () => import('./pages/claim/claim-module').then((m) => m.ClaimModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
