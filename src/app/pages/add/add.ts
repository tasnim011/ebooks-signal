import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EbooksService } from '../../services/ebook.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add.html',
  styleUrls: ['./add.css']
})
export class Add {
  service = inject(EbooksService);
  router = inject(Router);

  newBook = {
    id: 0,
    title: '',
    author: '',
    price: 0
  };

  addBook() {
    this.newBook.id = Date.now(); 
    this.service.addBook(this.newBook);
    this.router.navigate(['/']); 
}
