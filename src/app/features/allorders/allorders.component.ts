import { Component, inject, OnInit } from '@angular/core';
import { OrdersService } from './services/orders.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { CurrencyPipe } from '@angular/common';
import { Order } from '../../core/models/products/order.interface';
import { Orders } from './models/orders.interface';

@Component({
  selector: 'app-allorders',
  imports: [CurrencyPipe],
  templateUrl: './allorders.component.html',
  styleUrl: './allorders.component.css',
})
export class AllordersComponent implements OnInit {
  private readonly authService = inject(AuthService);

  allorders: Orders[] = [];

  ngOnInit(): void {
    this.userorders();
  }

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
