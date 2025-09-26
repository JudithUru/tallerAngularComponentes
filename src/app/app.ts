import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { Carrusel } from './components/carrusel/carrusel';
import { Featurettes} from './components/featurettes/featurettes';
import { CardsRow } from './components/cards-row/cards-row';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Navbar,
    Carrusel,
    Featurettes,
    CardsRow
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {
  title = 'mi-proyecto';
}


