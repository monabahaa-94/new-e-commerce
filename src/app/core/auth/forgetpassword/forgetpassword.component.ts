import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { InputComponent } from '../../../shared/components/input/input.component';
import { AuthService } from '../services/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgetpassword',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.css',
})
export class ForgetpasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly cookieService = inject(CookieService);
  private readonly router = inject(Router);

  verifyemail!: FormGroup;
  verifycode!: FormGroup;
  resetpassword!: FormGroup;
  step: number = 1;

  ngOnInit(): void {
    this.initform();
  }

  initform(): void {
    this.verifyemail = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
    });

    this.verifycode = this.fb.group({
      code: [null, [Validators.required]],
    });

    this.resetpassword = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      newpassword: [
        null,
        [Validators.required, Validators.pattern(/^\w{6,}$/)],
      ],
    });
  }

  formstep1(): void {
    if (this.verifyemail.valid) {
      this.authService.submitverifyemail(this.verifyemail.value).subscribe({
        next: (res) => {
          console.log(res);
          this.step = 2;
        },
      });
    }
  }

  formstep2(): void {
    if (this.verifycode.valid) {
      this.authService.submitverifycode(this.verifycode.value).subscribe({
        next: (res) => {
          console.log(res);
          this.step = 3;
        },
      });
    }
  }

  formstep3(): void {
    if (this.resetpassword.valid) {
      this.authService.submitresetpassword(this.resetpassword.value).subscribe({
        next: (res) => {
          console.log(res);
          //save token
          this.cookieService.set('token', res.token);
          //navigate to home
          this.router.navigate(['/home']);
        },
      });
    }
  }
}
