import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AppFloatingconfiguratorComponent } from '../../../../layout/main-layout/components/floatingconfiguration/app-floatingconfigurator.component';
import { LayoutService } from '../../../../core/services/layout.service';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    RouterModule,
    CommonModule,
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    PasswordModule,
    RippleModule,
    AppFloatingconfiguratorComponent,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  layoutService = inject(LayoutService);
  email = '';
  password = '';
  checked = false;
}
