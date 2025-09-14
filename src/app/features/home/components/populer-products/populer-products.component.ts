import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { Products } from '../../../../core/models/products/products.interface';
import { ProductsService } from '../../../../core/services/products/products.service';

@Component({
  selector: 'app-populer-products',
  imports: [CardComponent],
  templateUrl: './populer-products.component.html',
  styleUrl: './populer-products.component.css',
})
export class PopulerProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  productlist: Products[] = [];

  ngOnInit(): void {
    this.getallproductdata();
  }

  getallproductdata(): void {
    this.productsService.getallproducts().subscribe({
      next: (res) => {
        console.log(res.data);
        this.productlist = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
