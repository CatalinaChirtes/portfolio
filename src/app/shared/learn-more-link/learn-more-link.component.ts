import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-learn-more-link',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './learn-more-link.component.html',
})
export class LearnMoreLinkComponent {
  readonly url = input.required<string>();
  readonly label = input<string>('LEARN MORE');
  readonly theme = input<'dark' | 'light'>('dark');
}
