import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories/categories.service';
import { log } from 'console';
import { Category } from '../../../../core/models/category.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-populer-categories',
  imports: [CarouselModule],
  templateUrl: './populer-categories.component.html',
  styleUrl: './populer-categories.component.css',
})
export class PopulerCategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  categorieslist: Category[] = [];

  categoryOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    navSpeed: 700,
    navText: ['prev', 'next'],
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      740: {
        items: 3,
      },
      940: {
        items: 4,
      },
    },
    nav: true,
  };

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
