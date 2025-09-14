import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { Category } from '../../core/models/category.interface';
import { Highlight } from '../../shared/directives/highlight';
import { Popup } from '../../shared/directives/popup';

@Component({
  selector: 'app-categories',
  imports: [Highlight, Popup],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  categorieslist: Category[] = [];

  ngOnInit(): void {
    this.getallcategoriesdata();
  }

  getallcategoriesdata(): void {
    this.categoriesService.getallcategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.categorieslist = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
