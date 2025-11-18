import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EbooksService } from '../../services/ebook.service';
import { Ebook } from '../../models/ebook.model';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.css']
})
export class Edit {

  route = inject(ActivatedRoute);
  router = inject(Router);
  service = inject(EbooksService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  ebook: Ebook = { id: 0, title: '', author: '', price: 0 };

  constructor() {
    const found = this.service.getBook(this.id);

    if (found) {
      this.ebook = { ...found };
    } else {
      this.router.navigate(['/']);
    }
  }

  editEbook() {
    this.service.ebooks.update(list =>
      list.map(b => b.id === this.id ? { ...this.ebook } : b)
    );

    this.router.navigate(['/']);
  }
}
