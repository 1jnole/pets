import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PageLayout } from '../../shared/ui/page-layout/page-layout';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, TranslatePipe, PageLayout],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
