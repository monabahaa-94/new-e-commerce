import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { jwtDecode } from 'jwt-decode';
import { Decodetoken } from '../models/decodetoken.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly cookieService = inject(CookieService);
  registerform(data: object): Observable<any> {
    return this.httpClient.post(environment.baseurl + 'auth/signup', data);
  }

  loginform(data: object): Observable<any> {
    return this.httpClient.post(environment.baseurl + 'auth/signin', data);
  }

  getuserorders(id: string): Observable<any> {
    return this.httpClient.get(environment.baseurl + `orders/user/${id}`);
  }

  logout(): void {
    //remove token
    this.cookieService.delete('token');
    //navigate to login
    this.router.navigate(['/login']);
  }

  decodetoken(): Decodetoken {
    //return jwtDecode(this.cookieService.get('token'));
    let token!: Decodetoken;
    try {
      token = jwtDecode<Decodetoken>(this.cookieService.get('token'));
    } catch (error) {
      this.logout();
    }

    return token;
  }

  submitverifyemail(data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseurl + `auth/forgotPasswords`,
      data
    );
  }

  submitverifycode(data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseurl + `auth/verifyResetCode`,
      data
    );
  }

  submitresetpassword(data: object): Observable<any> {
    return this.httpClient.put(
      environment.baseurl + `auth/resetPassword`,
      data
    );
  }
}
