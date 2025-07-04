import { Gif } from '../interfaces/gif.interface';
import { GiphyItem } from '../interfaces/giphy.interface';

export class GiffMapper {
  static mapGiphyItemGif(item: GiphyItem): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    };
  }

  static mapGiphyItemsToGifArray(item: GiphyItem[]): Gif[] {
    return item.map(this.mapGiphyItemGif);
  }
}
