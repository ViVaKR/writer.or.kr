import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'grove-update',
  styleUrl: './grove-update.scss',
  templateUrl: './grove-update.html',
})
export default class GroveUpdate {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
