import { Component } from '@angular/core';

@Component({
  selector: 'app-homecomponent',
  imports: [],
  templateUrl: './homecomponent.html',
  styleUrl: './homecomponent.css',
})
export class Homecomponent {
  appTitle: string = 'Welcome to Angular 20'; 
  userImageUrl: string = 'assets/images/user-avatar.png';  
  isHighlighted: boolean = true; 
  currentDate: Date = new Date();
 
}
