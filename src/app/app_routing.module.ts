import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { DescobrirPage } from './descobrir/descobrir.page';

const routes: Routes = [
  { path: '', redirectTo: 'descobrir', pathMatch: 'full' },
  { path: 'descobrir', component: DescobrirPage },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
