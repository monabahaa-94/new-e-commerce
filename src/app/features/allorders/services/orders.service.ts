import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private readonly httpClient = inject(HttpClient);

  getuserorders(id: string): Observable<any> {
    return this.httpClient.get(environment.baseurl + `orders/user/${id}`);
  }
}
