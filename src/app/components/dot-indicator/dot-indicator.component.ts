import { Component, input, output } from '@angular/core';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-dot-indicator',
  standalone: true,
  templateUrl: './dot-indicator.component.html',
})
export class DotIndicatorComponent {
  readonly projects = input.required<Project[]>();
  readonly activeIndex = input<number>(-1);
  readonly visible = input<boolean>(false);

  readonly selectProject = output<number>();
}
