import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  username = '';
  password = '';
  message = '';

  onLogin() {
    if (this.username && this.password) {
      // Emit custom event for shell to listen
      this.message = `Welcome, ${this.username}!`;
    }
  }
}
