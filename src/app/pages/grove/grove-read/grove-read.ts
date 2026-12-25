import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'grove-read',
  styleUrl: './grove-read.scss',
  templateUrl: './grove-read.html',
})
export default class GroveRead {
  title = Paths.Grove.ko;
  color = Paths.Grove.color;
}
