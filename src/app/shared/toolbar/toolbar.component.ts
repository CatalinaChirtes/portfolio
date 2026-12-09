import { Component, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

export type NavTarget = 'about' | 'work' | 'contact';

@Component({
  selector: 'app-toolbar',
  imports: [MatToolbarModule, MatButtonModule],
  templateUrl: './toolbar.component.html',
  host: {
    '(window:keydown.escape)': 'closeMenu()',
    '(window:resize)': 'onWindowResize()',
  },
})
export class ToolbarComponent {
  readonly navigate = output<NavTarget>();
  readonly menuOpen = signal(false);

  onNavigate(target: NavTarget): void {
    this.navigate.emit(target);
  }

  openMenu(): void {
    this.menuOpen.set(true);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  onMobileNavigate(target: NavTarget): void {
    this.closeMenu();
    this.navigate.emit(target);
  }

  onWindowResize(): void {
    if (typeof window !== 'undefined' && window.innerWidth > 800 && this.menuOpen()) {
      this.closeMenu();
    }
  }
}
