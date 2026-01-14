import { Component, computed, inject, input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { StyleClassModule } from 'primeng/styleclass';
import { AppconfigurationComponent } from '../appconfiguration/appconfiguration.component';
import { LayoutService } from '../../../../core/services/layout.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-app-floatingconfigurator',
  imports: [ButtonModule, StyleClassModule, AppconfigurationComponent, CommonModule],
  templateUrl: './app-floatingconfigurator.component.html',
  styleUrl: './app-floatingconfigurator.component.css',
})
export class AppFloatingconfiguratorComponent {
  LayoutService = inject(LayoutService);

  float = input<boolean>(true);

  isDarkTheme = computed(() => this.LayoutService.layoutConfig().darkTheme);

  toggleDarkMode() {
    this.LayoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  }
}
