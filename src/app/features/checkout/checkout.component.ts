import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { InputComponent } from '../../shared/components/input/input.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../cart/services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  checkoutform!: FormGroup;
  id: string | null = null;
  ngOnInit(): void {
    this.initform();
    this.getcartid();
  }
  initform(): void {
    this.checkoutform = this.fb.group({
      shippingAddress: this.fb.group({
        details: [null, [Validators.required]],
        phone: [
          null,
          [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)],
        ],
        city: [null, [Validators.required]],
      }),
    });
  }

  getcartid(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlParams) => {
        this.id = urlParams.get('id');
        console.log(this.id);
      },
    });
  }

  submitvisaform(): void {
    if (this.checkoutform.valid) {
      console.log(this.checkoutform.value);
      console.log(this.id);
      this.cartService
        .checkoutvisa(this.id, this.checkoutform.value)
        .subscribe({
          next: (res) => {
            console.log(res);
            if (res.status === 'success') {
              window.open(res.session.url, '_self');
            }
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }

  submitcashform(): void {
    if (this.checkoutform.valid) {
      console.log(this.checkoutform.value);
      console.log(this.id);
      this.cartService
        .checkoutcash(this.id, this.checkoutform.value)
        .subscribe({
          next: (res) => {
            if (res.status === 'success') {
              console.log(res.data);
              let orderid = res.data._id;
              this.router.navigate(['/successorder', orderid]);
            }
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }
}
