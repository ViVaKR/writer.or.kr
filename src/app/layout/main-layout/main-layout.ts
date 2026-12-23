import { Component } from '@angular/core';
import { MATERIAL_COMMON } from '../../modules/angular-material-modules';
import { SplitAreaComponent, SplitComponent } from 'angular-split';
@Component({
  imports: [
    ...MATERIAL_COMMON,
    SplitComponent,
    SplitAreaComponent
  ],
  selector: 'main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout { }
