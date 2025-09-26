import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Featurette {
  title: string;
  subtitle: string;
  description: string;
  image: string; // URL o base64
  imageOnLeft: boolean; // true = imagen a la izquierda, false = imagen a la derecha
}

@Component({
  selector: 'app-featurettes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './featurettes.html',
  styleUrls: ['./featurettes.css']
})
export class Featurettes {

  featurettes: Featurette[] = [
    {
      title: 'Navidad',
      subtitle: 'Un momento para compartir',
      description: 'In reprehenderit sit mollit tempor ea nisi.',
      image: 'https://images.unsplash.com/photo-1511268011861-691ed210aae8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageOnLeft: false
    },
    {
      title: 'Oh yeah, it’s that good.',
      subtitle: 'See for yourself.',
      description: 'Another featurette! Of course. More placeholder content here to give you an idea of how this layout would work with some actual real-world content in place.',
      image: 'https://plus.unsplash.com/premium_photo-1661766896016-16e307246d5d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageOnLeft: true
    },
    {
      title: 'And lastly, this one.',
      subtitle: 'Checkmate.',
      description: 'And yes, this is the last block of representative placeholder content. Simply here to give you a better view of what this would look like with actual content.',
      image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageOnLeft: false
    }
  ];
}
