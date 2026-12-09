import { Component, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

export type NavTarget = 'about' | 'work';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule],
  templateUrl: './toolbar.component.html',
})
export class ToolbarComponent {
  readonly navigate = output<NavTarget>();

  onNavigate(target: NavTarget): void {
    this.navigate.emit(target);
  }
}
