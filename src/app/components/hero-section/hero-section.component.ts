import { Component, output } from '@angular/core';
import { NavTarget, ToolbarComponent } from '../../shared/toolbar/toolbar.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [ToolbarComponent],
  templateUrl: './hero-section.component.html',
  host: { class: 'block' },
})
export class HeroSectionComponent {
  readonly navigate = output<NavTarget>();
}
