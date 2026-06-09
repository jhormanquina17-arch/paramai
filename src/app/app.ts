import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Formulario } from './formulario/formulario';
import { Listarmedico } from './listarmedico/listarmedico';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Formulario,Listarmedico],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('post');
}
