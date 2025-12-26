import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CategoryComponent } from './category-component/category-component';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CategoryComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = signal('firstApp');
}


