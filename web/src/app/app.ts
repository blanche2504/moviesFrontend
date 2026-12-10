import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { Logout } from './components/auth/logout/logout';

@Component({
  imports: [RouterOutlet, RouterLink, Logout],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('web');

  isUserLogged(): boolean {
    return !!localStorage.getItem('token');
  }
}
