import { Component, input } from '@angular/core';

@Component({
  selector: 'app-project-label',
  standalone: true,
  templateUrl: './project-label.component.html',
})
export class ProjectLabelComponent {
  readonly text = input.required<string>();
}
