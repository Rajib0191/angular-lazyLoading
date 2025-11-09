import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClaimRoutingModule } from './claim-routing-module';
import { NewClaim } from './components/new-claim/new-claim';
import { ClaimList } from './components/claim-list/claim-list';
import { ClaimDetails } from './components/claim-details/claim-details';

@NgModule({
  declarations: [NewClaim, ClaimList, ClaimDetails],
  imports: [CommonModule, ClaimRoutingModule],
})
export class ClaimModule {}
