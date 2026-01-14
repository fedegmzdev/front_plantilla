import { Component, ElementRef, inject } from '@angular/core';
import { MenuComponent } from '../menu/menu.component';

@Component({
  selector: 'app-sidebar',
  imports: [MenuComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  private el = inject(ElementRef);

  constructor() {
    // Sidebar initialization logic can go here
  }
}
