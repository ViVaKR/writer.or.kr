import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'yeomin-update',
  styleUrl: './yeomin-update.scss',
  templateUrl: './yeomin-update.html',
})
export default class YeominUpdate {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
