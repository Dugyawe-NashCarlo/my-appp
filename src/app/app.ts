import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Homecomponent } from './homecomponent/homecomponent';
import { UserInteractioncomponent } from './user-interactioncomponent/user-interactioncomponent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Homecomponent, UserInteractioncomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
