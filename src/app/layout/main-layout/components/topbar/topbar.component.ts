import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from 'src/app/core/services/layout.service';
import { AppconfigurationComponent } from '../appconfiguration/appconfiguration.component';

@Component({
  selector: 'app-topbar',
  imports: [CommonModule, RouterModule, StyleClassModule, AppconfigurationComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
})
export class TopbarComponent {
  public layoutService = inject(LayoutService);
  items!: MenuItem[];

  constructor() {
    // Define topbar menu items
  }

  toggleDarkMode() {
    this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  }
}
