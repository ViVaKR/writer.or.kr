import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-account-nirvana',
  styleUrl: './account-nirvana.scss',
  templateUrl: './account-nirvana.html',
})
export default class AccountNirvana {
}
