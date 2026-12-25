import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'yeomin-read',
  styleUrl: './yeomin-read.scss',
  templateUrl: './yeomin-read.html',
})
export default class YeominRead {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
