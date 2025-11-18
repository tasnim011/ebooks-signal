import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EbooksService } from '../../services/ebook.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  service = inject(EbooksService);
  ebooks = this.service.ebooks;

  deleteBook(id: number) {
    const ok = confirm("Êtes-vous sûr de vouloir supprimer ce livre ?");
    if (ok) {
      this.service.deleteBook(id);
    }
  }
}
