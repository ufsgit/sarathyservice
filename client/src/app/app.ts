import { Component, signal } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentUrl = '';

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentUrl = event.url;
    });
  }

  isLoginPage(): boolean {
    return this.currentUrl === '/login' || this.currentUrl === '/';
  }
}
