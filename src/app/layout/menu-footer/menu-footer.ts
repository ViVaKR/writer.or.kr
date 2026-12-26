import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'menu-footer',
  styleUrl: './menu-footer.scss',
  templateUrl: './menu-footer.html',
})
export class MenuFooter {
  readonly year = new Date().getFullYear();
  readonly menus = [
    { url: 'Grove', label: '글숲' },
    { url: 'Gapan', label: '가판' },
    { url: 'Gugung', label: '구궁' },
    { url: 'Yeomin', label: '여민' },
    { url: 'Baduk', label: '바둑' },
  ];
}
