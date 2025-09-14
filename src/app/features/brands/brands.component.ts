import { Component, inject, OnInit } from '@angular/core';
import { BrandsService } from '../../core/services/brands/brands.service';
import { Brands } from '../../core/models/brands.interface';
import { NgxPaginationModule } from 'ngx-pagination';
import { Highlight } from '../../shared/directives/highlight';
import { Popup } from '../../shared/directives/popup';

@Component({
  selector: 'app-brands',
  imports: [NgxPaginationModule, Highlight, Popup],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);
  brandslist: Brands[] = [];
  pageSize!: number;
  p!: number;
  total!: number;

  ngOnInit(): void {
    this.getallbrands();
  }

  getallbrands(pageno: number = 1): void {
    this.brandsService.getallbrands(pageno).subscribe({
      next: (res) => {
        console.log(res);
        this.brandslist = res.data;
        this.pageSize = res.metadata.limit;
        this.p = res.metadata.currentPage;
        this.total = res.results;
      },
    });
  }
}
