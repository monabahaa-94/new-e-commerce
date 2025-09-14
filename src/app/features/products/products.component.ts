import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { Products } from '../../core/models/products/products.interface';
import { ProductsService } from '../../core/services/products/products.service';
import { NgxPaginationModule } from 'ngx-pagination';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { FormsModule, ɵInternalFormsSharedModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CardComponent, NgxPaginationModule, SearchPipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  productlist: Products[] = [];
  pageSize!: number;
  p!: number;
  total!: number;
  text: string = '';
  ngOnInit(): void {
    this.getallproductdata();
  }

  getallproductdata(pageno: number = 1): void {
    this.productsService.getallproducts(pageno).subscribe({
      next: (res) => {
        console.log(res.data);
        this.productlist = res.data;
        this.pageSize = res.metadata.limit;
        this.p = res.metadata.currentPage;
        this.total = res.results;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  // pageChanged(page: number): void {
  //   this.getallproductdata(page);
  // }
}
