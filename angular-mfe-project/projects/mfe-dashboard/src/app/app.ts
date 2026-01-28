import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  cards = [
    { title: 'Total Users', value: '12,345', color: '#3f51b5' },
    { title: 'Revenue', value: '$98,765', color: '#4caf50' },
    { title: 'Orders', value: '1,234', color: '#ff9800' },
    { title: 'Growth', value: '+23%', color: '#e91e63' },
  ];
}
