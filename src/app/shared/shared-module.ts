import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from './sharedComponents/card/card';
import { Modal } from './sharedComponents/modal/modal';

@NgModule({
  declarations: [Card, Modal],
  imports: [CommonModule],
  exports: [Card, Modal],
})
export class SharedModule {}
