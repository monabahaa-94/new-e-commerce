import { ToastrService } from 'ngx-toastr';
import { Component, inject, OnInit } from '@angular/core';
import { WishlistService } from './service/wishlist.service';
import { wishlist } from './models/wishlist.interface';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../cart/services/cart.service';

@Component({
  selector: 'app-wishlist',
  imports: [CurrencyPipe],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  private readonly toastrService = inject(ToastrService);
  private readonly cartService = inject(CartService);
  mywishlist: wishlist[] = [];

  ngOnInit(): void {
    this.wishlistdata();
  }
  wishlistdata(): void {
    this.wishlistService.loggeduserwishlist().subscribe({
      next: (res) => {
        console.log(res.data);
        this.mywishlist = res.data;
      },
    });
  }

  removeitemfromlistdata(id: string): void {
    this.wishlistService.removefromwishlist(id).subscribe({
      next: (res) => {
        console.log(res);
        if (res.status === 'success') {
          this.toastrService.warning(res.message, 'FreshCart');
          this.mywishlist = res.data;
        }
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
