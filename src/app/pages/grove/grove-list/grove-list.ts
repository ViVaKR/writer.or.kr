import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'grove-list',
  styleUrl: './grove-list.scss',
  templateUrl: './grove-list.html',
})
export default class GroveList {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
