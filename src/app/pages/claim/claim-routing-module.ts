import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewClaim } from './components/new-claim/new-claim';
import { ClaimList } from './components/claim-list/claim-list';
import { ClaimDetails } from './components/claim-details/claim-details';

const routes: Routes = [
  {
    path: 'new-claim',
    component: NewClaim,
  },
  {
    path: 'claim-list',
    component: ClaimList,
  },
  {
    path: 'claim-details',
    component: ClaimDetails,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClaimRoutingModule {}
