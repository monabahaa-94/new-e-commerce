import { CookieService } from 'ngx-cookie-service';
import { Component, inject, Input } from '@angular/core';
import { Products } from '../../../core/models/products/products.interface';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../features/wishlist/service/wishlist.service';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input({ required: true }) product: Products = {} as Products;
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly wishlistService = inject(WishlistService);
  getcolor: string = 'white';
  additemtocart(id: string): void {
    this.cartService.addproducttocart(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.countnumber.set(res.numOfCartItems);
        //this.cartService.countnumber.next(res.numOfCartItems);
        console.log(this.cartService.countnumber);

        if (res.status === 'success') {
          this.toastrService.success(res.message, 'FreshCart');
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  additemtowishlist(id: string): void {
    if (this.getcolor === 'white') {
      this.wishlistService.addtowishlist(id).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'success') {
            this.getcolor = 'red';
            this.toastrService.success(res.message, 'FreshCart');
          }
        },
      });
    } else {
      this.wishlistService.removefromwishlist(id).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'success') {
            this.getcolor = 'white';
            this.toastrService.warning(res.message, 'FreshCart');
          }
        },
      });
    }
  }
}
