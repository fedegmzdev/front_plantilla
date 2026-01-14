import { Component } from '@angular/core';
import { MenuitemComponent } from '../menuitem/menuitem.component';

@Component({
  selector: 'app-menu',
  imports: [MenuitemComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  model: any[] = [
    {
      label: 'Home',
      items: [
        {
          label: 'Dashboard',
          icon: 'pi pi-fw pi-home',
          routerLink: ['/dashboard'],
        },
      ],
    },
    {
      label: 'UI Components',
      items: [
        {
          label: 'Form Layout',
          icon: 'pi pi-fw pi-id-card',
        },
        {
          label: 'Input',
          icon: 'pi pi-fw pi-check-square',
        },
      ],
    },
    {
      label: 'Pages',
      items: [
        {
          label: 'Login',
          icon: 'pi pi-fw pi-sign-in',
          routerLink: ['/auth/login'],
        },
        {
          label: 'Register',
          icon: 'pi pi-fw pi-user-plus',
          routerLink: ['/auth/register'],
        },
      ],
    },
  ];
}
