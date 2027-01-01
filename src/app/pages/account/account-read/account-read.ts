import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'account-read',
  styleUrl: './account-read.scss',
  templateUrl: './account-read.html',
})
export default class AccountRead { }
