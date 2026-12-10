import { Component, input } from '@angular/core';
import { StoreLink } from '../../models/project.model';

@Component({
  selector: 'app-store-links',
  templateUrl: './store-links.component.html',
})
export class StoreLinksComponent {
  readonly links = input.required<StoreLink[]>();
}
