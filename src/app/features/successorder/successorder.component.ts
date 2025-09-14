import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../cart/services/cart.service';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { AuthService } from '../../core/auth/services/auth.service';
import { Orders } from '../allorders/models/orders.interface';

@Component({
  selector: 'app-successorder',
  imports: [CurrencyPipe],
  templateUrl: './successorder.component.html',
  styleUrl: './successorder.component.css',
})
export class SuccessorderComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly authService = inject(AuthService);
  id: string | null = null;
  //orderdata: Order = {} as Order;
  allorders: Orders[] = [];

  ngOnInit(): void {
    //this.getcartid();
    this.userorders();
  }

  // getcartid(): void {
  //   this.activatedRoute.paramMap.subscribe({
  //     next: (urlParams) => {
  //       this.id = urlParams.get('id');
  //       console.log(this.id);
  //       if (this.id) {
  //         this.getorderdata(this.id);
  //       }
  //     },
  //   });
  // }

  // getorderdata(id: string): void {
  //   this.cartService.getOrderById(id).subscribe({
  //     next: (res) => {
  //       this.orderdata = res;
  //     },
  //     error: (err) => {
  //       console.log(err);
  //     },
  //   });
  // }

  getuserid(): string | null {
    return this.authService.decodetoken().id;
  }

  userorders(): void {
    let userid = this.getuserid();
    if (userid) {
      this.authService.getuserorders(userid).subscribe({
        next: (res) => {
          console.log(res);
          this.allorders = res;
        },
      });
    }
  }
}
