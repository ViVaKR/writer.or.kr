import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'yeomin-create',
  styleUrl: './yeomin-create.scss',
  templateUrl: './yeomin-create.html',
})
export default class YeominCreate {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
