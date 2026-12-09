import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-footer',
  imports: [MatButtonModule],
  templateUrl: './footer.component.html',
  host: { class: 'block' },
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
}
