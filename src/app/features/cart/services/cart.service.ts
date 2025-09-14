import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CookieService } from 'ngx-cookie-service';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly httpClient = inject(HttpClient);
  private readonly cookieService = inject(CookieService);
  //countnumber: BehaviorSubject<number> = new BehaviorSubject(0);
  countnumber: WritableSignal<number> = signal(0);

  addproducttocart(id: string): Observable<any> {
    return this.httpClient.post(environment.baseurl + 'cart', {
      productId: id,
    });
  }

  getloggedusercart(): Observable<any> {
    return this.httpClient.get(environment.baseurl + 'cart');
  }

  removeitemfromcart(id: string): Observable<any> {
    return this.httpClient.delete(environment.baseurl + `cart/${id}`);
  }

  updatecartcount(id: string, count: number): Observable<any> {
    return this.httpClient.put(environment.baseurl + `cart/${id}`, {
      count: count,
    });
  }

  checkoutvisa(id: string | null, data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseurl +
        `orders/checkout-session/${id}?url=http://localhost:4200`,
      data
    );
  }

  checkoutcash(id: string | null, data: object): Observable<any> {
    return this.httpClient.post(environment.baseurl + `orders/${id}`, data);
  }

  getOrderById(id: string): Observable<any> {
    return this.httpClient.get(environment.baseurl + `orders/${id}`);
  }
}
