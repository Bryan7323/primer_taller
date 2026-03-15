import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  tareas: string[] = [];

  agregar(input: HTMLInputElement) {
    const texto = input.value;

    if (texto.trim() !== '') {
      this.tareas.push(texto);
      input.value = '';
    }
  }

}