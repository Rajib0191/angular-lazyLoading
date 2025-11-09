import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Login } from './components/login/login';
import { ForgotPassword } from './components/forgot-password/forgot-password';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [Login, ForgotPassword],
  imports: [CommonModule, AuthRoutingModule, SharedModule],
})
export class AuthModule {}
