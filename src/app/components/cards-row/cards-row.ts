import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CardColumn {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string; 
}

@Component({
  selector: 'app-cards-row',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cards-row.html',
  styleUrls: ['./cards-row.css']
})
export class CardsRow {

  // Datos dinámicos de las columnas
  cards: CardColumn[] = [
    {
      title: 'Gato 1',
      description: 'Un hermoso gato cachorro',
      buttonText: 'Ver detalles »',
      buttonLink: '#',
      image: 'https://images.unsplash.com/photo-1618813576954-a0958e55e403?q=80&w=965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      title: 'Gato 2',
      description: 'Un gato con ojos verdes',
      buttonText: 'Ver detalles »',
      buttonLink: '#',
      image: 'https://plus.unsplash.com/premium_photo-1673967770669-91b5c2f2d0ce?q=80&w=1030&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      title: 'Gato 3',
      description: 'Un gato viendo hacia arriba.',
      buttonText: 'Ver detalles »',
      buttonLink: '#',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ];
}
