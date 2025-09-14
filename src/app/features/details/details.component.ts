import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DetailsService } from './services/details.service';
import { Products } from '../../core/models/products/products.interface';
import { CartService } from '../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly detailsService = inject(DetailsService);
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  id: string | null = null;
  productdetails: Products = {} as Products;

  ngOnInit(): void {
    this.getproductid();
    this.getproductdetails();
  }

  getproductid(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlparams) => {
        console.log(urlparams);
        this.id = urlparams.get('id');
      },
    });
  }

  getproductdetails(): void {
    this.detailsService.getproductdetails(this.id).subscribe({
      next: (res) => {
        console.log(res.data);
        this.productdetails = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  additemtocart(id: string): void {
    this.cartService.addproducttocart(id).subscribe({
      next: (res) => {
        console.log(res);
        if (res.status === 'success') {
          this.toastrService.success(res.message, 'FreshCart');
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
