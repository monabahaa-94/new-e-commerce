import {
  Component,
  computed,
  inject,
  Input,
  input,
  PLATFORM_ID,
  Signal,
  signal,
} from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { CartService } from '../../../features/cart/services/cart.service';
import { isPlatformBrowser } from '@angular/common';
import { identity } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  constructor(private flowbiteService: FlowbiteService) {}
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly id = inject(PLATFORM_ID);
  count: Signal<number> = computed(() => this.cartService.countnumber());

  @Input({ required: true }) islogin!: boolean;

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    //this.getcountnumber();
    if (isPlatformBrowser(this.id)) {
      this.getallcartdata();
    }
  }

  // getcountnumber(): void {
  //   this.cartService.countnumber.subscribe({
  //     next: (value) => {
  //       this.count = value;
  //     },
  //   });
  // }

  getallcartdata(): void {
    this.cartService.getloggedusercart().subscribe({
      next: (res) => {
        this.cartService.countnumber.set(res.numOfCartItems);
        //this.cartService.countnumber.next(res.numOfCartItems);
      },
    });
  }

  signout(): void {
    this.authService.logout();
  }
}
