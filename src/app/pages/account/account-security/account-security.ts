import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-account-security',
  styleUrl: './account-security.scss',
  templateUrl: './account-security.html',
})
export default class AccountSecurity { }
