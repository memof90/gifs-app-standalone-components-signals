import { Component, inject, input, Input, signal } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { GifService } from '../../services/gifs.service';
@Component({
  selector: 'app-trending-page',
  standalone: true,
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html'
})
export default class TrendingComponent {
  gifsService = inject(GifService);
 }
