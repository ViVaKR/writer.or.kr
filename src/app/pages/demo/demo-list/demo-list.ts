import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'demo-list',
  styleUrl: './demo-list.scss',
  templateUrl: './demo-list.html',
})
export default class DemoList { }
