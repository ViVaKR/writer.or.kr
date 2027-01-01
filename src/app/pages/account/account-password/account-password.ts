import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout,
  ],
  selector: 'viv-account-password',
  styleUrl: './account-password.scss',
  templateUrl: './account-password.html',
})
export default class AccountPassword { }
