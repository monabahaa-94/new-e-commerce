import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private readonly httpClient = inject(HttpClient);
  addtowishlist(id: string): Observable<any> {
    return this.httpClient.post(environment.baseurl + 'wishlist', {
      productId: id,
    });
  }
  removefromwishlist(id: string): Observable<any> {
    return this.httpClient.delete(environment.baseurl + `wishlist/${id}`);
  }

  loggeduserwishlist(): Observable<any> {
    return this.httpClient.get(environment.baseurl + 'wishlist');
  }
}
