import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { InputComponent } from '../../../shared/components/input/input.component';
import { Subscription } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputComponent, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  flag: boolean = true;
  msg: string = '';
  isloading: boolean = false;
  subscription: Subscription = new Subscription();
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly cookieService = inject(CookieService);
  // loginform: FormGroup = new FormGroup({
  //   email: new FormControl(null, [Validators.required, Validators.email]),
  //   password: new FormControl(null, [
  //     Validators.required,
  //     Validators.pattern(/^\w{6,}$/),
  //   ]),
  // });

  loginform!: FormGroup;

  initform(): void {
    this.loginform = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.pattern(/^\w{6,}$/)]],
    });
  }

  ngOnInit(): void {
    this.initform();
  }

  submitform(): void {
    if (this.loginform.valid) {
      this.subscription.unsubscribe();
      this.isloading = true;
      console.log(this.loginform.value);
      this.subscription = this.authService
        .loginform(this.loginform.value)
        .subscribe({
          next: (res) => {
            console.log(res);
            if (res.message === 'success') {
              //save token
              this.cookieService.set('token', res.token);
              //decode token
              console.log(this.authService.decodetoken());

              //navigate to login page
              this.router.navigate(['/home']);
            }
            this.isloading = false;
          },
          error: (err) => {
            console.log(err);
            this.msg = err.error.message;
            this.isloading = false;
          },
        });
    }
  }
}
