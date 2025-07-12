import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-gif-history',
  standalone: true,
  imports: [],
  templateUrl: './gif-history.component.html',
})
export default class GifHistoryComponent {
  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map((params) => params['query'] ?? 'empty query')
    )
  );
}
