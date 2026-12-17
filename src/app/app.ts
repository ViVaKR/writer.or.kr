import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import MenuBar from './pages/menu-bar/menu-bar/menu-bar';
import FooterBar from './pages/footer-bar/footer-bar/footer-bar';

@Component({
  imports: [RouterOutlet, MenuBar, FooterBar],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('writer-or-kr');
}
