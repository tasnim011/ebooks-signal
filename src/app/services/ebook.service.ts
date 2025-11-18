import { Injectable, signal } from '@angular/core';
import { Ebook } from '../models/ebook.model';

@Injectable({
  providedIn: 'root'
})
export class EbooksService {
  ebooks = signal<Ebook[]>([
    {id : 1, title : 'Atomic Habits', author : 'James Clear', price : 30},
    {id : 2, title : 'The slight edge', author : 'Jeff Olsen', price : 25}
  ]);
  addBook(book: Ebook) {
    this.ebooks.update(list => [...list, book]);
  }

  getBook(id: number): Ebook | undefined {
    return this.ebooks().find(b => b.id === id);
  }

  deleteBook(id: number) {
    this.ebooks.update(list => list.filter(b => b.id !== id));
  } }
