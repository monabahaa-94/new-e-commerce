import { Component, inject, OnInit } from '@angular/core';
import { CartService } from './services/cart.service';
import { Cart } from './models/cart.interface';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);
  cartdetails: Cart = {} as Cart;
  ngOnInit(): void {
    this.getuserdate();
  }
  getuserdate(): void {
    this.cartService.getloggedusercart().subscribe({
      next: (res) => {
        console.log(res.data);
        this.cartdetails = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  removeitem(id: string) {
    this.cartService.removeitemfromcart(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.countnumber.set(res.numOfCartItems);
        //this.cartService.countnumber.next(res.numOfCartItems);
        //this.getuserdate();
        this.cartdetails = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  updatecount(id: string, count: number): void {
    this.cartService.updatecartcount(id, count).subscribe({
      next: (res) => {
        console.log(res);
        this.cartdetails = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
