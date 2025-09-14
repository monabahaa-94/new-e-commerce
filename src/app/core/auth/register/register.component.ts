import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { validateHeaderName } from 'http';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { InputComponent } from '../../../shared/components/input/input.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  flag: boolean = true;
  msg: string = '';
  isloading: boolean = false;
  subscription: Subscription = new Subscription();
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  // registerform: FormGroup = new FormGroup(
  //   {
  //     name: new FormControl(null, [
  //       Validators.required,
  //       Validators.minLength(2),
  //       Validators.maxLength(20),
  //     ]),
  //     email: new FormControl(null, [Validators.required, Validators.email]),
  //     password: new FormControl(null, [
  //       Validators.required,
  //       Validators.pattern(/^\w{6,}$/),
  //     ]),
  //     rePassword: new FormControl(null, [
  //       Validators.required,
  //       Validators.pattern(/^\w{6,}$/),
  //     ]),
  //     phone: new FormControl(null, [
  //       Validators.required,
  //       Validators.pattern(/^01[0125][0-9]{8}$/),
  //     ]),
  //   },
  //   { validators: this.confirmpassword }
  // );

  ngOnInit(): void {
    this.initform();
  }
  registerform!: FormGroup;

  initform(): void {
    this.registerform = this.fb.group(
      {
        name: [
          null,
          [
            Validators.required,
            Validators.minLength(2),
            Validators.maxLength(20),
          ],
        ],
        email: [null, [Validators.required, Validators.email]],
        password: [null, [Validators.required, Validators.pattern(/^\w{6,}$/)]],
        rePassword: [
          null,
          [Validators.required, Validators.pattern(/^\w{6,}$/)],
        ],
        phone: [
          null,
          [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)],
        ],
      },
      { validators: this.confirmpassword }
    );
  }

  submitform(): void {
    if (this.registerform.valid) {
      this.subscription.unsubscribe();
      this.isloading = true;
      console.log(this.registerform.value);
      this.subscription = this.authService
        .registerform(this.registerform.value)
        .subscribe({
          next: (res) => {
            console.log(res);
            if (res.message === 'success') {
              //navigate to login page
              this.router.navigate(['/login']);
            }
            this.isloading = false;
          },
          error: (err) => {
            console.log(err);
            this.msg = err.error.message;
            this.isloading = false;
          },
        });
    } else {
      this.registerform.markAllAsTouched();
      //this.registerform.setErrors({ mismatch: true });
      this.registerform.get('rePassword')?.patchValue('');
    }
  }

  confirmpassword(group: AbstractControl) {
    let password = group.get('password')?.value;
    let repassword = group.get('rePassword')?.value;
    if (password === repassword) {
      return null;
    } else {
      group.get('rePassword')?.setErrors({ mismatch: true });
      return { mismatch: true };
    }
  }
}
