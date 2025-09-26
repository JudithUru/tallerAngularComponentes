import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  navItems = [
    { id: 1, label: 'Inicio', link: '#' },
    { id: 2, label: 'Servicios', link: '#servicios' },
    { id: 3, label: 'Contacto', link: '#contacto' },
    { id: 4, label: 'Acerca de', link: '#acerca' }
  ];
}
