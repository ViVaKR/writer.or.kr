import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'account-create',
  styleUrl: './account-create.scss',
  templateUrl: './account-create.html',
})
export default class AccountCreate { }
