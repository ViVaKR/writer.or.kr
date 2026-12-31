import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'guide-list',
  styleUrl: './guide-list.scss',
  templateUrl: './guide-list.html',
})
export default class GuideList {
  title = Paths.Guide.ko;
  color = Paths.Guide.color;
}
